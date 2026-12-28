/** Datos del local y fotos de modelos. */
export const STORE = {
  address: "Lavalle 338",
  city: "San Martín, Mendoza",
  days: "Lunes a sábado",
  hours: ["9–13", "17–21"],
};

const query = encodeURIComponent(`${STORE.address}, ${STORE.city}, Argentina`);
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${query}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${query}&output=embed`;

export const MODELS = [1, 2, 3].map((n) => `/images/Indumentaria/modelos/modelo-${n}.png`);
