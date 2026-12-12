/* ============ EDIT YOUR DETAILS HERE ============ */
const CONFIG = {
  groom: 'VIVEK MITTAL',
  bride: 'RIJUL BANSAL',
  dateISO: '2027-01-29T19:00:00+05:30',   // [WEDDING DATE] + [WEDDING TIME] – drives countdown, calendar & display
  time: '7:00 PM',
  venueName: 'Plot No. 212 · Kalhaar Blues & Greens,Sanand, Ahmedabad',
  whatsapp: '7405140745',                // RSVPs can be sent here (country code + number, no +)
  events: [
    { name: 'Mehendi',            icon: '🌼', date: '2027-01-26', time: '11:00 AM', venue: 'Kalhaar Blues & Greens', addr: 'Plot No. 212 · Kalhaar Blues & Greens, Sanand, Ahmedabad', map: 'Ahmedabad, Gujarat' },
    { name: 'Haldi',          icon: '🌿', date: '2027-01-28', time: '4:00 PM',  venue: 'Kalhaar Blues & Greens', addr: 'Plot No. 212 · Kalhaar Blues & Greens, Sanand, Ahmedabad', map: 'Ahmedabad, Gujarat' },
    { name: 'Sangeet',          icon: '🥁', date: '2027-01-28', time: '7:00 PM',  venue: 'Kalhaar Blues & Greens', addr: 'Plot No. 212 · Kalhaar Blues & Greens, Sanand, Ahmedabad', map: 'Ahmedabad, Gujarat' },
    { name: 'Wedding Ceremony', icon: '🔥', date: '2027-01-29', time: '7:00 PM',  venue: 'Kalhaar Blues & Greens', addr: 'Plot No. 212 · Kalhaar Blues & Greens, Sanand, Ahmedabad', map: 'Ahmedabad, Gujarat' },
    { name: 'Reception',        icon: '🥂', date: '2027-01-30', time: '8:00 PM',  venue: 'Kalhaar Blues & Greens', addr: 'Plot No. 212 · Kalhaar Blues & Greens, Sanand, Ahmedabad', map: 'Ahmedabad, Gujarat' }
  ],
  families: [
    { side: "Bride's family", lines: ['Shri Purshottam Bansal & Smt. Sanju Bansal'], phones: [['[NAME]', '+910000000000']] },
    { side: "Groom's family", lines: ['Shri Vijay Mittal & Smt. Vandana Mittal'], phones: [['Vijay Mittal', '9879496673']] }
  ],
  travel: [
    { t: 'By air', d: '[Nearest airport, distance from venue and tips for pickup.]', map: 'Ahmedabad International Airport' },
    { t: 'By train', d: '[Nearest railway station and arrival tips.]', map: 'Ahmedabad Junction Railway Station' },
    { t: 'By road', d: '[Driving directions, parking and shuttle details.]', map: 'Ahmedabad, Gujarat' }
  ],
  hotels: [
    { name: 'Kalhaar Blues & Greens', addr: 'Plot No. 212 · Kalhaar Blues & Greens, Sanand, Ahmedabad', phone: '+910000000000', map: 'Hotels in Ahmedabad' },
    
  ]
};
/* ================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wedding = new Date(CONFIG.dateISO);
const fmt = (d, o) => d.toLocaleDateString('en-IN', o);
const evDate = s => fmt(new Date(s + 'T12:00:00'), { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
const mapsDir = q => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q);
const mapsEmbed = q => 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&output=embed';
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

/* ---- Fill text placeholders ---- */
const bind = {
  groom: CONFIG.groom, bride: CONFIG.bride, time: CONFIG.time, venueName: CONFIG.venueName,
  weekday: fmt(wedding, { weekday: 'long' }), date: fmt(wedding, { day: 'numeric', month: 'long', year: 'numeric' }),
  dateFull: fmt(wedding, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  monthYear: fmt(wedding, { month: 'long', year: 'numeric' }), day: wedding.getDate()
};
$$('[data-k]').forEach(n => n.textContent = bind[n.dataset.k]);
document.title = `${CONFIG.groom} & ${CONFIG.bride} · Wedding Invitation`;

/* ---- Placeholder portraits (inline SVG) ---- */
const ph = k => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#efe2c3"/>` +
  (k === 'couple' ? `<circle cx="110" cy="150" r="40" fill="#c9a96a"/><circle cx="190" cy="150" r="40" fill="#c9a96a"/><path d="M40 400q0-140 70-140t40 140zM150 400q-30-140 40-140t70 140z" fill="#a8281a" opacity=".75"/>`
  : `<circle cx="150" cy="150" r="54" fill="#c9a96a"/><path d="M50 400q0-150 100-150t100 150z" fill="${k === 'bride' ? '#a8281a' : '#5e1423'}" opacity=".8"/>`) +
  `<text x="150" y="385" text-anchor="middle" font-family="serif" font-size="16" fill="#fff" opacity=".9">Your photo here</text></svg>`);
$$('img[data-ph]').forEach(i => { i.src = ph(i.dataset.ph); i.loading = 'lazy'; });

