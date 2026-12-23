import {modules,sourceIndex} from './ct6-modules.js';
const invalid=()=>new Error('Выберите исходный MRIAtlas-CT6.zip без распаковки. Состав или версия пакета не совпадает.');
const bytes=async(blob,start,length)=>new DataView(await blob.slice(start,start+length).arrayBuffer());
const str=new TextDecoder();
const hex=data=>Array.from(new Uint8Array(data),v=>v.toString(16).padStart(2,'0')).join('');
// Read only the six named stored files, never write user-controlled paths.
// No database, credentials, executable assets or network access are needed.
export async function inspect(file,progress=()=>{}){
 if(file.size!==modules.reduce((sum,m)=>sum+m.size,0)+22+modules.reduce((n,m)=>n+76+2*(m.file.length+4),0))throw invalid();
 const found=new Map();
 let pos=0;
 for(let i=0;i<modules.length;i++){
  const h=await bytes(file,pos,128);
  const n=h.getUint16(26,true),len=h.getUint32(18,true);
  if(h.getUint32(0,true)!==0x04034b50||h.getUint16(6,true)||h.getUint16(8,true)||h.getUint16(28,true)||n>64||len!==h.getUint32(22,true))throw invalid();
  const name=str.decode(new Uint8Array(h.buffer,30,n));
  const m=modules.find(m=>m.file+'.zip'===name);
  if(!m||m.size!==len||found.has(m.id))throw invalid();
  pos+=30+n;
  const blob=file.slice(pos,pos+len);
  progress(i,m.title);
  if(hex(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))!==m.sha)throw invalid();
  found.set(m.id,blob);
  pos+=len;
 }
 const end=await bytes(file,file.size-22,22);
 if(end.getUint32(0,true)!==0x06054b50||end.getUint32(16,true)!==pos||end.getUint16(10,true)!==modules.length)throw invalid();
 return found;
}
// Inner module hashes pin both the order and dimensions of all images.
export async function indexModule(m,blob){
 if(!blob||blob.size!==m.size)throw invalid();
 const tail=await bytes(blob,blob.size-22,22);
 const directory=await bytes(blob,tail.getUint32(16,true),tail.getUint32(12,true));
 const parts=[];
 let pos=0;
 while(pos<directory.byteLength){
  if(directory.getUint32(pos,true)!==0x02014b50||directory.getUint16(pos+10,true)!==0)throw invalid();
  const size=directory.getUint32(pos+20,true),n=directory.getUint16(pos+28,true);
  const start=directory.getUint32(pos+42,true)+30+n;
  if(start+size>blob.size)throw invalid();
  parts.push([start,start+size]);
  pos+=46+n+directory.getUint16(pos+30,true)+directory.getUint16(pos+32,true);
 }
 const part=(i,type)=>blob.slice(...parts[i],type);
 return (s,f,w)=>{
  const {jpeg,mask}=sourceIndex(m,s,f,w);
  return [part(jpeg,'image/jpeg'),mask===null?null:part(mask,'image/png')];
 };
}
export function database(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('mriatlas-ct6',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('modules');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>resolve(req.result);
 });
}
export function run(db,action,write=false){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('modules',write?'readwrite':'readonly');
  const request=action(tx.objectStore('modules'));
  tx.oncomplete=()=>resolve(request?.result);
  tx.onabort=()=>reject(tx.error||new Error('Не удалось сохранить данные на устройстве.'));
 });
}
export async function install(db,file,progress){
 const blobs=await inspect(file,progress);
 progress(6,'Сохранение на устройстве');
 // A single atomic transaction keeps the old pack on interrupted import.
 await run(db,store=>{
  for(const [id,blob] of blobs)store.put(blob,id);
  store.put('ct6-v1','revision');
 },true);
}
