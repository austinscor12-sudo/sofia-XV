import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  limit,
  onSnapshot,
  doc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  initializeAppCheck,
  ReCaptchaV3Provider
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js";

const firebaseConfig = {
  apiKey: "AIzaSyDbNoWulr7rYDbxN7RfbHOT5heE8mf_t00",
  authDomain: "web-invitaciones-pers.firebaseapp.com",
  databaseURL: "https://web-invitaciones-pers-default-rtdb.firebaseio.com",
  projectId: "web-invitaciones-pers",
  storageBucket: "web-invitaciones-pers.firebasestorage.app",
  messagingSenderId: "476368909231",
  appId: "1:476368909231:web:301ece4da791aad9d5755a"
};

const RECAPTCHA_SITE_KEY = "";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

if (RECAPTCHA_SITE_KEY) {
  initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider(RECAPTCHA_SITE_KEY),
    isTokenAutoRefreshEnabled: true
  });
}

// =========================================================
// ANTI-SPAM (RATE LIMIT EN CLIENTE) + SANITIZACIÓN
// =========================================================
function verificarRateLimit(storageKey, cooldownMs, maxEnvios) {
  try {
    const raw = localStorage.getItem(storageKey);
    const data = raw ? JSON.parse(raw) : { count: 0, lastAt: 0 };
    const ahora = Date.now();

    if (ahora - data.lastAt < cooldownMs) {
      const segundos = Math.ceil((cooldownMs - (ahora - data.lastAt)) / 1000);
      throw new Error(`Esperá ${segundos} segundos antes de volver a enviar.`);
    }
    if (data.count >= maxEnvios) {
      throw new Error("Alcanzaste el límite de envíos desde este dispositivo.");
    }
  } catch (err) {
    if (err.message.includes("Esperá") || err.message.includes("límite")) {
      throw err;
    }
  }
}

function registrarIntentoExitoso(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    const data = raw ? JSON.parse(raw) : { count: 0, lastAt: 0 };
    localStorage.setItem(
      storageKey,
      JSON.stringify({ count: data.count + 1, lastAt: Date.now() })
    );
  } catch {
    // Ignorar si localStorage está bloqueado
  }
}

function limpiarTexto(valor, maxLen) {
  return String(valor || "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

// =========================================================
// 1. CONFIRMACIÓN DE ASISTENCIA DETALLADA (RSVP)
// =========================================================
export async function registrarConfirmacion(eventoId, payload) {
  verificarRateLimit("umbral_rsvp_limit", 45 * 1000, 5);

  const cleanEventId = limpiarTexto(eventoId, 40);
  const nombre = limpiarTexto(payload.nombre, 80);
  const telefono = limpiarTexto(payload.telefono || "", 30);
  const estado = payload.estado === "no_asiste" ? "no_asiste" : "confirmado";
  const cantidad = Math.min(10, Math.max(1, parseInt(payload.cantidad, 10) || 1));
  const acompanantes = cantidad > 1 ? limpiarTexto(payload.acompanantes || "", 250) : "";
  const menuEspecial = limpiarTexto(payload.menuEspecial || "Ninguna", 100) || "Ninguna";
  const cancionSugerida = limpiarTexto(payload.cancionSugerida || "", 120);
  const mensajeSofia = limpiarTexto(payload.mensajeSofia || "", 300);

  if (nombre.length < 2) {
    throw new Error("Ingresá un nombre y apellido válido.");
  }

  await addDoc(collection(db, "eventos", cleanEventId, "invitados"), {
    nombre,
    telefono,
    estado,
    cantidad,
    acompanantes,
    menuEspecial,
    cancionSugerida,
    mensajeSofia,
    creadoEn: serverTimestamp()
  });

  registrarIntentoExitoso("umbral_rsvp_limit");
}

// =========================================================
// 2. TRIVIA INTERACTIVA (PUNTAJES Y RANKING EN VIVO)
// =========================================================
export async function registrarPuntajeTrivia(eventoId, payload) {
  verificarRateLimit("umbral_trivia_limit", 20 * 1000, 6);

  const cleanEventId = limpiarTexto(eventoId, 40);
  const nombre = limpiarTexto(payload.nombre, 50);
  const puntaje = Math.min(5000, Math.max(0, parseInt(payload.puntaje, 10) || 0));
  const correctas = Math.min(20, Math.max(0, parseInt(payload.correctas, 10) || 0));
  const total = Math.min(20, Math.max(1, parseInt(payload.total, 10) || 1));

  if (nombre.length < 2) {
    throw new Error("Escribí tu nombre o apodo para entrar al ranking.");
  }

  await addDoc(collection(db, "eventos", cleanEventId, "trivia"), {
    nombre,
    puntaje,
    correctas,
    total,
    creadoEn: serverTimestamp()
  });

  registrarIntentoExitoso("umbral_trivia_limit");
}

export function escucharRankingTrivia(eventoId, onData, onError) {
  const q = query(
    collection(db, "eventos", eventoId, "trivia"),
    orderBy("puntaje", "desc"),
    limit(15)
  );
  return onSnapshot(q, onData, onError);
}

export function eliminarPuntajeTrivia(eventoId, puntajeId) {
  return deleteDoc(doc(db, "eventos", eventoId, "trivia", puntajeId));
}

// =========================================================
// 3. ADMINISTRACIÓN (FIREBASE AUTH + INVITADOS)
// =========================================================
export function iniciarSesionAdmin(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function cerrarSesionAdmin() {
  return signOut(auth);
}

export function observarSesionAdmin(callback) {
  return onAuthStateChanged(auth, callback);
}

export function escucharInvitados(eventoId, onData, onError) {
  const q = query(
    collection(db, "eventos", eventoId, "invitados"),
    orderBy("creadoEn", "desc")
  );
  return onSnapshot(q, onData, onError);
}

export function eliminarInvitado(eventoId, invitadoId) {
  return deleteDoc(doc(db, "eventos", eventoId, "invitados", invitadoId));
}