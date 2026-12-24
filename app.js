'use strict';
const el=id=>document.getElementById(id), answers=[];
let index=0,feedback=false;
function openCase(focus=true){
 feedback=false;
 const item=scenarios[index];
 el('dial').setAttribute('transform','rotate('+(34+index*36)+')');
 el('game-container').hidden=false;el('completion-screen').hidden=true;
 el('card-front').hidden=false;el('card-back').hidden=true;
 el('prev').hidden=index===0;
 el('step').textContent='상황 '+(index+1)+' / '+scenarios.length;
 el('progress-bar').innerHTML=scenarios.map((_,i)=>`<i class="${i===index?'active':i<index?'done':''}"></i>`).join('');
 el('scenario-title').textContent=item.title.replace(/^딜레마 \d+:\s*/,'');
 el('scenario-description').textContent=item.description;
 el('choices-container').replaceChildren();
 item.choices.forEach((choice,i)=>{
  const b=document.createElement('button');b.className='choice btn-choice';b.innerHTML=`<span>${i+1}</span>${choice.text}`;
  b.onclick=()=>{
   if(feedback)return;
   feedback=true;answers[index]=choice;
   el('choice-summary').textContent=choice.text;
   el('result-title').textContent=choice.feedback.title;
   el('result-explanation').innerHTML=choice.feedback.explanation;
   el('card-front').hidden=true;el('card-back').hidden=false;
   el('next-btn').textContent=index===scenarios.length-1?'선택 돌아보기':'다음 상황';
   el('result-title').focus();window.scrollTo(0,0)
  };el('choices-container').append(b)
 });
 if(focus){el('scenario-title').focus();window.scrollTo(0,0)}
}
el('prev').onclick=()=>{if(index>0){index--;openCase()}};
el('rethink').onclick=()=>openCase();
el('next-btn').onclick=()=>{
 if(!feedback)return;feedback=false;
 if(++index<scenarios.length){openCase();return}
 const score=answers.reduce((s,c)=>({h:s.h+c.score.h,c:s.c+c.score.c}),{h:0,c:0});
 const result=profiles[getEthicalProfile(score)];
 el('game-container').hidden=true;el('completion-screen').hidden=false;
 el('profile-character-container').innerHTML=result.svg;
 el('profile-title').textContent=result.title;el('profile-description').textContent=result.description;
 el('review-container').innerHTML=answers.map((v,i)=>`<p><strong>${scenarios[i].title}</strong><br>${v.text}</p>`).join('');
 el('profile-title').focus();window.scrollTo(0,0)
};
el('restart-btn').onclick=()=>{
 if(el('reflection').value.trim()&&!confirm('작성한 성찰과 선택을 지우고 다시 시작할까요?'))return;
 index=0;answers.length=0;el('reflection').value='';el('review-container').replaceChildren();document.querySelector('details').open=false;openCase()
};
el('save').onclick=()=>{
 const report=[document.title,el('profile-title').textContent,el('profile-description').textContent,...answers.map((a,i)=>scenarios[i].title+'\r\n'+a.text),'나의 성찰',el('reflection').value].join('\r\n\r\n');
 const url=URL.createObjectURL(new Blob(['\ufeff',report],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.download='AI_교육_윤리_성찰.txt';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
};
openCase(false)
