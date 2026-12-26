import './atlas-navigation.js';
// Older Android WebViews lack these two ES2022 methods. Leave native implementations intact.
if(typeof Object.hasOwn!=='function'){
 Object.defineProperty(Object,'hasOwn',{configurable:true,writable:true,
  value(object,key){return Object.prototype.hasOwnProperty.call(object,key)}});
}
for(const proto of [Array.prototype,String.prototype]){
 if(typeof proto.at!=='function')Object.defineProperty(proto,'at',{configurable:true,writable:true,
  value(index){
   const offset=Math.trunc(+index)||0;
   const i=offset<0?this.length+offset:offset;
   return i>=0&&i<this.length?this[i]:undefined;
  }});
}
