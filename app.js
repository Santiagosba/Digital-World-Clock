


const mapContainer = document.getElementById('map-container');
let isDragging = false;
let startX, startY, scrollLeft, scrollTop;

//Funciones Para Controlar el mapa con el Control
mapContainer.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX - mapContainer.offsetLeft;
    startY = e.pageY - mapContainer.offsetTop;
    scrollLeft = mapContainer.scrollLeft;
    scrollTop = mapContainer.scrollTop;
    mapContainer.classList.add('grabbing');
});

mapContainer.addEventListener('mouseup', () => {
    isDragging = false;
    mapContainer.classList.remove('grabbing');
});

mapContainer.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - mapContainer.offsetLeft;
    const y = e.pageY - mapContainer.offsetTop;
    const walkX = (x - startX) * 3;
    const walkY = (y - startY) * 3;
    mapContainer.scrollLeft = scrollLeft - walkX;
    mapContainer.scrollTop = scrollTop - walkY;
});

function handleMouseOver(country) {
    // Muestra información sobre el país cuando el ratón está sobre él
    const currentTime = getCurrentTime(country.timezone);
    const formattedDateTime = moment(currentTime).format('YYYY-MM-DD HH:mm:ss');

    clockElement.textContent = `Country: ${country.name}, Date & Time: ${formattedDateTime}`;
}

function handleMouseOut() {
    // Borra la información cuando el ratón sale del país
    clockElement.textContent = '';
}




    // Selecciona elementos del reloj
    let hours = document.getElementById('hour');
    let minute = document.getElementById('minutes');
    let seconds = document.getElementById('seconds');
    let ampm = document.getElementById('ampm');

    let hr = document.querySelector("#hr");
    let mn = document.querySelector("#mn");
    let sc = document.querySelector("#sc");

// Función para actualizar el reloj según la zona horaria
function updateClockByTimeZone(timeZone) {
    // Obtiene la hora actual en la zona horaria especificada
    const now = new Date();
    const options = { timeZone: timeZone, hour12: false };
    const formattedTime = now.toLocaleTimeString('en-US', options);
    let [h, m, s] = formattedTime.split(':');  // Cambio a 'let' en lugar de 'const'

    // Convierte a formato de 12 horas
    var am = h >= 12 ? 'PM' : 'AM';
    if (h > 12) {
        h = h - 12;
    }

    // Añade cero antes de los números de un solo dígito
    h = (h < 10) ? "0" + h : h;
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;

    // Actualiza los elementos del reloj con la nueva hora
    hours.innerHTML = h;
    minute.innerHTML = m;
    seconds.innerHTML = s;
    ampm.innerHTML = am;

    // Actualiza la rotación de las manecillas del reloj
    hr.style.transform = `rotateZ(${h * 30}deg)`;
    mn.style.transform = `rotateZ(${m * 6}deg)`;
    sc.style.transform = `rotateZ(${s * 6}deg)`;
}


    // Función que se ejecuta cada segundo
    setInterval(() => {
        // Llamada inicial para actualizar el reloj con la zona horaria local
        updateClockByTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    }, 1000);

    
    // Obtén todos los rectángulos de los países (puedes ajustar según la estructura real de tu SVG)
    const countryRectangles = document.querySelectorAll('rect[data-country]');
    countryRectangles.forEach(rect => {
        rect.addEventListener('click', () => {
            const countryName = rect.getAttribute('data-country');
            const country = countriesData.find(c => c.name.common === countryName);
    
            console.log(`Clic en el país: ${countryName}`);
            console.log('Datos del país:', country);
    
            if (country && country.timezones && country.timezones.length > 0) {
                const timeZone = country.timezones[0];
                console.log(`Zona horaria del país ${countryName}: ${timeZone}`);
                updateClockByTimeZone(timeZone);
            } else {
                console.error(`No se encontró información de zona horaria para ${countryName}`);
            }
        });
    });
    

   // Añade mensajes de registro para debug
rect.addEventListener('click', () => {
    console.log(`Clic en el país: ${countryName}`);
    
    // ... (otros mensajes de registro según sea necesario)
    
    if (country && country.timezones && country.timezones.length > 0) {
        const timeZone = country.timezones[0];
        console.log(`Zona horaria del país ${countryName}: ${timeZone}`);
        updateClockByTimeZone(timeZone);
    } else {
        console.error(`No se encontró información de zona horaria para ${countryName}`);
    }
});

