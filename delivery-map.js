(() => {
const deliveryData = {
  "start":[34.738, 45.447],
  "bounds":[32.25, 44.22, 36.69, 46.22],
  "cities":[
    {"name":"Армянск","point":[33.692,46.107],"distance":126,"line":[[34.738,45.447],[34.70889,45.47986],[34.64846,45.54165],[34.57156,45.5841],[34.56057,45.60723],[34.43423,45.66504],[34.44521,45.69199],[34.36282,45.73432],[34.27493,45.76509],[34.1321,45.78431],[34.0552,45.81889],[33.9783,45.87263],[33.87942,45.91099],[33.80251,45.94549],[33.75308,46.00677],[33.72012,46.06416],[33.692,46.107]]},
    {"name":"Красноперекопск","point":[33.798,45.957],"distance":108,"line":[[34.738,45.447],[34.70889,45.47986],[34.64846,45.54165],[34.57156,45.5841],[34.56057,45.60723],[34.43423,45.66119],[34.44521,45.69199],[34.39028,45.71509],[34.30239,45.75355],[34.24197,45.76893],[34.1376,45.78046],[34.07717,45.80736],[34.02224,45.84193],[33.95083,45.89181],[33.86843,45.91866],[33.82449,45.93783],[33.798,45.957]]},
    {"name":"Джанкой","point":[34.393,45.709],"distance":49,"line":[[34.738,45.447],[34.70889,45.47986],[34.64846,45.54165],[34.57156,45.5841],[34.56057,45.60723],[34.43423,45.66119],[34.44521,45.69199],[34.393,45.709]]},
    {"name":"Евпатория","point":[33.367,45.19],"distance":141,"line":[[34.738,45.447],[34.63748,45.44893],[34.58254,45.4644],[34.47268,45.46053],[34.33535,45.47986],[34.26943,45.5069],[34.21999,45.48758],[34.12661,45.47213],[33.8904,45.47213],[33.87393,45.51462],[33.76406,45.5069],[33.59927,45.49145],[33.51687,45.39478],[33.45095,45.29406],[33.39602,45.23587],[33.367,45.19]]},
    {"name":"Саки","point":[33.599,45.135],"distance":143,"line":[[34.738,45.447],[34.73635,45.40639],[34.70339,45.36768],[34.64846,45.30957],[34.64297,45.23975],[34.61001,45.17763],[34.59902,45.11932],[34.59902,45.07263],[34.5331,45.06484],[34.32436,45.06484],[34.20901,45.01032],[34.06619,45.03759],[34.01675,45.04538],[33.98379,45.01421],[33.96182,44.98303],[33.92336,45.04927],[33.81899,45.07263],[33.70913,45.10376],[33.64321,45.12321],[33.599,45.135]]},
    {"name":"Симферополь","point":[34.102,44.953],"distance":92,"line":[[34.738,45.447],[34.73635,45.40639],[34.70339,45.36768],[34.64846,45.30957],[34.64297,45.23975],[34.61001,45.17763],[34.59902,45.11932],[34.59902,45.07263],[34.5331,45.06484],[34.32436,45.06484],[34.20901,45.01032],[34.15408,44.98303],[34.102,44.953]]},
    {"name":"Ялта","point":[34.165,44.495],"distance":160,"line":[[34.738,45.447],[34.73635,45.40639],[34.70339,45.36768],[34.64846,45.30957],[34.64297,45.23975],[34.61001,45.17763],[34.59902,45.11932],[34.59902,45.07263],[34.5331,45.06484],[34.32436,45.06484],[34.21999,45.01421],[34.22549,44.96354],[34.26394,44.90891],[34.25845,44.87377],[34.31887,44.83861],[34.33535,44.81515],[34.34084,44.75256],[34.35732,44.72124],[34.40127,44.69381],[34.41226,44.67422],[34.3793,44.63501],[34.35732,44.60755],[34.32986,44.56044],[34.2969,44.5408],[34.2145,44.50936],[34.165,44.495]]},
    {"name":"Алушта","point":[34.41,44.676],"distance":128,"line":[[34.738,45.447],[34.73635,45.40639],[34.70339,45.36768],[34.64846,45.30957],[34.64297,45.23975],[34.61001,45.17763],[34.59902,45.11932],[34.59902,45.07263],[34.5331,45.06484],[34.32436,45.06484],[34.21999,45.01421],[34.22549,44.96354],[34.26394,44.90891],[34.25845,44.87377],[34.31887,44.83861],[34.33535,44.81515],[34.34084,44.75256],[34.35732,44.72124],[34.41,44.676]]},
    {"name":"Белогорск","point":[34.6,45.057],"distance":49,"line":[[34.738,45.447],[34.73635,45.40639],[34.70339,45.36768],[34.64846,45.30957],[34.64297,45.23975],[34.61001,45.17763],[34.59902,45.11932],[34.6,45.057]]},
    {"name":"Судак","point":[34.974,44.85],"distance":93,"line":[[34.738,45.447],[34.74185,45.40639],[34.85171,45.37155],[34.92312,45.33669],[34.95059,45.25916],[34.97256,45.2514],[34.97805,45.1854],[34.98904,45.13876],[34.95059,45.09209],[34.92312,45.05316],[34.95059,45.01421],[34.95059,44.98693],[34.98354,44.96744],[34.96157,44.93233],[35.00002,44.91282],[34.98354,44.88158],[34.974,44.85]]},
    {"name":"Феодосия","point":[35.381,45.033],"distance":86,"line":[[34.738,45.447],[34.74185,45.40639],[34.85171,45.37155],[34.92312,45.33669],[34.95059,45.25916],[34.97805,45.24752],[35.15383,45.23587],[35.23623,45.20093],[35.31863,45.17763],[35.36807,45.16985],[35.37905,45.1271],[35.38455,45.0843],[35.37905,45.05316],[35.381,45.033]]},
    {"name":"Керчь","point":[36.467,45.356],"distance":167,"line":[[34.738,45.447],[34.74185,45.40639],[34.85171,45.37155],[34.92312,45.33669],[34.95059,45.25916],[34.97805,45.24752],[35.15383,45.23587],[35.23623,45.20093],[35.31863,45.17763],[35.36807,45.16985],[35.37905,45.13876],[35.56582,45.16208],[35.64272,45.20482],[35.78555,45.26303],[35.95034,45.26303],[36.15908,45.27855],[36.24697,45.30181],[36.32388,45.30957],[36.38979,45.33282],[36.43923,45.34444],[36.467,45.356]]},
    {"name":"Бахчисарай","point":[33.86,44.752],"distance":137,"line":[[34.738,45.447],[34.73635,45.40639],[34.70339,45.36768],[34.64846,45.30957],[34.64297,45.23975],[34.61001,45.17763],[34.59902,45.11932],[34.59902,45.07263],[34.5331,45.06484],[34.32436,45.06484],[34.20901,45.01032],[34.10464,45.0298],[34.03323,45.04538],[34.00027,45.01811],[33.98379,44.97524],[34.01125,44.90891],[34.02224,44.86205],[33.98379,44.83861],[33.91238,44.80733],[33.86843,44.77213],[33.86,44.752]]}
  ]
};

deliveryData.cities.push({
  name: "Севастополь",
  point: [33.52533,44.61665],
  distance: 185,
  line: [
    [34.738,45.447],[34.71056,45.42388],[34.66667,45.38148],[34.6502,45.28885],
    [34.61728,45.22701],[34.60631,45.13413],[34.59533,45.09538],[34.45267,45.076],
    [34.32646,45.06436],[34.26061,45.04109],[34.17831,45.01393],[34.06856,45.04109],
    [34.01369,45.04497],[33.98625,44.9984],[34.00272,44.93236],[34.02466,44.87402],
    [33.97528,44.84289],[33.89846,44.81174],[33.84359,44.76887],[33.77774,44.71818],
    [33.70641,44.66353],[33.61861,44.59711],[33.59666,44.58538],[33.56923,44.58929],
    [33.54179,44.60101],[33.52533,44.61665]
  ]
});

const {start, bounds, cities} = deliveryData;
const [west, south, east, north] = bounds;
const byId = id => document.getElementById(id);
const destinations = [{name:'Нижнегорский', point:start}, ...cities];
const labelOffsets = {
  'Красноперекопск':[35,25], 'Саки':[33,29], 'Симферополь':[-33,12],
  'Бахчисарай':[-32,24], 'Белогорск':[34,25], 'Ялта':[-33,24], 'Алушта':[-33,5],
  'Судак':[32,25], 'Керчь':[-35,3], 'Севастополь':[-32,4]
};
const stage = byId('stage');
const atlas = stage.closest('.atlas');
const canvas = byId('route-canvas');
const context = canvas.getContext('2d');
const title = byId('map-title');
const overview = byId('overview');
const cityToggle = byId('city-toggle');
const cityPicker = cityToggle.closest('.city-picker');
const cityLabel = cityToggle.querySelector('span');

function closeCityPicker(restoreFocus = false) {
  if (cityToggle.getAttribute('aria-expanded') !== 'true') return;
  cityToggle.setAttribute('aria-expanded','false');
  if (restoreFocus) cityToggle.focus({preventScroll:true});
}

cityToggle.addEventListener('click', () => {
  const opening = cityToggle.getAttribute('aria-expanded') === 'false';
  cityToggle.setAttribute('aria-expanded',String(opening));
  if (opening) {
    const active = cityPicker.querySelector('.city[aria-pressed="true"]');
    if (active) byId('city-grid').scrollTop = active.offsetTop;
  }
});
document.addEventListener('click', event => {
  if (!cityPicker.contains(event.target)) closeCityPicker();
});
cityPicker.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeCityPicker(true);
});
let current = 0;

