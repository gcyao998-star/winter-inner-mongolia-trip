const dialog = document.querySelector('#dayDialog');
const closeButton = document.querySelector('.dialog-close');
const overviewVehicle = document.querySelector('#overviewVehicle');
const overviewVehicleUse = document.querySelector('#overviewVehicleUse');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function pointElementAtStart(element, path) {
  if (!element || !path) return;
  const point = path.getPointAtLength(0);
  const ahead = path.getPointAtLength(2);
  const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;
  element.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
}

function animateAlongPath(element, path, duration = 1200) {
  if (!element || !path || reduceMotion) return Promise.resolve();
  const length = path.getTotalLength();
  const started = performance.now();
  return new Promise(resolve => {
    function frame(now) {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const point = path.getPointAtLength(length * eased);
      const ahead = path.getPointAtLength(Math.min(length, length * eased + 2));
      const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;
      element.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
      if (progress < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function playOverviewJourney() {
  const legs = [
    ['routeFlightOut', '#icon-plane', 1150],
    ['routeTrainOne', '#icon-train', 1050],
    ['routeBus', '#icon-bus', 1050],
    ['routeTrainTwo', '#icon-train', 1050],
    ['routeSleeper', '#icon-train', 1150],
    ['routeFlightBack', '#icon-plane', 1100]
  ];
  for (const [pathId, icon, duration] of legs) {
    const path = document.querySelector(`#${pathId}`);
    overviewVehicleUse?.setAttribute('href', icon);
    pointElementAtStart(overviewVehicle, path);
    await animateAlongPath(overviewVehicle, path, duration);
    await delay(90);
  }
}

const vehicleIcons = {
  plane: '#detailPlane', train: '#detailTrain', bus: '#detailBus', car: '#detailCar'
};

const detailMapConfigs = {
  1: {
    label: '上海向北飞往白城',
    points: [[350,235,'上海',-28,28],[104,58,'白城',-18,-17]],
    legs: [{vehicle:'plane',d:'M350 235 C315 168 265 95 104 58'}]
  },
  2: {
    label: '白城向西北乘火车前往阿尔山',
    points: [[350,218,'白城',-22,28],[92,72,'阿尔山',-25,-17]],
    legs: [{vehicle:'train',d:'M350 218 C286 180 218 102 92 72'}]
  },
  3: {
    label: '阿尔山当地包车环线',
    points: [[72,218,'阿尔山',-25,28],[139,91,'乌苏浪子湖',-37,-17],[256,70,'蓝房子',-24,-17],[338,181,'不冻河',-20,28]],
    legs: [{vehicle:'car',d:'M72 218 C98 157 109 105 139 91 C179 67 217 66 256 70 C306 75 355 117 338 181 C315 229 207 243 72 218'}]
  },
  4: {
    label: '阿尔山向西北乘大巴前往满洲里',
    points: [[350,228,'阿尔山',-28,28],[96,66,'满洲里',-25,-17]],
    legs: [{vehicle:'bus',d:'M350 228 C286 178 210 103 96 66'}]
  },
  5: {
    label: '满洲里包车串联国门、博物馆、猛犸象公园和呼伦湖',
    compact: true,
    points: [[68,72,'满洲里',-23,-17],[154,54,'国门',-14,-15],[96,139,'教堂',-14,25],[225,116,'博物馆',-22,-15],[336,166,'猛犸象公园',-34,27],[273,241,'呼伦湖',-20,25]],
    legs: [{vehicle:'car',d:'M68 72 C102 62 127 55 154 54 C153 91 120 121 96 139 C139 134 182 122 225 116 C267 117 309 135 336 166 C337 207 309 230 273 241'}]
  },
  6: {
    label: '满洲里向东乘火车前往海拉尔',
    points: [[82,102,'满洲里',-24,-17],[350,142,'海拉尔',-25,29]],
    legs: [{vehicle:'train',d:'M82 102 C176 73 273 100 350 142'}]
  },
  7: {
    label: '海拉尔向东南乘卧铺火车前往白城',
    points: [[92,70,'海拉尔',-25,-17],[344,226,'白城',-18,29]],
    legs: [{vehicle:'train',d:'M92 70 C178 102 261 169 344 226'}]
  },
  8: {
    label: '海拉尔乘卧铺到白城，再从白城飞回上海',
    points: [[76,55,'海拉尔',-25,-16],[230,135,'白城',-17,-16],[354,239,'上海',-18,29]],
    legs: [
      {vehicle:'train',d:'M76 55 C129 68 182 103 230 135'},
      {vehicle:'plane',d:'M230 135 C275 166 320 207 354 239'}
    ]
  }
};

const detailVehicleSymbols = `
  <symbol id="detailPlane" viewBox="-35 -25 70 50"><path d="M-31 2L-8-3L1-22L10-20L8-2L30 4L30 11L8 8L1 23L-6 21L-4 7L-29 10Z" fill="#fff9eb" stroke="#315f75" stroke-width="2.5"/><path d="M-20 3L17 5" stroke="#d06545" stroke-width="2.5"/><circle cx="-20" cy="3" r="2" fill="#315f75"/></symbol>
  <symbol id="detailTrain" viewBox="-35 -25 70 50"><rect x="-29" y="-18" width="58" height="34" rx="9" fill="#f8f2e4" stroke="#315f75" stroke-width="3"/><path d="M-20-10H20V2H-20Z" fill="#79a9bf"/><path d="M-24 8H24" stroke="#d06545" stroke-width="4"/><circle cx="-17" cy="18" r="5" fill="#3d4e54"/><circle cx="17" cy="18" r="5" fill="#3d4e54"/></symbol>
  <symbol id="detailBus" viewBox="-35 -25 70 50"><rect x="-29" y="-18" width="58" height="35" rx="7" fill="#f0d58d" stroke="#6e5943" stroke-width="3"/><path d="M-21-11H21V1H-21Z" fill="#8db2c0"/><path d="M-25 7H25" stroke="#b44d37" stroke-width="4"/><circle cx="-18" cy="18" r="5" fill="#404746"/><circle cx="18" cy="18" r="5" fill="#404746"/></symbol>
  <symbol id="detailCar" viewBox="-35 -25 70 50"><path d="M-29 7L-23-8H14L27 2V14H-29Z" fill="#eef2e9" stroke="#315f75" stroke-width="3"/><path d="M-17-6H11L18 2H-20Z" fill="#8db5c4"/><circle cx="-17" cy="15" r="6" fill="#3d4748"/><circle cx="17" cy="15" r="6" fill="#3d4748"/></symbol>`;

function renderDetailMap(dayNumber, day) {
  const config = detailMapConfigs[dayNumber];
  const points = config.points.map(([x,y,name,dx,dy], index) => `
    <g class="mini-city${index === config.points.length - 1 ? ' destination' : ''}" transform="translate(${x} ${y})">
      <circle r="7"/><text x="${dx}" y="${dy}">${name}</text>
    </g>`).join('');
  const legs = config.legs.map((leg, index) => `
    <path id="detailRoute${index}" class="day-flight-path detail-route-leg" d="${leg.d}"/>
    <g class="day-plane realistic-plane detail-route-vehicle" data-leg="${index}"><circle r="24"/><use href="${vehicleIcons[leg.vehicle]}" x="-27" y="-20" width="54" height="40"/></g>`).join('');
  const map = dialog.querySelector('.revised-day-map svg');
  map.outerHTML = `
    <svg viewBox="0 0 430 285" role="img" aria-label="${config.label}" class="${config.compact ? 'compact-map' : ''}">
      <defs><filter id="miniRough"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3"/></filter>${detailVehicleSymbols}</defs>
      <path class="mini-land" filter="url(#miniRough)" d="M48 35c61-25 116 9 157 44 42 36 89 22 126 58 39 38 26 80 65 112-73 24-137 3-191 2-57-1-123 8-153-35-27-40 11-81-3-123-9-27-26-43-1-58Z"/>
      ${legs}${points}
    </svg>`;
  dialog.querySelector('.flight-label').textContent = day.transport;
}

async function animateDetailMap() {
  const legs = [...dialog.querySelectorAll('.detail-route-leg')];
  const vehicles = [...dialog.querySelectorAll('.detail-route-vehicle')];
  for (let index = 0; index < legs.length; index += 1) {
    pointElementAtStart(vehicles[index], legs[index]);
    await animateAlongPath(vehicles[index], legs[index], legs.length > 1 ? 1250 : 2200);
  }
}

function renderTimeline(items) {
  return items.map(([, place, text], index) => `
    <li>
      <span class="route-order">${String(index + 1).padStart(2, '0')}</span><span class="timeline-dot"></span>
      <div><b>${place}</b><small>${text}</small></div>
    </li>`).join('');
}

function renderFacts(facts = []) {
  return facts.map(([label, text]) => `<p><b>${label}：</b>${text}</p>`).join('');
}

function renderNoticeCard(card, index) {
  const sections = card.sections.map(([place, label, text]) => `
    <section class="notice-slip"><h4><span class="location-pin">⌖</span>${place}</h4><p><b>${label}：</b>${text}</p></section>`).join('');
  return `
    <aside class="tip-sheet ${card.type}-guide" aria-label="${card.label}">
      <header><span class="category-icon">${card.icon}</span><div><small>${card.eyebrow}</small><h3>${card.label}</h3></div></header>
      <div class="notice-scatter">${sections}</div>
    </aside>`;
}

function renderCard(card, index, layout) {
  const images = card.images || [];
  const carousel = images.length > 1;
  const headerCount = carousel ? `<span class="slide-count"><b>1</b> / ${images.length}</span>` : '';
  let media = '';

  if (carousel) {
    const slides = images.map(([src, alt], index) => `<figure class="dynamic-slide${index === 0 ? ' is-current' : ''}"><img src="${src}" alt="${alt}"></figure>`).join('');
    const dots = images.map((_, index) => `<button class="${index === 0 ? 'is-active' : ''}" aria-label="第${index + 1}张"></button>`).join('');
    media = `
      <div class="dynamic-carousel" data-carousel>
        <div class="carousel-window"><div class="carousel-track">${slides}</div>
          <button class="carousel-btn prev" type="button" aria-label="上一张图片">‹</button>
          <button class="carousel-btn next" type="button" aria-label="下一张图片">›</button>
        </div>
        <div class="carousel-dots" aria-label="${card.title}图片进度">${dots}</div>
      </div>`;
  } else if (images.length === 1) {
    media = `<figure class="single-real-image"><img src="${images[0][0]}" alt="${images[0][1]}"></figure>`;
  }

  return `
    <article class="journey-stop position-${layout.position} ${card.type}-guide ${images.length ? 'has-real-image' : 'text-only-stop'} size-${card.size}" style="top:${layout.top}px;--piece-index:${index}">
      <header class="route-node"><span class="stop-number">${index + 1}</span><span class="category-icon">${card.icon}</span><div><small>${card.label}</small><h3>${card.title}</h3></div>${headerCount}</header>
      ${media ? `<div class="scrap-photo-stack">${media}</div>` : ''}
      <div class="scrap-note">${renderFacts(card.facts)}</div>
    </article>`;
}

const stopPositions = ['left', 'right', 'right', 'left', 'center', 'left', 'right', 'center'];

function createJourneyLayout(cards) {
  let top = 42;
  const layouts = cards.map((card, index) => {
    const hasImages = (card.images || []).length > 0;
    const height = hasImages ? (card.size === 'feature' ? 390 : 330) : 190;
    const layout = {
      top,
      height,
      position: stopPositions[index % stopPositions.length]
    };
    top += height + (index % 3 === 1 ? 66 : 48);
    return layout;
  });
  return { layouts, height: Math.max(top - 18, 330) };
}

function buildJourneyPath(layouts) {
  const xByPosition = { left: 49, right: 51, center: 50 };
  const points = layouts.map((layout, index) => ({
    x: xByPosition[layout.position] + [-1.5, 1.5, 3, -2, 0][index % 5],
    y: layout.top + 10
  }));
  if (!points.length) return { d: '', points: [] };
  let d = `M ${points[0].x} ${points[0].y}`;
  points.slice(1).forEach((point, index) => {
    const previous = points[index];
    const middleY = (previous.y + point.y) / 2;
    d += ` C ${previous.x} ${middleY}, ${point.x} ${middleY}, ${point.x} ${point.y}`;
  });
  return { d, points };
}

function renderJourneyBoard(day, dayNumber) {
  const cards = day.cards.filter(card => !card.sections);
  const notices = day.cards.filter(card => card.sections);
  const { layouts, height } = createJourneyLayout(cards);
  const route = buildJourneyPath(layouts);
  const routeDots = route.points.map(point => `<circle cx="${point.x}" cy="${point.y}" r="1.15"/>`).join('');
  return `
    <div class="journey-canvas day-${dayNumber}-journey" style="height:${height}px">
      <svg class="hand-route" viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="routeRough${dayNumber}"><feTurbulence type="fractalNoise" baseFrequency=".015 .035" numOctaves="2" seed="${dayNumber + 4}" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8"/></filter>
          <marker id="journeyArrow${dayNumber}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z"/></marker>
        </defs>
        <path class="hand-route-shadow" d="${route.d}"/>
        <path class="hand-route-line" d="${route.d}" filter="url(#routeRough${dayNumber})" marker-end="url(#journeyArrow${dayNumber})"/>
        <g class="hand-route-dots">${routeDots}</g>
      </svg>
      ${cards.map((card, index) => renderCard(card, index, layouts[index])).join('')}
    </div>
    ${notices.map(renderNoticeCard).join('')}`;
}

function setupCarousels() {
  document.querySelectorAll('.dynamic-carousel[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = [...carousel.querySelectorAll('.dynamic-slide')];
    const dots = [...carousel.querySelectorAll('.carousel-dots button')];
    const previous = carousel.querySelector('.carousel-btn.prev');
    const next = carousel.querySelector('.carousel-btn.next');
    const currentLabel = carousel.closest('.journey-stop').querySelector('.slide-count b');
    let current = 0;

    function render(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, slideIndex) => slide.classList.toggle('is-current', slideIndex === current));
      dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === current));
      if (currentLabel) currentLabel.textContent = String(current + 1);
    }

    previous.addEventListener('click', () => render(current - 1));
    next.addEventListener('click', () => render(current + 1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => render(index)));
    render(0);
  });
}

