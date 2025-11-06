// Inicialización del mapa base
let map = L.map('map', {
  center: [20, 0],
  zoom: 2,
  minZoom: 2,
  maxBounds: [
    [-85, -180],
    [85, 180]
  ],
  maxBoundsViscosity: 1.0
});
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);
let marker = null;

// Usuario de GeoNames
const GEO_NAMES_USER = "ismaelalamilla62";

// Elementos del DOM
const inputCiudad = document.getElementById("cityInput");
const status = document.getElementById("status");
const info = document.getElementById("info");

// Función principal
async function buscarCiudad() {
  const ciudad = inputCiudad.value.trim();
  limpiarMensajes();

  if (!ciudad) {
    mostrarError("Por favor, escribe una ciudad.");
    return;
  }

  const url = `https://secure.geonames.org/searchJSON?q=${encodeURIComponent(ciudad)}&maxRows=1&username=${GEO_NAMES_USER}`;

  try {
    mostrarCargando("⏳ Buscando ciudad...");

    const res = await fetch(url);

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("No autorizado. ¿Tu usuario GeoNames está activado?");
      }
      throw new Error(`Error de red (${res.status}): ${res.statusText}`);
    }

    const data = await res.json();
    console.log("Respuesta GeoNames:", data);

    if (!data || !Array.isArray(data.geonames) || data.geonames.length === 0) {
      mostrarError("Ciudad no encontrada o sin resultados.");
      return;
    }

    const lugar = data.geonames[0];
    const lat = parseFloat(lugar.lat);
    const lng = parseFloat(lugar.lng);

    if (isNaN(lat) || isNaN(lng)) {
      mostrarError("Coordenadas inválidas recibidas.");
      return;
    }

    // Mostrar datos en pantalla
    mostrarCiudadInfo(lugar, lat, lng);
    centrarMapa(lat, lng, lugar);

    mostrarExito("Ciudad encontrada correctamente.");

  } catch (error) {
    mostrarError(`${error.message}`);
    console.error("Error:", error);
  }
}

// Limpia mensajes e información anteriores
function limpiarMensajes() {
  status.textContent = "";
  status.className = "status";
  info.innerHTML = "";
}

// Muestra mensaje de carga
function mostrarCargando(texto) {
  status.textContent = texto;
  status.className = "status info";
}

// Muestra errores
function mostrarError(texto) {
  status.textContent = texto;
  status.className = "status error";
}

// Muestra éxito
function mostrarExito(texto) {
  status.textContent = texto;
  status.className = "status success";
}

// Muestra la info de la ciudad
function mostrarCiudadInfo(lugar, lat, lng) {
  info.innerHTML = `
    <h2>${lugar.name}, ${lugar.countryName}</h2>
    <p>📍 Coordenadas: ${lat.toFixed(4)}, ${lng.toFixed(4)}</p>
    <p>👥 Población: ${lugar.population?.toLocaleString() || "No disponible"}</p>
    <p>🌎 Continente: ${lugar.continentName || "Desconocido"}</p>
  `;
}

// Mostrar/ocultar la UI
document.getElementById("toggleUI").addEventListener("click", () => {
  const ui = document.getElementById("uiContainer");
  const infoCard = document.getElementById("infoCard");
  ui.classList.toggle("hidden-ui");
  infoCard.classList.toggle("hidden-ui");
});

// Función para centrar el mapa y mover el marcador
function centrarMapa(lat, lng, lugar) {
  map.setView([lat, lng], 10);

  // Si ya hay un marcador, lo eliminamos
  if (marker) {
    marker.remove();
  }

  // Crear nuevo marcador
  marker = L.marker([lat, lng])
    .addTo(map)
    .bindPopup(`<strong>${lugar.name}</strong><br>${lugar.countryName}`)
    .openPopup();
}