function mapPoint([lon,lat]) {
  return [(lon - west) / (east - west),(north - lat) / (north - south)];
}


const markers = destinations.map(({name,point},index) => {
  const marker = document.createElement('button');
  marker.type = 'button';
  marker.className = index ? 'point' : 'point warehouse';
  const [x,y] = mapPoint(point);
  marker.style.left = x * 100 + '%';
  marker.style.top = y * 100 + '%';
  marker.setAttribute('aria-label', index ? name : 'Склад в Нижнегорском');
  if (index) marker.setAttribute('aria-pressed','false');
  const [dx,dy] = labelOffsets[name] || [35,4];
  marker.classList.toggle('label-left', dx < 0);
  marker.style.setProperty('--label-x', Math.abs(dx) + 'px');
  marker.style.setProperty('--label-y', dy + 'px');
  const pin = document.createElement('span');
  pin.className = 'pin';
  const label = document.createElement('span');
  label.className = 'city-label';
  label.textContent = name;
  if (!index) {
    const badge = document.createElement('small');
    badge.textContent = 'Склад';
    label.prepend(badge);
  }
  marker.append(pin,label);
  marker.addEventListener('click', event => {
    if (event.detail === 0 || (!index && label.contains(event.target))) {
      event.stopPropagation();
      show(index, true);
    }
  });
  byId('points').append(marker);
  return marker;
});

