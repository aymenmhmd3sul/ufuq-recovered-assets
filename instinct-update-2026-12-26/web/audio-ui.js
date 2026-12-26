'use strict';
let currentEnglishClip=null, englishClipButton=null;
const englishAudioHref=(file)=> (typeof bundledLessonAudio==='object'&&bundledLessonAudio[file])||`audio/${file}`;
const englishAudioFile=(file)=>/^p[1-6]-(lesson|word-[1-4]|sentence-[1-2])\.mp3$/.test(file);
function englishAudioPanel(grade){
 const a=lessonAudio[grade]; if(!a)return '';
 const rows=(tts)=>tts.map(([text,file])=>`<button type="button" data-english-clip="${h(file)}" aria-pressed="false" class="btn outline english-clip"><bdi lang="en">${h(text)}</bdi>${ic('play')}</button>`).join('');
 return `<section class="card english-audio" aria-label="الدرس الصوتي والنطق"><p class="eyebrow">استمع وكرّر</p><h2>الدرس الصوتي والنطق</h2><p class="muted">صوت تعليمي من أُفُق، وليس من تسجيلات كتب SMILE. المقاطع المرفقة تشتغل بدون إنترنت.</p>
 <div class="audio-lesson"><audio id="english-full-lesson" preload="metadata" controls controlslist="nodownload" aria-label="شغّل الدرس الصوتي" src="${h(englishAudioHref(a.lesson))}"></audio><button class="btn soft" type="button" data-english-save="${h(a.lesson)}">${ic('download')}حمّل الدرس MP3</button></div>
 <details class="audio-transcript"><summary>اقرأ نص الدرس</summary><p lang="en" dir="ltr">${h(a.transcript)}</p></details>
 <div class="audio-pronounce"><h3>نطق الكلمات</h3><div class="audio-words">${rows(a.words)}</div><h3>نطق الجمل</h3><div class="audio-sentences">${rows(a.sentences)}</div></div>
 <div class="audio-options"><button type="button" class="btn outline" id="english-audio-stop">أوقف الصوت</button><div class="field"><label for="english-audio-speed">سرعة النطق</label><select id="english-audio-speed"><option value="1">عادية</option><option value="0.75">بطيئة</option></select></div></div><p class="audio-state" id="english-audio-state" role="status"></p></section>`;
}
function englishAudioStatus(message){const slot=document.querySelector('#english-audio-state');if(slot)slot.textContent=message;}
function stopEnglishClip(){
 if(currentEnglishClip){currentEnglishClip.pause();currentEnglishClip=null;}
 if(englishClipButton){englishClipButton.setAttribute('aria-pressed','false');englishClipButton=null;}
}
function englishAudioClick(b){
 if(b.id==='english-audio-stop'){stopEnglishClip();const full=document.querySelector('#english-full-lesson');if(full){full.pause();full.currentTime=0;}englishAudioStatus('توقّف الصوت.');return true;}
 const filename=b.dataset.englishClip||b.dataset.englishSave;if(!filename||!englishAudioFile(filename))return false;
 if(b.dataset.englishSave){
  if(!/^p[1-6]-lesson\.mp3$/.test(filename))return true;
  if(navigator.userAgent.includes('UfuqAndroid/1.0'))window.prompt('ufuq-save-audio-v1',filename);
  else{const a=document.createElement('a');a.href=englishAudioHref(filename);a.download=`Ufuq-${filename}`;document.body.append(a);a.click();a.remove();}
  return true;
 }
 document.querySelector('#english-full-lesson')?.pause();stopEnglishClip();
 const clip=new Audio(englishAudioHref(filename));clip.playbackRate=Number(document.querySelector('#english-audio-speed')?.value||1);
 englishClipButton=b; currentEnglishClip=clip;b.setAttribute('aria-pressed','true');englishAudioStatus('');
 const done=(err)=>{if(currentEnglishClip!==clip)return;stopEnglishClip();englishAudioStatus(err?'تعذّر تشغيل المقطع.':'');};
 clip.onended=()=>done(false);clip.onerror=()=>done(true);clip.play().catch(()=>done(true));return true;
}
function englishAudioChange(el){if(el.id!=='english-audio-speed')return;const speed=Number(el.value)===0.75?0.75:1;if(currentEnglishClip)currentEnglishClip.playbackRate=speed;const full=document.querySelector('#english-full-lesson');if(full)full.playbackRate=speed;}
document.addEventListener('play',e=>{if(e.target.id==='english-full-lesson'){stopEnglishClip();englishAudioStatus('');}},true);
document.addEventListener('error',e=>{if(e.target.id==='english-full-lesson')englishAudioStatus('تعذّر تشغيل الدرس الصوتي.');},true);
