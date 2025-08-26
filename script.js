// Cargar el SVG dinámicamente
fetch('./media/World1.svg')
  .then(res => res.text())
  .then(svg => {
    document.getElementById('world-map').innerHTML = svg;

    // Seleccionamos todos los paths con ID (cada país debe tener un id en el SVG)
    const paths = document.querySelectorAll('#world-map svg path[id]');

    paths.forEach(path => {
      path.addEventListener('click', () => {
        const countryId = path.id;
        console.log('País clicado ID:', countryId); // para debug
        showTimeForCountry(countryId);
      });
    });
  });

// Mapeo de países a zonas horarias (usa códigos ISO 2 letras)
const countryTimezones = {
 
  CL: 'Chile',
  EC: 'Ecuador',
  UY: 'Uruguay',
  CO: 'Colombia',
  CU: 'Cuba',
  US: 'America/New_York',        // zona común para USA Este
  CA: 'America/Toronto',
  BR: 'America/Sao_Paulo',
  AR: 'America/Argentina/Buenos_Aires',
  GB: 'Europe/London',
  FR: 'Europe/Paris',
  DE: 'Europe/Berlin',
  RU: 'Europe/Moscow',
  IN: 'Asia/Kolkata',
  CN: 'Asia/Shanghai',
  JP: 'Asia/Tokyo',
  AU: 'Australia/Sydney',
  MX: 'America/Mexico_City',
  ES: 'Europe/Madrid',
  IT: 'Europe/Rome',
  EG: 'Africa/Cairo',
  ZA: 'Africa/Johannesburg',    
  PE: 'Peru',
  PT: 'Portugal' ,
  NL: 'Netherlands',
  VE: 'Venezuela',

};

// Aliases para IDs raros o nombres alternativos a código ISO
const countryAliases = {
  USA: 'UnitedStates',
  United_States: 'US',
  united_states: 'US',
  Brasil: 'BR',
  Mexico: 'MX',
  Deutschland: 'DE',
  España: 'ES',
  Россия: 'RU',
  // Añade más si es necesario
};


function showTimeForCountry(countryId) {
    const normalizedId = countryAliases[countryId] || countryId;
    const timezone = countryTimezones[normalizedId];

    if (!timezone) {
        document.getElementById('country-info').innerText = `⛔ No se pudo determinar la zona horaria de "${countryId}"`;
        return;
    }

    // Cambia la zona horaria global del reloj
    selectedTimeZone = timezone;

    const now = new Date().toLocaleString("es-ES", {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
    });

    document.getElementById('country-info').innerText = `Hora en ${normalizedId}: ${now}`;
}


const mapContainer = document.getElementById('map-container');
const svgMap = document.getElementById('world-map');

let isDragging = false;
let startX, startY;
let translateX = 0, translateY = 0;
let currentX = 0, currentY = 0;
let scale = 1;

mapContainer.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.clientX - translateX;
  startY = e.clientY - translateY;
  mapContainer.classList.add('grabbing');
});

mapContainer.addEventListener('mousemove', (e) => {
  if (!isDragging) return;

  e.preventDefault();
  translateX = e.clientX - startX;
  translateY = e.clientY - startY;
  updateTransform();
});

mapContainer.addEventListener('mouseup', () => {
  isDragging = false;
  mapContainer.classList.remove('grabbing');
});

mapContainer.addEventListener('mouseleave', () => {
  isDragging = false;
  mapContainer.classList.remove('grabbing');
});

// Zoom con la rueda
mapContainer.addEventListener('wheel', (e) => {
  e.preventDefault();

  const zoomSpeed = 0.1;
  const direction = e.deltaY < 0 ? 1 : -1;
  const zoomFactor = 1 + zoomSpeed * direction;

  // Punto del cursor
  const rect = mapContainer.getBoundingClientRect();
  const offsetX = e.clientX - rect.left;
  const offsetY = e.clientY - rect.top;

  // Ajustar zoom y posición
  scale *= zoomFactor;
  scale = Math.min(Math.max(scale, 0.5), 4); // límites

  translateX = offsetX - (offsetX - translateX) * zoomFactor;
  translateY = offsetY - (offsetY - translateY) * zoomFactor;

  updateTransform();
});

function updateTransform() {
  svgMap.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
}
