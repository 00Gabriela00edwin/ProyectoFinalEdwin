// Firebase se descarga aparte y recién cuando hace falta (catálogo, ficha, compra): así la
// portada no espera sus ~85 KB. Se carga una sola vez y todos comparten la misma conexión.
let firestore = null;

export function loadFirestore() {
  if (!firestore) {
    firestore = Promise.all([import("./config"), import("firebase/firestore")])
      .then(([{ db }, api]) => ({ db, ...api }))
      .catch((err) => {
        firestore = null; // si falló la descarga, el próximo intento vuelve a probar
        throw err;
      });
  }
  return firestore;
}
