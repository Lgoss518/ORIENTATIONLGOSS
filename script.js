(()=>{
 const form=document.getElementById('registration');
 const phone=document.getElementById('phone');
 const city=document.getElementById('city');
 const cityOtherField=document.getElementById('cityOtherField');
 const cityOther=document.getElementById('cityOther');
 const error=document.getElementById('error');
 const success=document.getElementById('success');
 const retry=document.getElementById('retry');
 const respondents=[...form.querySelectorAll('input[name=respondent]')];
 const nameLabel=document.querySelector('label[for=name]');
 let language='ar';
 const t=(ar,fr)=>language==='ar'?ar:fr;
 function setLanguage(lang){
   language=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
   document.querySelectorAll('[data-ar][data-fr]').forEach(el=>el.textContent=el.dataset[lang]);
   document.querySelectorAll('[data-label-ar][data-label-fr]').forEach(el=>el.label=el.dataset[lang==='ar'?'labelAr':'labelFr']);
   document.querySelectorAll('[data-ph-ar][data-ph-fr]').forEach(el=>el.placeholder=el.dataset[lang==='ar'?'phAr':'phFr']);
   document.querySelectorAll('[data-lang]').forEach(b=>{let active=b.dataset.lang===lang;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
   updateNameLabel();
   document.title=t('Orientation LGOSS — التسجيل','Orientation LGOSS — Inscription');error.hidden=true;
 }
 function updateNameLabel(){
   const parent=document.getElementById('respondent-parent').checked;
   nameLabel.textContent=parent?t('الاسم الكامل للتلميذ(ة)','Nom complet de l’élève'):t('الاسم الكامل','Nom complet');
 }
 respondents.forEach(r=>r.addEventListener('change',()=>{
   updateNameLabel();
   respondents.forEach(el=>{el.classList.remove('invalid');el.removeAttribute('aria-invalid')});
 }));
 const languageDialog=document.getElementById('language-dialog');
 const languageChoices=[...languageDialog.querySelectorAll('[data-choice-lang]')];
 const languageKey='lgoss-language-v1';
 let savedLanguage=null;
 try{savedLanguage=sessionStorage.getItem(languageKey)}catch{}
 const allowedLanguage=lang=>lang==='ar'||lang==='fr';
 const rememberLanguage=lang=>{try{sessionStorage.setItem(languageKey,lang)}catch{}};
 const requestedLanguage=new URLSearchParams(location.search).get('lang');
 if(allowedLanguage(savedLanguage))setLanguage(savedLanguage);
 else if(allowedLanguage(requestedLanguage))setLanguage(requestedLanguage);
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
   setLanguage(b.dataset.lang);rememberLanguage(b.dataset.lang);
 }));
 function openLanguageDialog(){
   document.documentElement.classList.add('language-gate-open');
   // Native modal blocks interaction and traps focus. The fallback serves older webviews.
   if(typeof languageDialog.showModal==='function'){
     languageDialog.showModal();
     document.getElementById('language-dialog-title').focus({preventScroll:true});
   }
   else{
     languageDialog.setAttribute('open','');
     document.documentElement.classList.add('language-gate-fallback');
     document.querySelectorAll('header,main').forEach(el=>{el.setAttribute('inert','');el.setAttribute('aria-hidden','true')});
     languageChoices[0].focus();
   }
 }
 function chooseLanguage(lang){
   setLanguage(lang);rememberLanguage(lang);
   if(typeof languageDialog.close==='function')languageDialog.close();
   else languageDialog.removeAttribute('open');
   document.documentElement.classList.remove('language-gate-open','language-gate-fallback');
   document.querySelectorAll('header,main').forEach(el=>{el.removeAttribute('inert');el.removeAttribute('aria-hidden')});
 }
 languageChoices.forEach(b=>b.addEventListener('click',()=>chooseLanguage(b.dataset.choiceLang)));
 languageDialog.addEventListener('cancel',event=>event.preventDefault());
 languageDialog.addEventListener('keydown',event=>{
   if(event.key==='Tab'&&document.documentElement.classList.contains('language-gate-fallback')){
     const next=event.shiftKey?languageChoices.at(-1):languageChoices[0];
     const current=event.shiftKey?languageChoices[0]:languageChoices.at(-1);
     if(document.activeElement===current){event.preventDefault();next.focus()}
   }
 });
 if(!allowedLanguage(savedLanguage))openLanguageDialog();
 function updateCity(){const other=city.value==='Autre localité au Maroc';cityOtherField.hidden=!other;cityOther.required=other;if(!other)cityOther.value='';}
 city.addEventListener('change',updateCity);updateCity();
 function normalizeDigits(value){return value.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776))}
 function normalizePhone(value){
   let digits=normalizeDigits(value).replace(/[^0-9]/g,'');
   if(digits.startsWith('00212'))digits=digits.slice(5);
   else if(digits.startsWith('212')&&digits.length===12)digits=digits.slice(3);
   if(digits.startsWith('0')&&digits.length===10)digits=digits.slice(1);
   return /^[67][0-9]{8}$/.test(digits)?'+212'+digits:null;
 }
 function normalizeGrade(value){
   const normalized=normalizeDigits(value.trim()).replace(/[،٫,]/g,'.');
   if(!/^[0-9]{1,2}(\.[0-9]{1,2})?$/.test(normalized))return null;
   const n=Number(normalized);return Number.isFinite(n)&&n>=0&&n<=20?normalized:null;
 }
 function showError(field,message){
   error.textContent=message;error.hidden=false;
   field.classList.add('invalid');field.setAttribute('aria-invalid','true');
   if(field===phone)field.parentElement.classList.add('invalid');
   field.focus();field.scrollIntoView({behavior:'smooth',block:'center'});
 }
 form.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',()=>{el.classList.remove('invalid');el.removeAttribute('aria-invalid');phone.parentElement.classList.remove('invalid');error.hidden=true;success.hidden=true}));
 form.addEventListener('submit',event=>{
   event.preventDefault();
   const name=document.getElementById('name'),filiere=document.getElementById('filiere'),grade=document.getElementById('grade'),consent=document.getElementById('consent');
   const respondent=respondents.find(r=>r.checked);
   if(!respondent)return showError(respondents[0],t('اختار شكون كيعمّر الاستمارة.','Indiquez qui remplit le formulaire.'));
   if(!name.value.trim())return showError(name,t('دخل الاسم الكامل ديالك.','Saisissez votre nom complet.'));
   const number=normalizePhone(phone.value);
   if(!number)return showError(phone,t('دخل رقم واتساب مغربي صحيح (06 أو 07).','Saisissez un numéro WhatsApp marocain valide (06 ou 07).'));
   if(!filiere.value)return showError(filiere,t('اختار شعبة الباك.','Choisissez votre filière.'));
   if(!city.value)return showError(city,t('اختار المدينة ديالك.','Choisissez votre ville.'));
   if(city.value==='Autre localité au Maroc'&&!cityOther.value.trim())return showError(cityOther,t('دخل اسم المدينة أو الجماعة بالمغرب.','Précisez votre localité au Maroc.'));
   const regional=normalizeGrade(grade.value);
   if(regional===null)return showError(grade,t('دخل المعدل ديال الامتحان الجهوي بين 0 و20.','Indiquez la moyenne du régional, entre 0 et 20.'));
   if(!consent.checked)return showError(consent,t('وافق على مشاركة المعلومات باش نكمّلو طلبك.','Acceptez la transmission de vos informations pour continuer.'));
   const cityValue=city.value==='Autre localité au Maroc'?cityOther.value.trim():city.value;
   const rawSource=new URLSearchParams(location.search).get('utm_source');
   const source=rawSource&&/^[a-zA-Z0-9_.-]{1,40}$/.test(rawSource)?rawSource:"Lien d'inscription";
   const message=['Bonjour Orientation LGOSS !','Je souhaite m’inscrire au programme d’accompagnement pour les écoles publiques.','','Formulaire rempli par : '+respondent.value,'Nom complet de l’élève : '+name.value.trim(),'WhatsApp : '+number,'Filière : '+filiere.value,'Ville : '+cityValue,'Moyenne du régional /20 : '+regional,'Source : '+source].join('\n');
   const url='https://wa.me/212638067762?text='+encodeURIComponent(message);
   retry.href=url;success.hidden=false;error.hidden=true;
   window.open(url,'_blank','noopener,noreferrer');
 });
})();