const buttons = cities
  .map(({name},index) => ({name,index:index + 1}))
  .sort((a,b) => a.name.localeCompare(b.name,'ru'))
  .map(({name,index}) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'city';
    button.textContent = name;
    button.setAttribute('aria-pressed','false');
    button.addEventListener('click', () => {
      show(index, false);
      closeCityPicker(true);
    });
    byId('city-grid').append(button);
    return {element:button,index};
  });

stage.addEventListener('click', event => {
  if (event.detail === 0) return;
  let closest = -1;
  let minimum = Infinity;
  markers.forEach((marker,index) => {
    const box = marker.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + box.height / 2);
    const distance = Math.hypot(dx,dy);
    if (Math.abs(dx) <= 22 && Math.abs(dy) <= 22 && distance < minimum) {
      closest = index;
      minimum = distance;
    }
  });
  if (closest !== -1) show(closest, true);
});

overview.addEventListener('click', () => show(0, true));

function simplifyForDisplay(points, first, last, result) {
  const [ax,ay] = points[first];
  const [bx,by] = points[last];
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSquared = dx * dx + dy * dy;
  let split = first;
  let greatest = 0.32 ** 2;
  for (let i = first + 1; i < last; i++) {
    const x = points[i][0] - ax;
    const y = points[i][1] - ay;
    const t = lengthSquared ? Math.max(0, Math.min(1, (x * dx + y * dy) / lengthSquared)) : 0;
    const deviation = (x - t * dx) ** 2 + (y - t * dy) ** 2;
    if (deviation > greatest) {
      greatest = deviation;
      split = i;
    }
  }
  if (split !== first) {
    simplifyForDisplay(points,first,split,result);
    simplifyForDisplay(points,split,last,result);
  } else {
    result.push(points[last]);
  }
}

