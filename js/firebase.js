import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Reemplazá con la configuración web de tu consola de Firebase
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

let db = null;

try {
  if (firebaseConfig.apiKey !== "TU_API_KEY") {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  }
} catch (error) {
  console.warn("Firebase aún no configurado:", error);
}

export async function registrarConfirmacion(eventoId, datosInvitado) {
  if (!db) {
    // Modo prueba local si todavía no pegaste las claves de Firebase
    console.info("Simulación local RSVP:", { eventoId, ...datosInvitado });
    return { ok: true, local: true };
  }

  const ref = collection(db, "eventos", eventoId, "invitados");
  await addDoc(ref, {
    ...datosInvitado,
    creadoEn: serverTimestamp()
  });

  return { ok: true, local: false };
}