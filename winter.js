/* Presentation only: no application state, persistence or network requests. */
function isWinterHolidaySeason(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {timeZone:'Europe/Rome', month:'numeric', day:'numeric'}).formatToParts(date);
  const month = Number(parts.find(p=>p.type==='month').value);
  const day = Number(parts.find(p=>p.type==='day').value);
  return month === 12 || month === 1 || (month === 11 && day === 30);
}
(() => {
  const root=document.documentElement;
  let timer;
  function updateWinterTheme(){
    const active = isWinterHolidaySeason();
    root.classList.toggle('theme-winter',active);
    syncMotion(active);
    clearTimeout(timer);
    timer=setTimeout(updateWinterTheme,60000-Date.now()%60000);
  }
  // Original, lightweight vector ornaments. Kept in reserved decorative bands.
  const shapes={
    penguin:'<ellipse cx="50" cy="57" rx="28" ry="37" fill="#122c42"/><ellipse cx="50" cy="62" rx="19" ry="27" fill="#e5f6ff"/><path d="M22 49L9 75L26 68M78 49L91 75L74 68" fill="#234a60"/><circle cx="41" cy="40" r="3" fill="#07131f"/><circle cx="59" cy="40" r="3" fill="#07131f"/><path d="M45 47L55 47L50 54Z" fill="#d8b980"/><path d="M25 57Q50 65 75 57M65 60L69 77" stroke="#8d304b" stroke-width="7"/><path d="M28 92H44M56 92H72" stroke="#d8b980" stroke-width="5"/>',
    snowman:'<circle cx="50" cy="72" r="24" fill="#d4edfa"/><circle cx="50" cy="38" r="18" fill="#effaff"/><path d="M26 24H74M36 22V7H63V22" stroke="#a9cbdc" stroke-width="4" fill="#18364e"/><path d="M31 52H68L64 70" stroke="#8e3b50" stroke-width="6"/><circle cx="44" cy="35" r="2" fill="#122c42"/><circle cx="56" cy="35" r="2" fill="#122c42"/><path d="M50 40L65 44L50 46" fill="#cd9e60"/><path d="M47 69H53M47 80H53M26 65L10 49M74 65L90 49" stroke="#54788a" stroke-width="3"/>',
    ginger:'<path d="M36 35C15 8 69 -1 66 27L63 35L86 43Q96 55 82 58L66 53L69 75L81 86Q81 99 68 94L51 79L35 94Q21 99 21 85L34 72L34 53L18 58Q4 54 15 43Z" fill="#a88155" stroke="#e9d1a7" stroke-width="2"/><path d="M40 29Q50 36 60 29M22 47L26 54M75 47L72 54M29 84L36 86M67 85L73 82" stroke="#f8f3df" fill="none" stroke-width="3"/><circle cx="42" cy="21" r="2" fill="#fff"/><circle cx="57" cy="21" r="2" fill="#fff"/><circle cx="50" cy="49" r="3" fill="#8a354b"/><circle cx="50" cy="61" r="3" fill="#8a354b"/>',
    santa:'<path d="M23 92Q16 59 34 53H66Q84 60 78 92Z" fill="#85304a" stroke="#e3bd88"/><circle cx="50" cy="37" r="20" fill="#e2c6a3"/><path d="M29 40Q50 59 71 40Q69 73 50 77Q30 66 29 40" fill="#eef8ff"/><path d="M28 25Q38 -4 64 10L78 25L63 21H28" fill="#963c50"/><path d="M28 25H67M27 84H77" stroke="#e9f9ff" stroke-width="6"/><circle cx="79" cy="26" r="6" fill="#fff"/><path d="M23 76H77" stroke="#142b3d" stroke-width="6"/><path d="M45 72H56V80H45Z" stroke="#e8c994" fill="none"/><circle cx="43" cy="36" r="2" fill="#142b3d"/><circle cx="57" cy="36" r="2" fill="#142b3d"/>',
    deer:'<path d="M35 35L23 20L21 4M23 18L10 12M66 35L78 20L80 4M78 18L92 12" fill="none" stroke="#c2ab86" stroke-width="4"/><path d="M35 37L17 28L24 46M65 37L83 28L76 46" fill="#947a59"/><path d="M30 38Q50 25 70 38L65 70L72 94H28L35 70Z" fill="#ad916c" stroke="#ead7b0"/><ellipse cx="50" cy="65" rx="14" ry="10" fill="#d5bc91"/><circle cx="40" cy="48" r="2.5" fill="#102638"/><circle cx="60" cy="48" r="2.5" fill="#102638"/><ellipse cx="50" cy="61" rx="6" ry="4" fill="#8c3547"/><path d="M32 78H68" stroke="#306458" stroke-width="6"/>',
    elf:'<path d="M26 94L33 55H67L76 94Z" fill="#295e54" stroke="#b3d6c9"/><path d="M33 37L19 31L27 48M67 37L81 31L73 48" fill="#dec5a1"/><circle cx="50" cy="40" r="18" fill="#dec5a1"/><path d="M27 27L54 3L74 29Z" fill="#30665d" stroke="#b5ddd1"/><path d="M29 29H73M36 60L50 70L64 60" stroke="#e3bb82" stroke-width="4" fill="none"/><circle cx="43" cy="40" r="2" fill="#122738"/><circle cx="57" cy="40" r="2" fill="#122738"/><path d="M45 49Q50 53 55 49" fill="none" stroke="#8b4e48"/><path d="M28 81H73" stroke="#132c3d" stroke-width="5"/>',
    tree:'<path d="M50 5L72 36H62L83 64H68L91 87H9L32 64H17L38 36H28Z" fill="#235448" stroke="#94cfc5" stroke-width="2"/><path d="M50 87V98M30 42L64 57M25 67L72 80" stroke="#e2c995" stroke-width="3"/><path d="M50 0L53 9L63 9L55 15L58 25L50 19L42 25L45 15L37 9L47 9Z" fill="#e8d9ad"/>',
    gift:'<path d="M18 44H83V91H18Z" fill="#234d69" stroke="#c9e8f6" stroke-width="2"/><path d="M50 43V91M15 44H86V57H15Z" stroke="#e6cf9d" stroke-width="6" fill="none"/><path d="M50 42C4 44 25 9 50 42C87 7 96 43 50 42" stroke="#e6cf9d" stroke-width="4" fill="none"/>'
  };
  function icon(kind){return '<svg class="winter-character winter-'+kind+'" viewBox="0 0 100 100" aria-hidden="true" focusable="false">'+shapes[kind]+'</svg>';}
  function band(parent,title,left,right){
    if(!parent)return;
    const el=document.createElement('div');el.className='winter-decoration winter-scene';el.setAttribute('aria-hidden','true');
    el.innerHTML=icon(left)+'<span class="winter-scene-label"><i>✧</i>'+title+'<small>RANKING SCOPA · WINTER CLUB</small></span>'+icon(right);
    parent.appendChild(el);
  }
  band(document.getElementById('homeMemberPass'),'FROZEN CASINO','penguin','tree');
  band(document.querySelector('.player-member-pass'),'WINTER VIP PASS','snowman','ginger');
  band(document.querySelector('.champions-header'),'IL PALAZZO DEI CAMPIONI','santa','deer');
  for(const [id,title,left,right] of [['historyScreen','CRONACHE D’INVERNO','tree','snowman'],['newMatchScreen','IL TAVOLO DELLE FESTE','elf','gift'],['welcomeScreen','BENVENUTO AL WINTER CLUB','penguin','gift']]){
    const screen=document.getElementById(id);if(!screen)continue;
    const holder=document.createElement('div');holder.className='winter-decoration winter-section';holder.setAttribute('aria-hidden','true');
    screen.insertBefore(holder,screen.querySelector('.brand-bar')?.nextSibling||screen.firstChild);band(holder,title,left,right);
  }
  const snow=document.createElement('div');snow.className='winter-decoration winter-snow';snow.setAttribute('aria-hidden','true');
  for(let i=0;i<8;i++){const flake=document.createElement('span');flake.textContent='❄';flake.style.cssText='--x:'+((i*13+5)%100)+'%;--delay:-'+i*1.7+'s;--duration:'+(15+i)+'s';snow.appendChild(flake);}document.body.appendChild(snow);
  // One shared panorama, clear of the controls on every screen.
  const sky = document.createElement('div');
  sky.className = 'winter-decoration winter-sky';
  sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = `
    <div class="winter-moon"></div>
    <div class="winter-horizon"></div>
    <div class="winter-flight">
      <div class="winter-heading">
        <div class="winter-team">
          <div class="winter-trail"></div>
          <div class="winter-sleigh"></div>
        </div>
      </div>
    </div>
    <div class="winter-parcels">${icon('gift')}${icon('gift')}</div>
    <div class="winter-parcels winter-parcels-right">${icon('gift')}${icon('gift')}</div>`;
  document.querySelector('.app').before(sky);
  const flight = sky.querySelector('.winter-flight');
  const trail = sky.querySelector('.winter-trail');
  function spark(parent, className, x, y, i) {
    const point = document.createElement('i');
    point.className = className;
    point.style.cssText = 'left:'+x+'%;top:'+y+'%;animation-delay:-'+(i*0.73)+'s';
    parent.appendChild(point);
    return point;
  }
  for (let i=0; i<16; i++) {
    spark(sky, 'winter-star', (i*37+3)%99, (i*29+6)%62, i);
    const particle = spark(trail, 'winter-spark', (i*31)%98, (i*47+12)%80, i);
    if (i%5 === 0) particle.textContent = '❄︎';
  }
  for (const header of document.querySelectorAll('.brand-bar, .champions-header')) {
    const lights = document.createElement('div');
    lights.className = 'winter-decoration winter-lights';
    lights.setAttribute('aria-hidden','true');
    for (let i=0; i<13; i++) spark(lights, 'winter-bulb', 2+i*8, 0, i);
    header.appendChild(lights);
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let nextFlight, reverse = false, firstFlight = true;
  function launch() {
    nextFlight = undefined;
    if (document.hidden || motion.matches || !isWinterHolidaySeason()) return;
    flight.classList.toggle('winter-return', reverse);
    flight.classList.add('winter-flying');
    reverse = !reverse;
    firstFlight = false;
    // Measure intervals from takeoff, including the time spent in flight.
    nextFlight = setTimeout(launch, 25000 + Math.random()*20000);
  }
  flight.addEventListener('animationend', event => {
    if (event.target === flight) flight.classList.remove('winter-flying');
  });
  function syncMotion(active) {
    root.classList.toggle('winter-paused', active && document.hidden);
    if (!active || document.hidden || motion.matches) {
      clearTimeout(nextFlight);
      nextFlight = undefined;
      flight.classList.remove('winter-flying');
    } else if (nextFlight === undefined) {
      nextFlight = setTimeout(launch, firstFlight ? 1400 : 25000 + Math.random()*20000);
    }
  }
  if (motion.addEventListener) motion.addEventListener('change', updateWinterTheme);
  else motion.addListener(updateWinterTheme);
  window.addEventListener('pageshow',updateWinterTheme);window.addEventListener('focus',updateWinterTheme);document.addEventListener('visibilitychange',updateWinterTheme);updateWinterTheme();
})();