/* ---- Render events, venues, RSVP checkboxes ---- */
CONFIG.events.forEach((e, i) => {
  $('#timeline').append(el(`<li><div class="ico">${e.icon}</div><h3>${e.name}</h3>
    <p class="when">${evDate(e.date)} · ${e.time}</p><p>${e.venue}</p><a class="btn ghost" href="#venue-${i}">View map</a></li>`));
  $('#venueList').append(el(`<article class="vcard" id="venue-${i}"><p class="tag">${e.name} · ${evDate(e.date)}, ${e.time}</p>
    <h3>${e.venue}</h3><p>${e.addr}</p>
    <iframe loading="lazy" title="Map for ${e.name}" referrerpolicy="no-referrer-when-downgrade" src="${mapsEmbed(e.map)}"></iframe>
    <a class="btn gold" target="_blank" rel="noopener" href="${mapsDir(e.map)}">Get directions</a></article>`));
  $('#eventChecks').append(el(`<label class="pill"><input type="checkbox" name="events" value="${e.name}" checked><span>${e.name}</span></label>`));
});
$('select[name=guests]').innerHTML = Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}">${i + 1} ${i ? 'guests' : 'guest'}</option>`).join('');
CONFIG.families.forEach(f => $('#familyList').append(el(`<div class="fam"><h3>${f.side}</h3>${f.lines.map(l => `<p>${l}</p>`).join('')}
  ${f.phones.map(p => `<a class="call" href="tel:${p[1]}">Call ${p[0]}</a>`).join('')}</div>`)));
CONFIG.travel.forEach(t => $('#travelList').append(el(`<div class="tcard"><h3 class="script">${t.t}</h3><p>${t.d}</p>
  <a class="btn ghost" target="_blank" rel="noopener" href="${mapsDir(t.map)}">Open in Maps</a></div>`)));
CONFIG.hotels.forEach(h => $('#hotelList').append(el(`<div class="hotel"><h3>${h.name}</h3><p>${h.addr}</p>
  <p><a href="tel:${h.phone}">${h.phone}</a></p><a class="btn ghost" target="_blank" rel="noopener" href="${mapsDir(h.map)}">Get directions</a></div>`)));

/* ---- Door opening ---- */
const gate = $('#gate');
$('#openBtn').addEventListener('click', () => {
  gate.classList.add('open');
  document.body.classList.remove('locked');
  window.scrollTo(0, 0);
  setTimeout(() => gate.remove(), 2400);
  if (!music.on) toggleMusic();   // user gesture allows audio to start
});

/* ---- Navigation ---- */
const menu = $('#menu'), navBtn = $('#navBtn');
const setMenu = on => { menu.classList.toggle('show', on); navBtn.setAttribute('aria-expanded', on); navBtn.textContent = on ? '✕' : '☰'; };
navBtn.addEventListener('click', () => setMenu(!menu.classList.contains('show')));
menu.addEventListener('click', e => e.target.tagName === 'A' && setMenu(false));
$('#topBtn').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

/* ---- Scroll reveal ---- */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .12 });
$$('.reveal').forEach(n => io.observe(n));