function routePath({line,point},width,height) {
  const projected = [start,...line.slice(1,-1),point].map(coordinate => {
    const [x,y] = mapPoint(coordinate);
    return [x * width,y * height];
  });
  const points = [projected[0]];
  simplifyForDisplay(projected,0,projected.length - 1,points);
  const path = new Path2D();
  path.moveTo(...points[0]);
  for (let i = 1; i < points.length - 1; i++) {
    const [x,y] = points[i];
    const [ax,ay] = points[i - 1];
    const [bx,by] = points[i + 1];
    const incoming = Math.hypot(ax - x,ay - y);
    const outgoing = Math.hypot(bx - x,by - y);
    // Limit rounding in screen pixels and keep tight turns on the actual road.
    const reversal = (ax - x) * (bx - x) + (ay - y) * (by - y);
    if (!incoming || !outgoing || reversal > .82 * incoming * outgoing) {
      path.lineTo(x,y);
      continue;
    }
    const cut = Math.min(4.5,.34 * incoming,.34 * outgoing);
    path.lineTo(x + (ax - x) * cut / incoming,y + (ay - y) * cut / incoming);
    path.quadraticCurveTo(x,y,x + (bx - x) * cut / outgoing,y + (by - y) * cut / outgoing);
  }
  path.lineTo(...points[points.length - 1]);
  return path;
}

function drawRoute() {
  const {width,height} = stage.getBoundingClientRect();
  const scale = Math.min(window.devicePixelRatio || 1,3);
  const pixelWidth = Math.round(width * scale);
  const pixelHeight = Math.round(height * scale);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  if (!width || !height) return;
  context.setTransform(pixelWidth / width,0,0,pixelHeight / height,0,0);
  context.clearRect(0,0,width,height);
  const destination = destinations[current];
  if (!destination.line?.length) return;
  const path = routePath(destination,width,height);
  const lineWidth = width < 450 ? 2.8 : 3.2;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.strokeStyle = '#fff9ef';
  context.lineWidth = lineWidth + 2.4;
  context.stroke(path);
  context.strokeStyle = '#a04420';
  context.lineWidth = lineWidth;
  context.stroke(path);
}

function show(index, moveFocus) {
  if (current !== index) {
    current = index;
    const destination = destinations[index];
    const isOverview = index === 0;
    cityLabel.textContent = isOverview ? 'Выберите город' : destination.name;
    byId('route-meta').hidden = isOverview;
    atlas.toggleAttribute('data-route',!isOverview);
    title.textContent = isOverview ? 'Склад · Нижнегорский' : 'Нижнегорский → ' + destination.name;
    byId('distance').textContent = isOverview ? '' : destination.distance + ' км';
    const note = byId('map-note');
    note.textContent = isOverview ? (note.dataset.overviewNote || 'Выберите город, чтобы увидеть маршрут.') : (note.dataset.routeNote || 'Километраж по Яндекс Картам от центра Нижнегорского.');
    buttons.forEach(({element,index:i}) => element.setAttribute('aria-pressed',String(i === index)));
    markers.slice(1).forEach((marker,i) => marker.setAttribute('aria-pressed',String(i + 1 === index)));
    drawRoute();
  }
  if (moveFocus) title.focus({preventScroll:true});
}

new ResizeObserver(drawRoute).observe(stage);

(() => {
  const form = document.querySelector('.estimate-form');
  const weights = document.getElementById('estimate-weight');
  const error = document.getElementById('estimate-error');
  const roundTrip = byId('estimate-round-trip');
  const price = byId('estimate-price');
  const perTon = byId('estimate-per-ton');
  const currency = new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:0});
  const ratePerKm = 130;

  function clear() {
    roundTrip.textContent = current ? destinations[current].distance * 2 + ' км' : '—';
    price.textContent = '—';
    perTon.textContent = '—';
    error.hidden = true;
  }
  form.addEventListener('input',clear);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!current) {
      error.hidden = false;
      return;
    }
    const weight = weights.valueAsNumber;
    if (!Number.isFinite(weight) || weight < 3) return;
    error.hidden = true;
    const deliveryPrice = destinations[current].distance * 2 * ratePerKm;
    price.textContent = currency.format(deliveryPrice);
    perTon.textContent = currency.format(deliveryPrice / weight);
  });
  const mapTitle = document.getElementById('map-title');
  new MutationObserver(clear).observe(mapTitle,{childList:true});
})();
})();
