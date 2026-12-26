// Compare complete destinations. Drop the frame only for a named case with its own carousel.
export function routeKey(value,base=location.href){
 const u=new URL(value,base),q=u.searchParams;
 if([...q.keys()].some(k=>/^case\d+$|^(bone|case|urinaryCase|ovcase|vagcase|postCase|cuffCase)$/.test(k)))q.delete('frame');
 if(/^(male|female)$/.test(q.get('pelvisOrigin')))q.delete('pelvisOrigin');
 q.sort();
 return u.pathname.split('/').pop()+u.search+u.hash;
}
