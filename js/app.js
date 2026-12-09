import { CONFIG_EVENTO } from "./config.js";

const DEFAULT_SVGS = {
  // Antifaz veneciano dorado con plumas carmesí y broche corazón (acorde al video)
  imgMascara: `<svg width="118" height="66" viewBox="0 0 220 120" fill="none">
    <defs>
      <linearGradient id="venGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7D5410"/>
        <stop offset="35%" stop-color="#F7E199"/>
        <stop offset="68%" stop-color="#C69320"/>
        <stop offset="100%" stop-color="#8C6214"/>
      </linearGradient>
      <linearGradient id="venFeather" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#4A0510"/>
        <stop offset="55%" stop-color="#8F1226"/>
        <stop offset="100%" stop-color="#B81D35"/>
      </linearGradient>
      <radialGradient id="venRuby" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stop-color="#FF6B81"/>
        <stop offset="45%" stop-color="#9E1328"/>
        <stop offset="100%" stop-color="#3E030C"/>
      </radialGradient>
    </defs>
    <!-- Plumas carmesí -->
    <path d="M98,42 C72,22 48,14 26,18 C46,24 68,32 90,46 Z" fill="url(#venFeather)"/>
    <path d="M104,40 C86,14 68,4 48,4 C66,12 82,24 98,44 Z" fill="#6E0B1B"/>
    <path d="M110,38 C104,12 96,2 82,0 C92,10 98,24 105,42 Z" fill="url(#venFeather)"/>
    <path d="M116,40 C122,16 126,8 118,2 C116,12 114,26 111,42 Z" fill="#5A0714"/>
    <!-- Cuerpo del antifaz -->
    <path d="M26,64 C36,42 74,38 110,49 C146,38 184,42 194,64 C202,82 186,108 158,106 C136,105 122,90 110,90 C98,90 84,105 62,106 C34,108 18,82 26,64 Z"
          fill="url(#venGold)" stroke="#6B470B" stroke-width="2"/>
    <!-- Filigrana interior -->
    <path d="M36,66 C52,48 80,48 102,56 M184,66 C168,48 140,48 118,56" stroke="#FFF6D1" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
    <path d="M40,86 C56,98 78,96 94,84 M180,86 C164,98 142,96 126,84" stroke="#7A0C1E" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
    <!-- Ojos -->
    <path d="M52,70 C62,60 82,61 90,71 C81,80 62,80 52,70 Z" fill="#FAF7F2" stroke="#7A0C1E" stroke-width="1.8"/>
    <path d="M168,70 C158,60 138,61 130,71 C139,80 158,80 168,70 Z" fill="#FAF7F2" stroke="#7A0C1E" stroke-width="1.8"/>
    <!-- Broche corazón rubí con perlas -->
    <circle cx="110" cy="48" r="9.5" fill="#FFFDF9" stroke="#C69320" stroke-width="1.5"/>
    <path d="M110,54 C104,49 103,44 106.5,42.5 C108.5,41.8 110,43.5 110,43.5 C110,43.5 111.5,41.8 113.5,42.5 C117,44 116,49 110,54 Z" fill="url(#venRuby)"/>
  </svg>`,

  // Ilustración editorial de quinceañera con vestido borgoña de alta costura y tiara
  imgQuinceanera: `<svg viewBox="0 0 220 270" fill="none">
    <defs>
      <linearGradient id="gownSilk" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#A8162E"/>
        <stop offset="45%" stop-color="#7A0C1E"/>
        <stop offset="100%" stop-color="#3E030D"/>
      </linearGradient>
      <linearGradient id="gownHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#D62845" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#4A0510" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="skinTone" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F3D2BE"/>
        <stop offset="100%" stop-color="#DFB39A"/>
      </linearGradient>
      <linearGradient id="tiaraGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#8C6214"/>
        <stop offset="50%" stop-color="#F7E199"/>
        <stop offset="100%" stop-color="#C69320"/>
      </linearGradient>
    </defs>
    <!-- Aura dorada detrás del vestido -->
    <ellipse cx="110" cy="182" rx="84" ry="74" fill="url(#tiaraGold)" opacity="0.14"/>
    <!-- Cabello recogido y ondas suaves -->
    <circle cx="110" cy="24" r="9" fill="#2A1412"/>
    <path d="M97,36 C91,48 90,62 96,72 C100,60 101,48 103,38 Z" fill="#2A1412"/>
    <path d="M123,36 C129,48 130,62 124,72 C120,60 119,48 117,38 Z" fill="#2A1412"/>
    <!-- Cabeza, cuello y hombros -->
    <ellipse cx="110" cy="36" rx="10.5" ry="12.5" fill="url(#skinTone)"/>
    <!-- Tiara dorada -->
    <path d="M100,26 L104,19 L110,23 L116,19 L120,26 Z" fill="url(#tiaraGold)"/>
    <!-- Cuello y brazos gráciles -->
    <path d="M106,47 L114,47 L115,58 L105,58 Z" fill="url(#skinTone)"/>
    <path d="M92,62 C76,78 66,98 58,116 C61,118 64,117 66,115 C74,99 83,83 95,70 Z" fill="url(#skinTone)"/>
    <path d="M128,62 C144,78 154,98 162,116 C159,118 156,117 154,115 C146,99 137,83 125,70 Z" fill="url(#skinTone)"/>
    <!-- Corset borgoña con escote corazón y bordado dorado -->
    <path d="M93,61 C99,57 106,60 110,64 C114,60 121,57 127,61 L122,96 L98,96 Z"
          fill="url(#gownSilk)" stroke="url(#tiaraGold)" stroke-width="1.5"/>
    <path d="M101,66 L110,92 L119,66" stroke="#F7E199" stroke-width="1" opacity="0.8"/>
    <!-- Gran falda de gala con pliegues de seda -->
    <path d="M98,96 C62,126 30,184 22,246 C52,256 80,258 110,258 C140,258 168,256 198,246 C190,184 158,126 122,96 Z"
          fill="url(#gownSilk)" stroke="url(#tiaraGold)" stroke-width="2"/>
    <!-- Pliegues y luces de la falda -->
    <path d="M104,98 C84,142 66,196 58,252" stroke="#45040E" stroke-width="2.2" opacity="0.65"/>
    <path d="M110,98 C110,148 110,202 110,257" stroke="#D93854" stroke-width="1.8" opacity="0.45"/>
    <path d="M116,98 C136,142 154,196 162,252" stroke="#45040E" stroke-width="2.2" opacity="0.65"/>
    <path d="M100,104 C74,146 50,196 40,248 C56,252 72,254 88,255 C94,200 100,148 106,102 Z" fill="url(#gownHighlight)"/>
    <!-- Cinturón dorado con moño y caída -->
    <rect x="97" y="93" width="26" height="5" rx="2.5" fill="url(#tiaraGold)"/>
    <path d="M110,96 L94,89 L97,104 Z M110,96 L126,89 L123,104 Z" fill="#9E1328" stroke="#F7E199" stroke-width="1"/>
    <path d="M106,99 C100,122 94,146 88,166 M114,99 C120,122 126,146 132,166" stroke="#C69320" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Destellos dorados en la falda -->
    <circle cx="78" cy="176" r="1.6" fill="#F7E199"/>
    <circle cx="142" cy="184" r="1.8" fill="#F7E199"/>
    <circle cx="96" cy="218" r="1.5" fill="#F7E199"/>
    <circle cx="128" cy="212" r="1.6" fill="#F7E199"/>
    <circle cx="64" cy="224" r="1.4" fill="#F7E199"/>
  </svg>`,

  // Zapatos de fiesta estilo stiletto en oro metálico y suela carmesí
  imgZapatos: `<svg width="92" height="68" viewBox="0 0 130 92" fill="none">
    <defs>
      <linearGradient id="heelGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#8C6214"/>
        <stop offset="45%" stop-color="#F7E199"/>
        <stop offset="100%" stop-color="#C69320"/>
      </linearGradient>
    </defs>
    <!-- Sombra suave -->
    <ellipse cx="66" cy="80" rx="54" ry="8" fill="rgba(122, 12, 30, 0.16)"/>
    <!-- Zapato trasero -->
    <path d="M22,68 C36,68 48,66 58,52 L74,28 L80,31 L64,62 C55,74 38,76 18,75 C15,74 16,68 22,68 Z"
          fill="#B38219" stroke="#6E4B0C" stroke-width="1.3"/>
    <path d="M75,31 L75,75 L79,75 L79,34 Z" fill="#6E4B0C"/>
    <!-- Zapato delantero principal -->
    <path d="M36,72 C52,72 64,69 75,54 L92,28 L99,31 L82,65 C72,78 52,80 30,79 C26,78 28,72 36,72 Z"
          fill="url(#heelGold)" stroke="#7A0C1E" stroke-width="1.4"/>
    <!-- Suela carmesí de lujo -->
    <path d="M32,79 C52,80 72,78 82,65 L97,35" stroke="#9E1328" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Taco aguja -->
    <path d="M93,31 L93,79 L97,79 L97,34 Z" fill="url(#heelGold)" stroke="#6E4B0C" stroke-width="1"/>
    <!-- Pulsera al tobillo con cristal -->
    <path d="M84,36 L98,36" stroke="#7A0C1E" stroke-width="2"/>
    <circle cx="84" cy="36" r="2.4" fill="#FFFDF9" stroke="#C69320" stroke-width="1"/>
    <!-- Destello -->
    <path d="M46,64 L48,59 L50,64 L55,66 L50,68 L48,73 L46,68 L41,66 Z" fill="#FFFDF9"/>
  </svg>`,

  // Mariposa dorada con filigrana
  butterfly: `<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="bfGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#8C6214"/>
        <stop offset="50%" stop-color="#F7E199"/>
        <stop offset="100%" stop-color="#C69320"/>
      </linearGradient>
    </defs>
    <path d="M24,24 C12,6 3,14 14,25 C5,29 10,41 24,28 C38,41 43,29 34,25 C45,14 36,6 24,24 Z"
          fill="url(#bfGold)" stroke="#7A0C1E" stroke-width="1.1"/>
    <path d="M24,14 L24,34 M21,13 C19,10 17,9 15,10 M27,13 C29,10 31,9 33,10" stroke="#7A0C1E" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  // Ramo de rosas carmesí en capas con hojas doradas (acorde al video)
  floral: `<svg viewBox="0 0 150 150" fill="none">
    <defs>
      <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#8C6214"/>
        <stop offset="50%" stop-color="#F7E199"/>
        <stop offset="100%" stop-color="#C69320"/>
      </linearGradient>
      <radialGradient id="crimsonRose" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#C91D38"/>
        <stop offset="55%" stop-color="#7A0C1E"/>
        <stop offset="100%" stop-color="#3B030C"/>
      </radialGradient>
    </defs>
    <!-- Tallos y hojas doradas -->
    <path d="M12,110 Q42,58 104,20" stroke="#C69320" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M56,56 C62,38 78,34 86,42 C76,52 64,56 56,56 Z" fill="url(#goldLeaf)" stroke="#7A5210" stroke-width="0.9"/>
    <path d="M84,34 C90,18 104,14 112,22 C102,30 92,34 84,34 Z" fill="url(#goldLeaf)" stroke="#7A5210" stroke-width="0.9"/>
    <path d="M26,86 C12,78 10,62 18,54 C26,64 28,76 26,86 Z" fill="url(#goldLeaf)" stroke="#7A5210" stroke-width="0.9"/>
    <!-- Rosa principal con pétalos en espiral -->
    <circle cx="42" cy="44" r="25" fill="url(#crimsonRose)"/>
    <path d="M24,44 C24,30 42,24 54,32 C62,38 60,54 48,60 C34,66 22,56 24,44 Z" stroke="#D93854" stroke-width="1.3" opacity="0.7"/>
    <path d="M31,43 C32,34 44,31 50,37 C55,42 52,51 44,54 C36,56 30,50 31,43 Z" stroke="#F47288" stroke-width="1.2" opacity="0.65"/>
    <path d="M38,43 C39,39 44,38 46,41 C48,44 45,48 41,48 C38,48 37,45 38,43 Z" fill="#4A0510"/>
    <!-- Rosa secundaria superior -->
    <circle cx="76" cy="24" r="16" fill="url(#crimsonRose)"/>
    <path d="M66,24 C67,16 78,14 84,19 C88,24 85,32 77,33 C70,34 65,29 66,24 Z" stroke="#E04862" stroke-width="1.1" opacity="0.7"/>
    <!-- Rosa secundaria lateral -->
    <circle cx="22" cy="76" r="15" fill="url(#crimsonRose)"/>
    <path d="M13,76 C14,68 24,66 30,71 C34,76 31,83 23,84 C17,85 12,80 13,76 Z" stroke="#E04862" stroke-width="1.1" opacity="0.7"/>
  </svg>`
};

document.addEventListener("DOMContentLoaded", () => {
  const media = CONFIG_EVENTO.media || {};

  // 1. Sobre en video + Música
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  if (audio && media.musicaFondo) audio.src = media.musicaFondo;

  const envelopeTrigger = document.getElementById("envelope-trigger");
  const envelopeOverlay = document.getElementById("envelope-overlay");
  const envelopeVideo = document.getElementById("envelope-video");
  let directorIniciado = false;
  let abriendo = false;
  let terminado = false;

  function mostrarCandadoMuestra() {
    const frame = document.querySelector(".invitation-frame");
    const viewport = document.getElementById("cinema-viewport");
    if (!frame || document.getElementById("demo-lock-overlay")) return;

    viewport?.classList.add("is-locked");

    const tel = String(CONFIG_EVENTO.whatsappVentas || "5493794860604").replace(/\D/g, "");
    const textoDefault = `¡Hola! Ya vi la muestra de la invitación digital "${CONFIG_EVENTO.tituloPrincipal || "Mis 15 Años"} — ${CONFIG_EVENTO.nombreQuinceanera || "Sofía"}" y quiero confirmarla para activarla.`;
    const mensaje = encodeURIComponent((CONFIG_EVENTO.mensajeWhatsappConfirmacion || "").trim() || textoDefault);

    const lockEl = document.createElement("div");
    lockEl.id = "demo-lock-overlay";
    lockEl.className = "demo-lock-overlay";
    lockEl.innerHTML = `
      <div class="demo-lock-card">
        <div style="margin: 0 auto 8px; display:flex; justify-content:center;">${DEFAULT_SVGS.imgMascara}</div>
        <span class="demo-lock-badge">Vista Previa Exclusiva</span>
        <h2 class="demo-lock-title">Muestra pendiente de confirmación</h2>
        <p class="demo-lock-text">
          Ya viste la apertura animada. Para desbloquear toda la invitación, habilitar la confirmación de invitados (RSVP) y el panel de control, confirmá tu pedido por WhatsApp.
        </p>
        <a class="demo-lock-wa-btn" href="https://wa.me/${tel}?text=${mensaje}" target="_blank" rel="noopener">
          Confirmar por WhatsApp
        </a>
        <button type="button" class="demo-lock-replay" id="replay-envelope-lock">↻ Volver a ver el sobre</button>
      </div>
    `;
    frame.appendChild(lockEl);

    document.getElementById("replay-envelope-lock")?.addEventListener("click", () => {
      window.location.reload();
    });
  }

  function terminarApertura() {
    if (terminado) return;
    terminado = true;
    envelopeOverlay?.classList.add("is-flashing");
    envelopeOverlay?.classList.add("opened");

    if (CONFIG_EVENTO.modoMuestra === true) {
      mostrarCandadoMuestra();
      return;
    }

    if (!directorIniciado) {
      directorIniciado = true;
      iniciarDirectorCinematografico();
    }
  }

  function abrirInvitacion() {
    if (abriendo) return;
    abriendo = true;
    envelopeOverlay?.classList.add("is-opening");

    if (audio && media.musicaFondo && musicBtn) {
      audio.play()
        .then(() => musicBtn.classList.add("visible", "playing"))
        .catch(() => musicBtn.classList.add("visible"));
    }

    const sinVideo = () => {
      envelopeOverlay?.classList.add("is-flashing");
      setTimeout(terminarApertura, 900);
    };

    if (!envelopeVideo) {
      sinVideo();
      return;
    }

    envelopeVideo.addEventListener("timeupdate", () => {
      const d = envelopeVideo.duration;
      if (d && d - envelopeVideo.currentTime < 0.7) {
        envelopeOverlay?.classList.add("is-flashing");
      }
    });

    envelopeVideo.addEventListener("ended", () => setTimeout(terminarApertura, 450), { once: true });
    envelopeVideo.addEventListener("error", sinVideo, { once: true });

    const intento = envelopeVideo.play();
    if (intento && typeof intento.catch === "function") {
      intento.catch(sinVideo);
    }

    const duracionMs = ((envelopeVideo.duration && isFinite(envelopeVideo.duration)) ? envelopeVideo.duration : 10) * 1000;
    setTimeout(terminarApertura, duracionMs + 2500);
  }

  envelopeTrigger?.addEventListener("click", abrirInvitacion);
  envelopeOverlay?.addEventListener("click", abrirInvitacion);
  envelopeTrigger?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") abrirInvitacion();
  });

  musicBtn?.addEventListener("click", () => {
    if (!audio) return;
    if (audio.paused) {
      audio.play();
      musicBtn.classList.add("playing");
    } else {
      audio.pause();
      musicBtn.classList.remove("playing");
    }
  });

  // 2. Volcar datos de config.js
  document.title = `${CONFIG_EVENTO.tituloPrincipal || "Mis 15 Años"} — ${CONFIG_EVENTO.nombreQuinceanera || "Sofía"}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.dataset.bind;
    if (CONFIG_EVENTO[key] !== undefined && !el.classList.contains("typewriter-line")) {
      el.textContent = CONFIG_EVENTO[key];
    }
  });

  const mapsLink = document.getElementById("maps-link");
  if (mapsLink && CONFIG_EVENTO.googleMapsUrl) {
    mapsLink.href = CONFIG_EVENTO.googleMapsUrl;
  }

  // 3. Cargar imágenes personalizadas o ilustraciones de lujo
  document.querySelectorAll("[data-media-slot]").forEach((slot) => {
    const key = slot.dataset.mediaSlot;
    const customSrc = media[key];
    if (customSrc) {
      const img = document.createElement("img");
      img.src = customSrc;
      img.alt = key;
      slot.appendChild(img);
    } else if (DEFAULT_SVGS[key]) {
      slot.innerHTML = DEFAULT_SVGS[key];
    }
  });

  document.querySelectorAll(".butterfly").forEach((el) => (el.innerHTML = DEFAULT_SVGS.butterfly));
  document.querySelectorAll(".floral-art").forEach((el) => (el.innerHTML = DEFAULT_SVGS.floral));

  const pinIcon = document.querySelector(".gold-pin-icon");
  if (pinIcon) pinIcon.innerHTML = `<svg width="44" height="44" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="20" r="15" stroke="#C69320" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.7"/><path d="M24 42s-12-10.5-12-19.5a12 12 0 1 1 24 0C36 31.5 24 42 24 42z" fill="#D4AF37" stroke="#7A0C1E" stroke-width="1.6"/><circle cx="24" cy="22" r="4.5" fill="#7A0C1E" stroke="#FFFDF9" stroke-width="1.2"/></svg>`;

  const envIcon = document.querySelector(".gold-envelope-icon");
  if (envIcon) envIcon.innerHTML = `<svg width="64" height="48" viewBox="0 0 64 48" fill="none" style="margin:6px auto; filter:drop-shadow(0 4px 8px rgba(140,98,20,0.22));"><rect x="4" y="8" width="56" height="34" rx="4" fill="#FFFDF9" stroke="#C69320" stroke-width="2"/><path d="M5 10L32 28L59 10" stroke="#C69320" stroke-width="1.8"/><path d="M5 40L24 24M59 40L40 24" stroke="#E5C158" stroke-width="1.2"/><circle cx="32" cy="27" r="7" fill="#7A0C1E" stroke="#F7E199" stroke-width="1.3"/><path d="M32 30.5c-3.2-2.6-4.2-4.8-2.4-6 1.1-.7 2.4.3 2.4.3s1.3-1 2.4-.3c1.8 1.2.8 3.4-2.4 6z" fill="#F7E199"/></svg>`;

  const dressIcon = document.querySelector(".icon-dresscode");
  if (dressIcon) dressIcon.innerHTML = `<svg width="72" height="58" viewBox="0 0 80 64" fill="none">
    <!-- Traje de etiqueta -->
    <path d="M12 14L20 11L26 14L31 11L39 14L36 54H15L12 14Z" fill="#231013" stroke="#C69320" stroke-width="1.4"/>
    <path d="M21 12L25.5 28L30 12" fill="#FFFDF9"/>
    <polygon points="22,15 29,15 25.5,18" fill="#7A0C1E"/>
    <!-- Vestido largo de noche -->
    <path d="M49 13C52 11 56 12 58 14C60 12 64 11 67 13L64 28L75 55H41L52 28L49 13Z" fill="#C69320" stroke="#7A0C1E" stroke-width="1.4"/>
    <path d="M52 28H64" stroke="#7A0C1E" stroke-width="1.6"/>
  </svg>`;

  const gownIcon = document.querySelector(".icon-burgundy-gown");
  if (gownIcon) gownIcon.innerHTML = `<svg width="58" height="60" viewBox="0 0 68 70" fill="none">
    <path d="M25 12C29 9 32 11 34 13C36 11 39 9 43 12L40 28C50 40 57 53 60 63H8C11 53 18 40 28 28L25 12Z" fill="#7A0C1E" stroke="#D4AF37" stroke-width="1.6"/>
    <path d="M28 28H40" stroke="#F7E199" stroke-width="1.8"/>
    <path d="M34 29C30 41 25 52 22 62M34 29C38 41 43 52 46 62" stroke="#45040E" stroke-width="1.4" opacity="0.7"/>
  </svg>`;

  const vidSection = document.getElementById("optional-video-section");
  if (media.videoDestacado && vidSection) {
    const vidEl = document.getElementById("custom-event-video");
    if (vidEl) vidEl.src = media.videoDestacado;
    vidSection.hidden = false;
  } else if (vidSection) {
    vidSection.remove();
  }

  // 4. Partículas de polvo dorado
  iniciarParticulasDoradas();

  // 5. Director Cinematográfico
  let activeIndex = 0;
  const slides = document.querySelectorAll(".medallion-slide");
  const dots = document.querySelectorAll(".dot");

  function goToSlide(i) {
    slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
    activeIndex = i;
  }

  dots.forEach((d) => d.addEventListener("click", () => goToSlide(Number(d.dataset.index))));
  document.getElementById("medallion-swipe-area")?.addEventListener("click", () => {
    if (slides.length) goToSlide((activeIndex + 1) % slides.length);
  });

  function iniciarDirectorCinematografico() {
    const viewport = document.getElementById("cinema-viewport");
    const progressBar = document.getElementById("cinema-progress-bar");
    const playToggle = document.getElementById("cinema-play-toggle");
    const playIcon = document.getElementById("play-icon");

    const topMask = document.getElementById("stage-top-mask");
    const bottomGirl = document.getElementById("stage-bottom-girl");
    const roseTR = document.getElementById("rose-tr");
    const roseBL = document.getElementById("rose-bl");
    const wcBottom = document.getElementById("wc-bottom");

    const scenes = Array.from(document.querySelectorAll(".cinema-scene"));
    let currentIdx = 0;
    let isPlaying = true;
    let sceneElapsed = 0;
    let lastTick = performance.now();

    if (progressBar) {
      progressBar.innerHTML = "";
      scenes.forEach((_, idx) => {
        const seg = document.createElement("div");
        seg.className = "prog-seg";
        seg.innerHTML = `<div class="prog-fill"></div>`;
        seg.addEventListener("click", () => irAEscena(idx));
        progressBar.appendChild(seg);
      });
    }

    const segments = progressBar ? Array.from(progressBar.querySelectorAll(".prog-seg")) : [];
    const fills = progressBar ? Array.from(progressBar.querySelectorAll(".prog-fill")) : [];

    function setPlaying(state) {
      isPlaying = state;
      if (playIcon) playIcon.textContent = isPlaying ? "❚❚" : "▶";
      lastTick = performance.now();
    }

    playToggle?.addEventListener("click", () => setPlaying(!isPlaying));

    function irAEscena(idx) {
      const clamped = Math.max(0, Math.min(scenes.length - 1, idx));
      scenes[clamped]?.scrollIntoView({ behavior: "smooth" });
    }

    document.getElementById("next-scene-btn")?.addEventListener("click", () => irAEscena(1));
    document.getElementById("replay-btn")?.addEventListener("click", () => {
      irAEscena(0);
      setPlaying(true);
    });

    window.addEventListener("keydown", (e) => {
      if (CONFIG_EVENTO.modoMuestra === true) return;
      if (document.getElementById("rsvp-modal")?.classList.contains("open")) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        irAEscena(currentIdx + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        irAEscena(currentIdx - 1);
      } else if (e.key === " ") {
        e.preventDefault();
        setPlaying(!isPlaying);
      }
    });

    document.getElementById("toggle-alias-btn")?.addEventListener("click", () => setPlaying(false));
    document.getElementById("maps-link")?.addEventListener("click", () => setPlaying(false));

    function actualizarEscenario(stageMode) {
      if (stageMode === "hero") {
        topMask?.classList.remove("visible");
        bottomGirl?.classList.remove("visible");
        roseTR?.classList.remove("visible");
        roseBL?.classList.remove("visible");
        wcBottom?.classList.remove("visible");
      } else if (stageMode === "story") {
        topMask?.classList.add("visible");
        bottomGirl?.classList.add("visible");
        roseTR?.classList.remove("visible");
        roseBL?.classList.add("visible");
        wcBottom?.classList.remove("visible");
      } else if (stageMode === "medallion") {
        topMask?.classList.remove("visible");
        bottomGirl?.classList.add("visible");
        roseTR?.classList.remove("visible");
        roseBL?.classList.add("visible");
        wcBottom?.classList.remove("visible");
      } else if (stageMode === "finale") {
        topMask?.classList.remove("visible");
        bottomGirl?.classList.remove("visible");
        roseTR?.classList.add("visible");
        roseBL?.classList.add("visible");
        wcBottom?.classList.add("visible");
      }
    }

    function activarEscena(scene) {
      const idx = scenes.indexOf(scene);
      if (idx === -1) return;
      currentIdx = idx;
      sceneElapsed = 0;
      lastTick = performance.now();

      scenes.forEach((s, i) => s.classList.toggle("is-active", i === idx));
      segments.forEach((seg, i) => {
        seg.classList.toggle("done", i < idx);
        if (i >= idx && fills[i]) fills[i].style.width = "0%";
      });

      actualizarEscenario(scene.dataset.stage);
      escribirLineasDeEscena(scene);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activarEscena(entry.target);
      });
    }, { root: viewport, threshold: 0.55 });

    scenes.forEach((s) => observer.observe(s));
    if (scenes[0]) activarEscena(scenes[0]);

    function cinemaTick(now) {
      const dt = now - lastTick;
      lastTick = now;

      const modalOpen = document.getElementById("rsvp-modal")?.classList.contains("open");
      if (isPlaying && !modalOpen && !document.hidden && scenes[currentIdx]) {
        const duration = Number(scenes[currentIdx].dataset.duration) || 6500;
        sceneElapsed += dt;
        const pct = Math.min(100, (sceneElapsed / duration) * 100);
        if (fills[currentIdx]) fills[currentIdx].style.width = `${pct}%`;

        if (scenes[currentIdx].dataset.stage === "medallion" && slides.length) {
          const slideTarget = Math.min(slides.length - 1, Math.floor((pct / 100) * slides.length));
          if (slideTarget !== activeIndex) goToSlide(slideTarget);
        }

        if (sceneElapsed >= duration) {
          if (currentIdx < scenes.length - 1) {
            irAEscena(currentIdx + 1);
          } else {
            setPlaying(false);
          }
        }
      }
      requestAnimationFrame(cinemaTick);
    }
    requestAnimationFrame(cinemaTick);
  }

  async function escribirLineasDeEscena(scene) {
    if (scene.dataset.typedScene) return;
    scene.dataset.typedScene = "1";

    const lines = scene.querySelectorAll(".typewriter-line");
    let skipAll = false;
    scene.addEventListener("click", () => { skipAll = true; }, { once: true });

    for (const line of lines) {
      const fullText = CONFIG_EVENTO[line.dataset.bind] || "";
      if (skipAll) {
        line.textContent = fullText;
        continue;
      }
      await new Promise((resolve) => {
        line.textContent = "";
        let i = 0;
        const timer = setInterval(() => {
          if (skipAll) {
            line.textContent = fullText;
            clearInterval(timer);
            resolve();
            return;
          }
          line.textContent += fullText.charAt(i++);
          if (i >= fullText.length) {
            clearInterval(timer);
            resolve();
          }
        }, 20);
      });
    }
  }

  // 6. Cuenta regresiva
  const targetMs = new Date(CONFIG_EVENTO.fechaISO).getTime();
  function updateCountdown() {
    if (Number.isNaN(targetMs)) return;
    const diff = Math.max(0, targetMs - Date.now());
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-mins");
    const sEl = document.getElementById("cd-secs");
    if (dEl) dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    if (hEl) hEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    if (mEl) mEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    if (sEl) sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 7. Alias bancario
  document.getElementById("toggle-alias-btn")?.addEventListener("click", () => {
    document.getElementById("alias-drawer")?.classList.toggle("open");
  });

  document.getElementById("copy-alias-btn")?.addEventListener("click", (e) => {
    navigator.clipboard.writeText(CONFIG_EVENTO.aliasBancario || "");
    e.target.textContent = "¡Copiado!";
    setTimeout(() => (e.target.textContent = "Copiar Alias"), 2000);
  });

  // 8. Modal RSVP Detallado Firebase
  const modal = document.getElementById("rsvp-modal");
  const statusSelect = document.getElementById("rsvp-status");
  const guestsInput = document.getElementById("rsvp-guests");
  const companionsField = document.getElementById("companions-field");
  const extraAttendance = document.getElementById("attendance-extra-fields");
  const songField = document.getElementById("song-field");

  function actualizarCamposRSVP() {
    if (!statusSelect || !guestsInput) return;
    const asiste = statusSelect.value === "confirmado";
    if (extraAttendance) extraAttendance.hidden = !asiste;
    if (songField) songField.hidden = !asiste;
    if (companionsField) companionsField.hidden = !asiste || Number(guestsInput.value) <= 1;
  }

  statusSelect?.addEventListener("change", actualizarCamposRSVP);
  guestsInput?.addEventListener("input", actualizarCamposRSVP);

  document.getElementById("open-rsvp-btn")?.addEventListener("click", () => {
    if (CONFIG_EVENTO.modoMuestra === true) return;
    actualizarCamposRSVP();
    modal?.classList.add("open");
  });
  document.getElementById("close-rsvp-btn")?.addEventListener("click", () => modal?.classList.remove("open"));

  document.getElementById("rsvp-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (CONFIG_EVENTO.modoMuestra === true) return;

    const submitBtn = document.getElementById("rsvp-submit-btn");
    const feedback = document.getElementById("rsvp-feedback");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Guardando...";
    }
    if (feedback) feedback.textContent = "";

    const payload = {
      nombre: document.getElementById("rsvp-name")?.value.trim() || "",
      telefono: document.getElementById("rsvp-phone")?.value.trim() || "",
      estado: statusSelect ? statusSelect.value : "confirmado",
      cantidad: guestsInput ? Number(guestsInput.value) || 1 : 1,
      acompanantes: document.getElementById("rsvp-companions")?.value.trim() || "",
      menuEspecial: document.getElementById("rsvp-diet")?.value.trim() || "Ninguna",
      cancionSugerida: document.getElementById("rsvp-song")?.value.trim() || "",
      mensajeSofia: document.getElementById("rsvp-message")?.value.trim() || ""
    };

    try {
      const { registrarConfirmacion } = await import("./firebase.js");
      await registrarConfirmacion(CONFIG_EVENTO.eventoId, payload);
      if (feedback) feedback.textContent = "¡Confirmación registrada con éxito!";
      setTimeout(() => {
        modal?.classList.remove("open");
        e.target.reset();
        actualizarCamposRSVP();
        if (feedback) feedback.textContent = "";
      }, 1400);
    } catch (err) {
      if (feedback) feedback.textContent = err.message || "Error al guardar. Probá de nuevo.";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Guardar Confirmación";
      }
    }
  });
});

function iniciarParticulasDoradas() {
  const canvas = document.getElementById("gold-particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const dots = Array.from({ length: 24 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.8,
    vy: -(Math.random() * 0.4 + 0.12),
    vx: (Math.random() - 0.5) * 0.2,
    alpha: Math.random() * 0.6 + 0.2
  }));

  function loop() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of dots) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  }
  loop();
}