/* ---- Countdown ---- */
const pad = n => String(n).padStart(2, '0');
function tick() {
  let s = Math.max(0, Math.floor((wedding - Date.now()) / 1000));
  $('#cd-d').textContent = pad(Math.floor(s / 86400));
  $('#cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
  $('#cd-m').textContent = pad(Math.floor(s % 3600 / 60));
  $('#cd-s').textContent = pad(s % 60);
  if (!s) $('#cdNote').textContent = 'The celebrations have begun!';
}
tick(); setInterval(tick, 1000);

/* ---- Scratch to reveal ---- */
const box = $('#scratch'), cv = $('#scratchCanvas'), ctx = cv.getContext('2d');
let drawing = false, moves = 0;
function paintCover() {
  const r = box.getBoundingClientRect(); cv.width = r.width; cv.height = r.height;
  const g = ctx.createLinearGradient(0, 0, r.width, r.height);
  g.addColorStop(0, '#e6c36e'); g.addColorStop(.5, '#b98a2e'); g.addColorStop(1, '#e6c36e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
  ctx.fillStyle = 'rgba(94,20,35,.8)'; ctx.font = '600 22px "Cormorant Garamond",serif'; ctx.textAlign = 'center';
  ctx.fillText('Scratch here ✦', r.width / 2, r.height / 2);
}
function scratchAt(e) {
  const r = cv.getBoundingClientRect();
  ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath();
  ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, 7); ctx.fill();
  if (++moves % 8 === 0) checkCleared();
}
function checkCleared() {
  const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0, n = 0;
  for (let i = 3; i < d.length; i += 160) { n++; if (!d[i]) clear++; }
  if (clear / n > .45) reveal();
}
function reveal() { box.classList.add('done'); }
cv.addEventListener('pointerdown', e => { drawing = true; cv.setPointerCapture(e.pointerId); scratchAt(e); });
cv.addEventListener('pointermove', e => drawing && scratchAt(e));
cv.addEventListener('pointerup', () => { drawing = false; checkCleared(); });
$('#revealBtn').addEventListener('click', reveal);
paintCover(); addEventListener('resize', () => !box.classList.contains('done') && paintCover());

/* ---- Add to calendar ---- */
const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const endD = new Date(wedding.getTime() + 4 * 3600e3);
const title = `Wedding of ${CONFIG.groom} & ${CONFIG.bride}`;
$('#gcalBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) +
  `&dates=${stamp(wedding)}/${stamp(endD)}&location=` + encodeURIComponent(CONFIG.venueName) + '&details=' + encodeURIComponent('We would love to celebrate with you!');
$('#icsBtn').addEventListener('click', () => {
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT', 'UID:' + stamp(wedding) + '@wedding',
    'DTSTAMP:' + stamp(new Date()), 'DTSTART:' + stamp(wedding), 'DTEND:' + stamp(endD), 'SUMMARY:' + title,
    'LOCATION:' + CONFIG.venueName, 'DESCRIPTION:We would love to celebrate with you!', 'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = el('<a></a>'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'wedding.ics';
  document.body.append(a); a.click(); a.remove();
});

/* ---- RSVP ---- */
const form = $('#rsvpForm');
const setErr = (name, msg) => { const f = form.elements[name]; (f.closest ? f : f[0]).closest('label,fieldset').querySelector('.err').textContent = msg; };
form.elements.attend.forEach(r => r.addEventListener('change', () => $('#eventPick').style.display = form.attend.value === 'Yes' ? '' : 'none'));
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim(), phone = form.phone.value.replace(/[\s-]/g, ''), yes = form.attend.value === 'Yes';
  const events = $$('input[name=events]:checked', form).map(c => c.value);
  const bad = { name: name.length < 2 ? 'Please enter your name.' : '', phone: /^(\+?91)?[6-9]\d{9}$/.test(phone) ? '' : 'Enter a valid 10-digit mobile number.' };
  setErr('name', bad.name); setErr('phone', bad.phone);
  $('#eventPick .err').textContent = yes && !events.length ? 'Choose at least one event.' : '';
  if (bad.name || bad.phone || (yes && !events.length)) { $('.err:not(:empty)', form)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  const rsvp = { name, phone, guests: form.guests.value, attend: yes ? 'Yes' : 'No', events: yes ? events : [] };
  try { localStorage.setItem('rsvp', JSON.stringify(rsvp)); } catch (_) {}
  $('#doneTitle').textContent = yes ? `Thank you, ${name.split(' ')[0]}!` : 'We will miss you';
  $('#doneText').textContent = yes ? `We are delighted you will join us for ${events.join(', ')}. Party of ${rsvp.guests}.` : 'Thank you for letting us know. You will be in our hearts on the day.';
  const msg = `RSVP – ${title}\nName: ${name}\nPhone: ${phone}\nAttending: ${rsvp.attend}${yes ? `\nGuests: ${rsvp.guests}\nEvents: ${events.join(', ')}` : ''}`;
  $('#waBtn').href = `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent(msg);
  form.hidden = true; $('#rsvpDone').hidden = false; $('#rsvpDone').scrollIntoView({ block: 'center', behavior: 'smooth' });
});
$('#editRsvp').addEventListener('click', () => { form.hidden = false; $('#rsvpDone').hidden = true; });

/* ---- Petals ---- */
const pl = $('#petals');
for (let i = 0; i < 14; i++) {
  const p = el('<i class="petal"></i>');
  p.style.cssText = `left:${Math.random() * 100}%;--dx:${(Math.random() - .5) * 160}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 14}s;transform:scale(${.6 + Math.random() * .7})`;
  if (i % 3 === 0) p.classList.add('m'); pl.append(p);
}

/* ---- Music (soft generated raga-style pad; swap for an mp3 via CONFIG if you like) ---- */
const music = { on: false, ctx: null, timer: null };
function toggleMusic() {
  const btn = $('#musicBtn'); music.on = !music.on; btn.setAttribute('aria-pressed', music.on);
  if (!music.on) { clearInterval(music.timer); music.ctx && music.ctx.suspend(); return; }
  if (!music.ctx) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    music.ctx = new AC();
    const c = music.ctx, master = c.createGain(); master.gain.value = .12; master.connect(c.destination);
    const scale = [261.6, 293.7, 329.6, 392, 440, 523.3];             // Bhupali-style pentatonic
    const note = (f, t, d) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.7, t + .05); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(master); o.start(t); o.stop(t + d); };
    const drone = c.createOscillator(), dg = c.createGain(); drone.frequency.value = 130.8; dg.gain.value = .35; drone.connect(dg).connect(master); drone.start();
    music.play = () => note(scale[Math.floor(Math.random() * scale.length)], c.currentTime, 2.4);
  } else music.ctx.resume();
  music.timer = setInterval(() => music.play && music.play(), 900);
}
$('#musicBtn').addEventListener('click', toggleMusic);
