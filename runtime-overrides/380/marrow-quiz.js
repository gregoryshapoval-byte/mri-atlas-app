export function mountQuiz(groups) {
  // Answers are local to the open page. Switching panels or comparing cases never combines findings.
  const el=id=>document.getElementById(id);
  const answers=new Map();
  const current=()=>groups[el('topic').selectedIndex];
  function updateFeedback(){
    const g=current(), answer=answers.get(g.id);
    [...el('choices').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===answer)));
    el('feedback').textContent=answer===undefined?'':(answer===g.correct?'Верно. ':'Проверьте ещё раз. ')+g.why;
    const count=groups.filter(item=>answers.get(item.id)===item.correct).length;
    el('progress').textContent='Верно '+count+' из '+groups.length;
    el('reviewStep').hidden=count===groups.length;
  }
  function showQuestion(){
    const g=current();
    el('question').textContent=g.question;
    el('choices').replaceChildren(...g.options.map((option,i)=>{
      const button=document.createElement('button');
      button.textContent=option;
      button.onclick=()=>{ answers.set(g.id,i); updateFeedback(); };
      return button;
    }));
    updateFeedback();
  }
  el('topic').addEventListener('change',showQuestion);
  el('resetQuiz').onclick=()=>{answers.clear();updateFeedback();};
  el('reviewStep').onclick=()=>{
    const topic=el('topic');
    for(let n=1;n<=groups.length;n++){
      const index=(topic.selectedIndex+n)%groups.length, g=groups[index];
      if(answers.get(g.id)!==g.correct){
        topic.selectedIndex=index;
        topic.dispatchEvent(new Event('change'));
        topic.focus({preventScroll:true});
        window.scrollTo(0,0);
        break;
      }
    }
  };
  showQuestion();
}
