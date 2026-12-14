// Teaching model only. Linear interpolation between samples, times in seconds.
export function kinetics(signal,time,early,late){
 const empty={MSI:null,PEI:null,SER:null,segment:null,polygons:[]};
 if(!Number.isInteger(early)||!Number.isInteger(late)||early<1||early>=late)
   return {...empty,issue:'Нарушен порядок фаз.'};
 let MSI=0,PEI=0,segment=null;
 const polygons=[];
 for(let i=0;i<=late;i++){
   if(!Number.isFinite(signal[i])||!Number.isFinite(time[i]))
     return {...empty,issue:'Пропуск в фазе '+(i+1)+'. Проверь исходную серию.'};
   if(!i)continue;
   const dt=time[i]-time[i-1];
   if(dt<=0)return {...empty,issue:'Проверь порядок временных меток.'};
   const a=signal[i-1]-signal[0],b=signal[i]-signal[0];
   const slope=(b-a)/dt;
   if(slope>MSI){MSI=slope;segment=i}
   if(Math.max(a,b)<=0)continue;
   // Integrate only the part above baseline, including fractional intervals.
   const left=a<0?time[i-1]-a/slope:time[i-1];
   const right=b<0?time[i]-b/slope:time[i];
   const u=Math.max(0,a),v=Math.max(0,b);
   PEI+=(right-left)*(u+v)/2;
   polygons.push([[left,0],[left,u],[right,v],[right,0]]);
 }
 const denominator=signal[late]-signal[0];
 const SER=denominator>0?(signal[early]-signal[0])/denominator:null;
 const issue=denominator===0?'Поздний прирост равен нулю. Деление невозможно.':
   denominator<0?'Поздний сигнал ниже исходного. В модели SER не выводится.':'';
 return {MSI,PEI,SER,segment,polygons,issue};
}

// Illustrative two-tissue mixing only. No assumption about GE kernel or threshold units.
export function simulateMap(raw,neighbor,time,early,late,threshold,kernel){
 const weight=kernel/40;
 const signal=raw.map((v,i)=>!Number.isFinite(v)||weight&&!Number.isFinite(neighbor[i])?
   null:weight?v*(1-weight)+neighbor[i]*weight:v);
 const result=kinetics(signal,time,early,late);
 const gain=signal[early]-signal[0];
 if(result.PEI!==null&&threshold>0&&gain<threshold){
   return {...result,signal,MSI:null,PEI:null,SER:null,excluded:true,
     issue:'Прирост '+Number(gain.toFixed(2))+' ниже порога '+threshold+'. Участок исключён из карт.'};
 }
 return {...result,signal,excluded:false};
}