function renderDay(dayNumber) {
  const day = window.guideDays[dayNumber];
  const header = dialog.querySelector('.detail-left header');
  header.querySelector('strong').textContent = `DAY ${dayNumber}`;
  header.querySelector('small').textContent = day.route;

  renderDetailMap(dayNumber, day);
  dialog.querySelector('.day-timeline').innerHTML = renderTimeline(day.timeline);

  dialog.querySelector('.revised-detail-heading p').textContent = day.kicker;
  dialog.querySelector('#detail-title').textContent = day.title;
  dialog.querySelector('.revised-detail-heading aside b').textContent = day.asideTitle;
  dialog.querySelector('.revised-detail-heading aside span').textContent = day.asideText;

  const board = dialog.querySelector('.content-board');
  board.className = `content-board journey-board day-${dayNumber}-board`;
  board.innerHTML = renderJourneyBoard(day, dayNumber);
  setupCarousels();
  dialog.querySelector('.revised-detail-right').scrollTop = 0;
}

function openDay(dayNumber) {
  renderDay(dayNumber);
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  const detailRight = dialog.querySelector('.revised-detail-right');
  detailRight.scrollTop = 0;
  requestAnimationFrame(() => {
    detailRight.scrollTop = 0;
    animateDetailMap();
  });
}

document.querySelectorAll('[data-day]').forEach(item => {
  item.addEventListener('click', () => openDay(item.dataset.day));
});

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
});

document.querySelectorAll('.route').forEach(path => path.classList.add('animate'));
