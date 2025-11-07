const dateInput = document.getElementById('date');
const btn = document.getElementById('check');
const resultSection = document.getElementById('result');
const signEl = document.getElementById('sign');
const descEl = document.getElementById('desc');
const shareBtn = document.getElementById('share');
const switchBtn = document.getElementById('switch');

const ZODIAC = [
  [[3,21],[4,19],'Aries','Berani, percaya diri, dan energik.'],
  [[4,20],[5,20],'Taurus','Praktis, sabar, dan setia.'],
  [[5,21],[6,20],'Gemini','Cerdas, mudah bergaul, dan penuh rasa ingin tahu.'],
  [[6,21],[7,22],'Cancer','Peka, penyayang, dan protektif.'],
  [[7,23],[8,22],'Leo','Percaya diri, karismatik, dan dermawan.'],
  [[8,23],[9,22],'Virgo','Analitis, perfeksionis, dan pekerja keras.'],
  [[9,23],[10,22],'Libra','Adil, harmonis, dan diplomatis.'],
  [[10,23],[11,21],'Scorpio','Misterius, kuat, dan setia.'],
  [[11,22],[12,21],'Sagitarius','Petualang, optimis, dan jujur.'],
  [[12,22],[1,19],'Capricorn','Disiplin, ambisius, dan realistis.'],
  [[1,20],[2,18],'Aquarius','Kreatif, mandiri, dan humanis.'],
  [[2,19],[3,20],'Pisces','Imajinatif, sensitif, dan penuh kasih.']
];

function getSign(month, day){
  for(const [start, end, name, desc] of ZODIAC){
    const [sm, sd] = start; const [em, ed] = end;
    if((sm <= em && (month > sm || (month === sm && day >= sd)) && (month < em || (month === em && day <= ed))) ||
       (sm > em && ((month > sm || (month === sm && day >= sd)) || (month < em || (month === em && day <= ed))))){
      return {sign: name, description: desc};
    }
  }
  return null;
}

function animateIn(){ resultSection.classList.remove('hidden'); resultSection.animate([{opacity:0, transform:'translateY(8px)'},{opacity:1, transform:'translateY(0)'}],{duration:360, easing:'cubic-bezier(.2,.9,.3,1)'}); }

btn.addEventListener('click', ()=>{
  const val = dateInput.value; if(!val){alert('Pilih tanggal lahir dulu.');return;}
  const dt = new Date(val); const res = getSign(dt.getMonth()+1, dt.getDate());
  if(!res){alert('Zodiak tidak ditemukan.');return;}
  signEl.textContent = res.sign; descEl.textContent = res.description; animateIn();
});

shareBtn && shareBtn.addEventListener('click', ()=>{ const text = `${signEl.textContent} — ${descEl.textContent}`; navigator.clipboard?.writeText(text).then(()=> alert('Hasil disalin!')); });
switchBtn && switchBtn.addEventListener('click', ()=>{ alert('Ini versi static. Tombol switch demo.'); });