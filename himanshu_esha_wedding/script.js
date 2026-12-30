(() => {
  const c = window.INVITE_CONFIG;
  const $ = (s) => document.querySelector(s);
  const intro = $('#intro'), main = $('#invitation'), audio = $('#bgMusic');
  let language = 'en', musicReady = false;
  const params = new URLSearchParams(location.search);
  const familyKey = params.get('family');
  const family = familyKey && c.familyLinks[familyKey] ? c.familyLinks[familyKey] : null;
  if (family) document.title = `${family.label} | Himanshu & Esha`;

  function renderEvents(){
    const visible = family && Array.isArray(family.events) ? c.events.filter(e => family.events.includes(e.name)) : c.events;
    $('#eventGrid').innerHTML = visible.map((e,i)=>`<button class="event-card" type="button" data-index="${c.events.indexOf(e)}"><div class="event-art ${e.art}"></div><div class="event-info"><span class="date">${e.date} · ${e.day}</span><h3>${language==='hi'?e.hindi:e.name}</h3><p>${e.time}</p></div></button>`).join('');
    $('#eventGrid').querySelectorAll('.event-card').forEach(btn=>btn.addEventListener('click',()=>openEvent(c.events[Number(btn.dataset.index)])));
    $('#rsvpEvents').innerHTML = visible.map(e=>`<label><input type="checkbox" name="functions" value="${e.name}"><span>${language==='hi'?e.hindi:e.name}</span></label>`).join('');
  }
  function renderTimeline(){
    const items = [c.events[0] && {date:c.events[0].date,name:'Check-in',time:'12:00 PM'},
      {date:'Tuesday, 26 January',name:'Vidai',time:''},
      {date:'Tuesday, 26 January',name:'Check-out',time:'After the Vidai'}];
    $('#timelineItems').innerHTML = items.map(x=>`<div class="timeline-row"><span>${x.name} <small>· ${x.date}</small></span><time>${x.time}</time></div>`).join('');
  }
  function openEvent(e){$('#modalDate').textContent=e.date;$('#modalName').textContent=language==='hi'?e.hindi:e.name;$('#modalTime').textContent=e.time;$('#modalScene').textContent=e.scene;$('#eventModal').classList.add('show');$('#eventModal').setAttribute('aria-hidden','false');}
  function closeEvent(){$('#eventModal').classList.remove('show');$('#eventModal').setAttribute('aria-hidden','true');}
  function setLanguage(next){language=next;document.documentElement.lang=next;document.body.classList.toggle('lang-hi',next==='hi');document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[next]);$('#languageToggle').innerHTML=next==='en'?'EN <span>|</span> हिंदी':'EN <span>|</span> हिंदी';renderEvents();}
  $('#languageToggle').addEventListener('click',()=>setLanguage(language==='en'?'hi':'en'));
  $('#enterButton').addEventListener('click',async()=>{
    intro.classList.add('exit');main.classList.remove('locked');main.classList.add('open');main.setAttribute('aria-hidden','false');
    if(c.musicFile){try{const response=await fetch(c.musicFile,{method:'HEAD'});if(response.ok){audio.src=c.musicFile;await audio.play();musicReady=true;$('#muteToggle').textContent='♫';}}catch(_){/* Music is optional until a licensed file is added. */}}
    setTimeout(()=>{intro.style.display='none';document.body.style.overflow='auto';},1050);
  });
  $('#muteToggle').addEventListener('click',()=>{if(!musicReady){$('#formNote').textContent='Add a licensed MP3 at assets/music.mp3 to enable the music.';return;}audio.muted=!audio.muted;$('#muteToggle').textContent=audio.muted?'♪':'♫';});
  $('#modalClose').addEventListener('click',closeEvent);$('#eventModal').addEventListener('click',e=>{if(e.target.id==='eventModal')closeEvent();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeEvent();});
  $('#rsvpForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const guest=(data.get('guest')||'').trim();const count=data.get('count');const functions=data.getAll('functions');if(!guest||!count||!functions.length){$('#formNote').textContent='Please complete all fields and select at least one function.';return;}if(!c.hostWhatsAppNumber){$('#formNote').textContent='RSVP is ready. Add the host WhatsApp number in config.js to activate sending.';return;}const msg=`Wedding RSVP — Himanshu & Esha\nGuest name: ${guest}\nNumber attending: ${count}\nFunctions attending: ${functions.join(', ')}`;window.open(`https://wa.me/${c.hostWhatsAppNumber}?text=${encodeURIComponent(msg)}`,'_blank','noopener');});
  renderEvents();renderTimeline();document.body.style.overflow='hidden';
})();
