'use strict';
// ISBN/edition mentions describe the copies inspected, not a claim that these are the newest editions.
const smileProject='https://sudan.britishcouncil.org/en/programmes/english-programmes/english-education/sudan-modern-integrated-learning-english';
const smileRefs={
 p1:['Starter 1','الطبعة الثانية · ٢٠٢٠','https://africa.teachingenglish.org.uk/classroom/curriculum-specific-resources/sudan/smile-series/grade-1','المجلس الثقافي البريطاني'],
 p2:['Starter 2','الطبعة الثانية · ٢٠٢٠','https://africa.teachingenglish.org.uk/classroom/curriculum-specific-resources/sudan/smile-series/grade-2','المجلس الثقافي البريطاني'],
 p3:['Book 3','الطبعة الثانية · ٢٠٢٠','https://africa.teachingenglish.org.uk/classroom/curriculum-specific-resources/sudan/smile-series/grade-3','المجلس الثقافي البريطاني'],
 p4:['Book 4','دليل المعلّم · الطبعة الثانية · ٢٠٢١','https://sudanmart2020.com/smile/pdf/BasicLevel-Grade4-Teacher_sBook.pdf','نسخة مرجعية من دليل NCCER على موقع خارجي'],
 p5:['Book 5','دليل المعلّم · الطبعة الثانية · ٢٠٢١','https://sudanmart2020.com/smile/pdf/BasicLevel-Grade5-Teacher_sBook.pdf','نسخة مرجعية من دليل NCCER على موقع خارجي'],
 p6:['Book 6','دليل المعلّم · الطبعة الثانية · ٢٠٢١','https://sudanmart2020.com/smile/pdf/BasicLevel-Grade6-Teacher_sBook.pdf','نسخة مرجعية من دليل NCCER على موقع خارجي'],
};
const smileOriginal={
 p1:['أقول مرحباً','الوحدة ١ · التحيّة','نقول Hello عند اللقاء وGoodbye عند الوداع. قل كل كلمة بصوت واضح.','Hello, Sami!','وصلت إلى الصف ورأيت صديقك. ماذا تقول؟','Hello!','Goodbye!','هذه تحيّة عند اللقاء.'],
 p2:['أي غرفة؟','الوحدة ١ · البيت','كلمة kitchen تعني المطبخ. كلمة bedroom تعني غرفة النوم. نقدر أن نصف مكان الشيء بكلمة in.','The cup is in the kitchen.','أين الكوب في الجملة؟','In the kitchen.','In the bedroom.','كلمة kitchen هي المطبخ.'],
 p3:['نعتني بساحتنا','الوحدة ٢ · البيئة','كلمة litter تعني القمامة المتناثرة. كلمة clean تعني نظيف. بإمكاننا وصف عمل بسيط للمحافظة على مكاننا.','We keep our school yard clean.','أي كلمة تعني نظيف؟','Clean','Litter','Clean تعني نظيف؛ litter تعني القمامة المتناثرة.'],
 p4:['نصف مكاناً في السودان','الوحدة ١ · أماكن في السودان','كلمة near تعني قريب من. كلمة far تعني بعيد. اختر الكلمة حسب المسافة.','Our school is near the river.','المدرسة قريبة من النهر. أي كلمة تناسب الجملة؟','near','far','نستخدم near للدلالة على القرب.'],
 p5:['نشاط في وقت الفراغ','الوحدة ٢ · وقت الفراغ','إذا كان النشاط يعجبك، يمكنك أن تقول I like ثم تذكره. إذا لم يعجبك، قل I don’t like.','I like drawing maps.','ما معنى الجملة في المثال؟','أحب رسم الخرائط.','لا أحب رسم الخرائط.','I like تعني «أحب».'],
 p6:['أقرأ جدول المدرسة','الوحدة ١ · العودة إلى المدرسة','نستخدم on مع اسم اليوم وat مع وقت الحصة. جرّب قراءة السطر كأنه من جدولك.','Art is on Tuesday at ten.','متى تبدأ حصة الفنون؟','On Tuesday at ten.','On Thursday at nine.','الجدول يذكر الثلاثاء والساعة العاشرة.'],
};
const coreEnglish={id:'sd-smile',country:'السودان',title:'SMILE',version:'مراجع الصفوف ١–٦ (٢٠٢٠ و٢٠٢١)'};
const previewEnglish={id:'sample-english',country:'',title:'تمارين أُفُق السابقة',version:'ليست منهجاً رسمياً'};
const englishGrades=()=>[...model.levels.filter(x=>x.stageId==='primary'),...['middle','secondary'].flatMap((stageId,i)=>['الأول','الثاني','الثالث'].map((title,n)=>({id:(i===0?'m':'s')+(n+1),stageId,title:'الصف '+title})))];
const enStore=()=>state.englishCatalog ||= {meta:{},packs:[],grades:{},lessons:{},answers:{}};
const englishPacks=()=>[{...coreEnglish,...enStore().meta},...enStore().packs,previewEnglish];
const activeEnglish=()=>englishPacks().find(x=>x.id===state.englishCurriculum)||englishPacks()[0];
const englishChoices=(id, includeOld=true)=>englishPacks().filter(x=>includeOld||x.id!==previewEnglish.id).map(x=>`<option value="${h(x.id)}" ${x.id===id?'selected':''}>${h([x.country,x.title].filter(Boolean).join(' · '))}</option>`).join('');
const englishLevelChoices=id=>englishGrades().map(x=>`<option value="${h(x.id)}" ${id===x.id?'selected':''}>${h(levelName(x))}</option>`).join('');
const englishGrade=(id)=>englishGrades().find(x=>x.id===id);
const englishMeta=(pack,grade)=>enStore().grades[`${pack}/${grade}`]||{};
const englishLessons=(pack,grade)=>enStore().lessons[`${pack}/${grade}`]||[];
const enKey=(pack,grade,lesson)=>`${pack}/${grade}/${lesson}`;
function englishPicker(){return `<section class="card english-picker"><div class="field"><label for="english-curriculum">منهج اللغة الإنجليزية</label><select id="english-curriculum">${englishChoices(activeEnglish().id)}</select></div></section>`;}
function englishTile(level){const p=activeEnglish();return `<article class="card course"><div class="course-header">${symbol('language','violet')}<span class="course-code" dir="ltr">EN</span></div><div><h3>اللغة الإنجليزية</h3><div class="muted">${h(p.title)}</div></div><div class="course-foot">${a('english','افتح المنهج','left','btn ghost',level.id)}</div></article>`;}
function englishSource(url,name,id){if(!url)return '';return `<div class="field english-source"><label for="${id}">${h(name)}</label><input id="${id}" dir="ltr" readonly value="${h(url)}"><button class="btn outline" data-source-id="${id}" type="button">انسخ الرابط</button></div>`;}
function englishPractice(l,id){const picked=enStore().answers[id];return `<section class="card english-practice"><p class="eyebrow">${h(l.topic||'محتوى أضافه المشرف')}</p><h2>${h(l.title)}</h2><p class="english-copy">${h(l.body)}</p>${l.example?`<div class="english-text" lang="en" dir="auto">${h(l.example)}</div>`:''}${l.question?`<div class="quiz block"><h3>${h(l.question)}</h3>${[l.correct,l.wrong].map((v,i)=>({v,i})).sort((a,b)=>id.length%2===0?b.i-a.i:a.i-b.i).map(({v,i})=>`<button type="button" data-en-answer="${h(id)}" data-choice="${i}" aria-pressed="${picked===i}" class="${picked===i?(i===0?'chosen':'wrong'):''}" dir="auto">${h(v)}</button>`).join('')}${picked!==undefined?`<p class="feedback" role="status">${picked===0?`إجابة صحيحة. ${h(l.feedback||'')}`:'جرّب مرة أخرى.'}</p>`:''}</div>`:''}</section>`;}
function englishStudent(){
 const p=activeEnglish(), g=englishGrade(key)||englishGrade(currentLevel().id)||englishGrade('p1'), isSmile=p.id===coreEnglish.id, old=p.id===previewEnglish.id, ref=isSmile?smileRefs[g.id]:null, o=isSmile?smileOriginal[g.id]:null, local=englishMeta(p.id,g.id), ls=englishLessons(p.id,g.id);
 return `${a('courses','الدروس','','')}${intro('اللغة الإنجليزية',h(p.title),h([p.country,p.version].filter(Boolean).join(' · ')))}${englishPicker()}<section class="card english-picker block"><div class="field"><label for="english-grade">الصف</label><select id="english-grade">${englishLevelChoices(g.id)}</select></div></section>${old?`<p class="empty">هذه التمارين السابقة وليست من كتب SMILE.</p>${getLevel(g.id)?a('subject','افتح التمارين السابقة','left','btn',`english/${g.id}`):''}`:`${o?englishAudioPanel(g.id):''}${o?englishPractice({title:o[0],topic:o[1]+' · تدريب أصلي من أُفُق',body:o[2],example:o[3],question:o[4],correct:o[5],wrong:o[6],feedback:o[7]},enKey(p.id,g.id,'built-in')):''}${ls.map(l=>englishPractice(l,enKey(p.id,g.id,l.id))).join('')}${!o&&!ls.length?'<p class="empty">لا توجد دروس مضافة لهذا الصف بعد.</p>':''}${(ref||local.title||local.url||isSmile)?`<section class="card block"><h2>مراجع الصف</h2>${ref?`<p><bdi>${h(ref[0])}</bdi> · ${h(ref[1])}</p><p class="muted">هذه بيانات النسخة التي راجعناها، وليست تأكيداً لأحدث طبعة.</p>${englishSource(ref[2],ref[3],'english-reference')}`:isSmile?'<p class="muted">لم نتحقق بعد من طبعة هذا الصف.</p>':''}${local.title||local.url?`<p>${h(local.title||'مرجع إضافي')} · أضافه المشرف</p>${englishSource(local.url,'رابط المشرف','english-local-source')}`:''}${isSmile?`<p class="muted">لم نضمّن الكتب أو التسجيلات. التمارين الأصلية لا تغطي المنهج الكامل. الروابط الخارجية تحتاج إنترنت.</p>${englishSource(smileProject,'عن مشروع SMILE · المجلس الثقافي البريطاني','english-project')}`:''}</section>`:''}`}`;
}
function enInput(name,label,value='',opts=''){return `<div class="field"><label for="en-${name}">${label}</label><input id="en-${name}" name="${name}" value="${h(value)}" ${opts}></div>`;}
function enArea(name,label,value='',opts=''){return `<div class="field"><label for="en-${name}">${label}</label><textarea id="en-${name}" name="${name}" ${opts}>${h(value)}</textarea></div>`;}
const adminEnRoute=(pack,grade)=>`#admin/english/${pack}/${grade}`;
function englishAdmin(){
 const pack=englishPacks().find(x=>x.id===key&&x.id!==previewEnglish.id)||englishPacks()[0], g=englishGrade(levelKey)||englishGrade('p1'), local=englishMeta(pack.id,g.id), ls=englishLessons(pack.id,g.id), loc=`${pack.id}/${g.id}`, open=state.englishEditor?.loc===loc?ls.find(l=>l.id===state.englishEditor.id):null;
 const ref=pack.id===coreEnglish.id?smileRefs[g.id]:null;
 return `${a('catalog','إدارة المناهج','','')}${intro('مساحة المشرف','مناهج الإنجليزية','أضف منهجاً حسب الدولة، حدّث نسخته، ثم أضف مراجع ودروساً لكل صف. الحفظ على هذا الجهاز فقط.')}
 <section class="card english-picker"><div class="field"><label for="en-admin-pack">اختر منهجاً</label><select id="en-admin-pack">${englishChoices(pack.id,false)}</select></div><div class="field"><label for="en-admin-grade">اختر صفاً</label><select id="en-admin-grade">${englishLevelChoices(g.id)}</select></div></section>
 <div class="content-grid"><section class="stack"><form id="en-grade-form" class="card stack" data-pack="${h(pack.id)}" data-grade="${h(g.id)}"><h2>مرجع ${h(levelName(g))}</h2>${ref?`<p class="muted"><bdi>${h(ref[0])}</bdi> · ${h(ref[1])}</p>`:''}${enInput('reference','اسم المرجع الإضافي أو الطبعة',local.title,'maxlength="120"')}${enInput('url','رابط HTTPS للمصدر',local.url,'type="url" maxlength="500" dir="ltr"')}<button class="btn" type="submit">احفظ مرجع الصف</button></form>
 <section class="card stack"><h2>دروس ${h(g.title)}</h2>${ref?'<p class="muted">التدريب الأصلي المرفق منفصل عن الدروس التي تضيفها.</p>':''}${ls.map(l=>`<div class="line-item"><div class="line-main"><strong>${h(l.title)}</strong></div><button type="button" class="btn outline" data-en-edit="${h(l.id)}" data-en-loc="${h(loc)}">عدّل</button></div>`).join('')||'<p class="muted">لم تضف دروساً لهذا الصف.</p>'}
 <form id="en-lesson-form" class="stack" data-pack="${h(pack.id)}" data-grade="${h(g.id)}" data-row="${h(open?.id||'')}"><h3>${open?'تعديل الدرس':'أضف درساً بسيطاً'}</h3>${enInput('lesson-title','عنوان الدرس',open?.title,'required maxlength="110"')}${enInput('topic','الوحدة أو الموضوع',open?.topic,'maxlength="100"')}${enArea('body','شرح قصير بكلماتك',open?.body,'required maxlength="2200" rows="4"')}${enArea('example','مثال من إعدادك',open?.example,'maxlength="500" rows="2" dir="auto"')}<p class="muted">التدريب اختياري. لإضافته اكتب السؤال والإجابتين.</p>${enInput('question','سؤال التدريب',open?.question,'maxlength="180"')}${enInput('right','الإجابة الصحيحة',open?.correct,'maxlength="130"')}${enInput('wrong','خيار غير صحيح',open?.wrong,'maxlength="130"')}<button class="btn" type="submit">${open?'احفظ تعديل الدرس':'احفظ الدرس'}</button>${open?'<button type="button" class="btn outline" data-en-cancel>إلغاء التعديل</button>':''}</form></section></section>
 <aside class="stack" style="align-content:start"><form id="en-pack-form" class="card stack" data-pack="${h(pack.id)}"><h2>تحديث بيانات المنهج</h2>${enInput('pack-title','اسم المنهج',pack.title,'required maxlength="100"')}${enInput('country','الدولة',pack.country,'required maxlength="70"')}${enInput('version','النسخة أو السنة',pack.version,'required maxlength="100"')}<button class="btn" type="submit">احفظ بيانات المنهج</button></form><form id="en-new-form" class="card stack"><h2>أضف منهج دولة أخرى</h2>${enInput('new-country','الدولة','','required maxlength="70"')}${enInput('new-title','اسم المنهج','','required maxlength="100"')}${enInput('new-version','النسخة أو السنة','','required maxlength="100"')}<button class="btn" type="submit">أضف المنهج</button></form></aside></div>`;
}
function enChange(el){
 if(el.id==='english-curriculum'&&englishPacks().some(x=>x.id===el.value)){state.englishCurriculum=el.value;save();render();document.querySelector('#english-curriculum')?.focus();}
 if(el.id==='english-grade'&&englishGrade(el.value))location.hash=`student/english/${el.value}`;
 if(el.id==='en-admin-pack')location.hash=adminEnRoute(el.value,englishGrade(levelKey)?.id||'p1');
 if(el.id==='en-admin-grade')location.hash=adminEnRoute(englishPacks().find(x=>x.id===key)?.id||coreEnglish.id,el.value);
}
function enClick(b){
 if(b.dataset.enAnswer){enStore().answers[b.dataset.enAnswer]=Number(b.dataset.choice);save();render();[...document.querySelectorAll('[data-en-answer]')].find(e=>e.dataset.enAnswer===b.dataset.enAnswer&&e.dataset.choice===b.dataset.choice)?.focus();return true;}
 if(b.dataset.sourceId){const field=document.getElementById(b.dataset.sourceId);field.focus();field.select();try{if(document.execCommand('copy')){toast('نُسخ الرابط.');return true;}}catch{}toast('الرابط محدد. انسخه من قائمة الهاتف.');return true;}
 if(b.dataset.enEdit&&role==='admin'){state.englishEditor={id:b.dataset.enEdit,loc:b.dataset.enLoc};render();document.getElementById('en-lesson-title')?.focus();return true;}
 if(b.hasAttribute('data-en-cancel')&&role==='admin'){delete state.englishEditor;render();return true;}
 return false;
}
function enSubmit(form){
 if(role!=='admin'||!['en-new-form','en-pack-form','en-grade-form','en-lesson-form'].includes(form.id))return false;
 const f=new FormData(form), get=(k,n)=>String(f.get(k)||'').trim().slice(0,n), s=enStore(), pid=form.dataset.pack, gid=form.dataset.grade, pack=englishPacks().find(x=>x.id===pid&&x.id!==previewEnglish.id), loc=`${pid}/${gid}`;
 if(form.id==='en-new-form'){
  const country=get('new-country',70),title=get('new-title',100),version=get('new-version',100);if(!title||!country||!version){toast('أكمل بيانات المنهج.');return true;}
  if(s.packs.length>=80){toast('وصلت إلى حد المناهج في هذه المعاينة.');return true;}
  if(englishPacks().some(p=>p.title.toLowerCase()===title.toLowerCase()&&p.country===country)){toast('هذا المنهج موجود. اختره لتحديثه.');return true;}
  const id=`curr-${Date.now()}-${Math.random().toString(36).slice(2,9)}`;s.packs.push({id,country,title,version});const durable=save();location.hash=adminEnRoute(id,'p1');if(!durable)render();return true;
 }
 if(!pack||!englishGrade(gid)&&form.id!=='en-pack-form')return true;
 if(form.id==='en-pack-form'){
  const title=get('pack-title',100),country=get('country',70),version=get('version',100);if(!title||!country||!version){toast('أكمل بيانات المنهج.');return true;}
  if(englishPacks().some(p=>p.id!==pid&&p.title.toLowerCase()===title.toLowerCase()&&p.country===country)){toast('يوجد منهج بالاسم والدولة نفسيهما.');return true;}
  if(pid===coreEnglish.id)s.meta={title,country,version};else Object.assign(pack,{title,country,version});
 }else if(form.id==='en-grade-form'){
  const title=get('reference',120),url=get('url',500);if(url){try{const u=new URL(url);if(u.protocol!=='https:'||u.username||u.password)throw 0;}catch{toast('اكتب رابط HTTPS صالحاً.');document.getElementById('en-url').focus();return true;}}
  s.grades[loc]={title,url};
 }else{
  const title=get('lesson-title',110),topic=get('topic',100),body=get('body',2200),example=get('example',500),question=get('question',180),correct=get('right',130),wrong=get('wrong',130);if(!title||!body){toast('اكتب عنوان الدرس والشرح.');return true;}
  if((question||correct||wrong)&&(!question||!correct||!wrong||normalizeAnswer(correct)===normalizeAnswer(wrong))){toast('اكتب سؤالاً وإجابتين مختلفتين، أو اتركها كلها فارغة.');return true;}
  const rows=s.lessons[loc] ||= [], existing=rows.find(r=>r.id===form.dataset.row), lesson={title,topic,body,example,question,correct,wrong};
  if(existing){if(existing.correct!==correct||existing.question!==question||existing.wrong!==wrong)delete s.answers[enKey(pid,gid,existing.id)];Object.assign(existing,lesson);}else{if(rows.length>=60){toast('وصلت إلى حد الدروس لهذا الصف.');return true;}rows.push({id:`lesson-${Date.now()}-${Math.random().toString(36).slice(2,9)}`,...lesson});}
  delete state.englishEditor;
 }
 const ok=save();render();toast(ok?'حُفظ التعديل على هذا الجهاز.':'التعديل في الجلسة فقط. مساحة التخزين غير متاحة.');return true;
}
