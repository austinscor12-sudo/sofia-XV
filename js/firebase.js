import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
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

// Opcional: Pegá tu clave pública de reCAPTCHA v3 si activás App Check en Firebase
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
// PROTECCIÓN ANTI-SPAM (RATE LIMIT EN CLIENTE) + SANITIZACIÓN
// =========================================================
const RATE_LIMIT_KEY = "umbral_rsvp_limit";
const COOLDOWN_MS = 45 * 1000; // 45 segundos entre envíos
const MAX_ENVIOS_SESION = 4;   // Máximo 4 confirmaciones desde el mismo dispositivo

function verificarRateLimit() {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    const data = raw ? JSON.parse(raw) : { count: 0, lastAt: 0 };
    const ahora = Date.now();

    if (ahora - data.lastAt < COOLDOWN_MS) {
      const segundos = Math.ceil((COOLDOWN_MS - (ahora - data.lastAt)) / 1000);
      throw new Error(`Esperá ${segundos} segundos antes de enviar otra confirmación.`);
    }
    if (data.count >= MAX_ENVIOS_SESION) {
      throw new Error("Alcanzaste el límite de confirmaciones desde este dispositivo.");
    }
  } catch (err) {
    if (err.message.includes("Esperá") || err.message.includes("límite")) {
      throw err;
    }
  }
}

function registrarIntentoExitoso() {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    const data = raw ? JSON.parse(raw) : { count: 0, lastAt: 0 };
    localStorage.setItem(
      RATE_LIMIT_KEY,
      JSON.stringify({ count: data.count + 1, lastAt: Date.now() })
    );
  } catch {
    // Ignorar si el navegador bloquea localStorage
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
// FUNCIÓN PÚBLICA PARA INVITADOS (USADA POR js/app.js)
// =========================================================
export async function registrarConfirmacion(eventoId, payload) {
  verificarRateLimit();

  const cleanEventId = limpiarTexto(eventoId, 40);
  const nombre = limpiarTexto(payload.nombre, 80);
  const estado = payload.estado === "no_asiste" ? "no_asiste" : "confirmado";
  const cantidad = Math.min(10, Math.max(1, parseInt(payload.cantidad, 10) || 1));
  const menuEspecial = limpiarTexto(payload.menuEspecial || "Ninguna", 100) || "Ninguna";

  if (nombre.length < 2) {
    throw new Error("Ingresá un nombre y apellido válido.");
  }

  const invitadosRef = collection(db, "eventos", cleanEventId, "invitados");

  await addDoc(invitadosRef, {
    nombre,
    estado,
    cantidad,
    menuEspecial,
    creadoEn: serverTimestamp()
  });

  registrarIntentoExitoso();
}

// =========================================================
// FUNCIONES PRIVADAS PARA EL PANEL ADMIN (admin.html)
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