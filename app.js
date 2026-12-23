const opening=document.getElementById('opening'),invitation=document.getElementById('invitation');
const openButton=document.getElementById('openButton'),sealButton=document.getElementById('sealButton');
let openingNow=false;
const music=document.getElementById('weddingMusic'),musicToggle=document.getElementById('musicToggle'),musicLabel=document.getElementById('musicLabel');
function syncMusic(){
 const playing=!music.paused&&!music.ended;
 musicToggle.setAttribute('aria-pressed',String(playing));
 musicToggle.setAttribute('aria-label',playing?'Oprește muzica':'Pornește muzica');
 musicLabel.textContent=playing?'Pauză':'Muzică';
}
function playMusic(){music.play().catch(()=>{syncMusic();});}
music.addEventListener('play',syncMusic);
music.addEventListener('pause',syncMusic);
music.addEventListener('ended',syncMusic);
music.addEventListener('error',syncMusic);
musicToggle.addEventListener('click',()=>{if(music.paused){playMusic();}else{music.pause();}});
syncMusic();
function openInvitation(){
 if(openingNow)return; openingNow=true;
 playMusic();
 openButton.disabled=true;sealButton.disabled=true;
 opening.classList.add('opening-now');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{opening.classList.add('fade-out');setTimeout(()=>{opening.hidden=true;invitation.hidden=false;musicToggle.hidden=false;syncMusic();window.scrollTo({top:0,behavior:'instant'});document.querySelector('.names').setAttribute('tabindex','-1');document.querySelector('.names').focus({preventScroll:true});},reduced?0:450);},reduced?0:1600);
}
openButton.addEventListener('click',openInvitation);sealButton.addEventListener('click',openInvitation);
document.getElementById('replay').addEventListener('click',()=>{music.pause();music.currentTime=0;musicToggle.hidden=true;invitation.hidden=true;opening.hidden=false;opening.classList.remove('opening-now','fade-out');openingNow=false;openButton.disabled=false;sealButton.disabled=false;window.scrollTo({top:0,behavior:'instant'});openButton.focus({preventScroll:true});});
const target=new Date('2027-11-05T17:30:00+02:00').getTime();
function tick(){const t=Math.max(0,Math.floor((target-Date.now())/1000));document.getElementById('days').textContent=Math.floor(t/86400);document.getElementById('hours').textContent=String(Math.floor(t/3600)%24).padStart(2,'0');document.getElementById('minutes').textContent=String(Math.floor(t/60)%60).padStart(2,'0');document.getElementById('seconds').textContent=String(t%60).padStart(2,'0');}
tick();setInterval(tick,1000);
const form=document.getElementById('rsvpForm'),guests=document.getElementById('guestsField'),status=document.getElementById('rsvpStatus'),submit=document.getElementById('rsvpSubmit');
let requestId=crypto.randomUUID(),busy=false,submitted=false;
form.addEventListener('change',()=>{guests.hidden=form.elements.attending.value!=='da';status.hidden=true;if(submitted){requestId=crypto.randomUUID();submitted=false;submit.disabled=false;submit.textContent='Trimite confirmarea';}});
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy||submitted)return;busy=true;submit.disabled=true;submit.textContent='Se trimite…';status.hidden=true;
 try{
  const result=await fetch('https://lera-dima-5-noiembrie-2027.bonnytruffle66.chatgpt.site/api/rsvp',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:requestId,guest:form.elements.guest.value,attending:form.elements.attending.value,guests:Number(form.elements.guests.value),message:form.elements.message.value,website:form.elements.website.value})});
  const data=await result.json();
  if(!result.ok||!data.ok)throw new Error(data.error||'Nu am putut salva răspunsul.');
  submitted=true;status.textContent='Mulțumim, '+form.elements.guest.value.trim()+'! Răspunsul tău a fost înregistrat. ♡';status.classList.remove('rsvp-error');submit.textContent='Confirmare trimisă';
 }catch(error){status.textContent=error instanceof Error?error.message:'Nu am putut salva răspunsul. Încearcă din nou.';status.classList.add('rsvp-error');submit.disabled=false;submit.textContent='Trimite confirmarea';}
 finally{busy=false;status.hidden=false;}
});
