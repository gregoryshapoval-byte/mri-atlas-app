import {responsePlan,restagingMRF,restagingNode,restagingEMVI,makeRestagingReport} from './rectal-post-stage7-rules.js';
const E=id=>document.getElementById(id),fields=['context','quality','response','ct','source','margin','emvi','station','baseline','current','visibility'];
const state=()=>Object.fromEntries(fields.map(k=>[k,E('post7-'+k).value]));
function update(){
 const v=state(),p=responsePlan(v),m=restagingMRF(v),n=restagingNode(v),e=restagingEMVI(v.context,v.emvi);
 E('post7-plan').textContent=p.text;E('post7-ct-wrap').hidden=!p.allowT;
 if(!p.allowT)E('post7-ct').value='';
 E('post7-mrf-result').textContent=m.text;E('post7-emvi-result').textContent=e||'Не оценена / вне контекста';
 E('post7-node-result').textContent=n.text;E('post7-current-wrap').hidden=v.visibility!=='visible';
 E('post7-make-report').disabled=!p.valid;
}
for(const k of fields)E('post7-'+k).addEventListener(['margin','baseline','current'].includes(k)?'input':'change',update);
E('post7-context').value=new URLSearchParams(location.search).get('scenario')==='postoperative'?'postop':'neo';
E('post7-make-report').onclick=()=>{const text=makeRestagingReport(state());if(!text)return;const target=E('post7-draft');if(target.dataset.edited==='yes'&&!confirm('Заменить отредактированный учебный текст?'))return;target.value=text;target.dataset.edited='no';E('post7-copy-status').textContent='Шаблон сформирован: дополните наблюдаемые признаки и размеры.';target.scrollIntoView({block:'nearest'})};
E('post7-draft').addEventListener('input',()=>E('post7-draft').dataset.edited='yes');
E('post7-copy').onclick=async()=>{const t=E('post7-draft');if(!t.value)return;try{await navigator.clipboard.writeText(t.value);E('post7-copy-status').textContent='Скопировано.'}catch{t.focus();t.select();E('post7-copy-status').textContent='Выделено для ручного копирования.'}};
update();
