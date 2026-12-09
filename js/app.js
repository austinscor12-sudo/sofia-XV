import { CONFIG_EVENTO } from "./config.js";
import { registrarConfirmacion } from "./firebase.js";

const DEFAULT_SVGS = {
  imgMascara: `<svg width="106" height="50" viewBox="0 0 200 95"><defs><linearGradient id="gMask" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#8C6214"/><stop offset="50%" stop-color="#F7E199"/><stop offset="100%" stop-color="#C69320"/></linearGradient></defs><path d="M76,24 L86,8 L100,18 L114,8 L124,24 Z" fill="url(#gMask)"/><path d="M22,42 C38,22 72,22 100,32 C128,22 162,22 178,42 C185,54 174,76 150,76 C128,76 112,62 100,62 C88,62 72,76 50,76 C26,76 15,54 22,42 Z" fill="url(#gMask)" stroke="#7A0C1E" stroke-width="2.5"/><ellipse cx="64" cy="49" rx="19" ry="9" transform="rotate(-8 64 49)" fill="#FAF7F2"/><ellipse cx="136" cy="49" rx="19" ry="9" transform="rotate(8 136 49)" fill="#FAF7F2"/><circle cx="100" cy="24" r="4" fill="#9E1328"/></svg>`,
  imgQuinceanera: `<svg viewBox="0 0 180 220"><circle cx="90" cy="34" r="11" fill="#E6C2AD"/><path d="M78,44 Q90,78 102,44 Q108,82 90,94 Q72,82 78,44 Z" fill="#2A1512"/><path d="M74,64 L106,64 L100,92 L80,92 Z" fill="#7A0C1E" stroke="#D4AF37" stroke-width="1.5"/><path d="M80,92 C50,124 24,174 20,208 C65,218 115,218 160,208 C156,174 130,124 100,92 Z" fill="#7A0C1E" stroke="#D4AF37" stroke-width="2"/><polygon points="90,96 74,88 78,106" fill="#9E1328" stroke="#D4AF37" stroke-width="1"/><polygon points="90,96 106,88 102,106" fill="#9E1328" stroke="#D4AF37" stroke-width="1"/><path d="M84,106 L74,142 M96,106 L106,142" stroke="#9E1328" stroke-width="4" stroke-linecap="round"/></svg>`,
  imgZapatos: `<svg width="80" height="56" viewBox="0 0 100 70"><ellipse cx="50" cy="56" rx="44" ry="11" fill="rgba(196,85,108,0.28)"/><path d="M18,48 L36,48 L48,26 L56,28 L42,54 L18,54 Z" fill="#D4AF37" stroke="#8C6214" stroke-width="1.5"/><path d="M54,28 L54,54 L58,54 L58,32 Z" fill="#8C6214"/></svg>`,
  butterfly: `<svg viewBox="0 0 40 40"><path d="M20,20 C8,4 2,14 14,22 C4,26 10,36 20,24 C30,36 36,26 26,22 C38,14 32,4 20,20 Z" fill="#D4AF37" stroke="#8C6214" stroke-width="1.2"/></svg>`,
  floral: `<svg viewBox="0 0 130 130"><path d="M12,92 Q34,50 86,18" stroke="#C69320" stroke-width="2.5" fill="none"/><ellipse cx="48" cy="48" rx="14" ry="6" transform="rotate(-35 48 48)" fill="#D4AF37"/><ellipse cx="74" cy="30" rx="13" ry="6" transform="rotate(-22 74 30)" fill="#E5C158"/><circle cx="32" cy="34" r="21" fill="#6B0F1A"/><circle cx="32" cy="34" r="13" fill="#9E1328"/><circle cx="60" cy="20" r="14" fill="#7A0C1E"/><circle cx="18" cy="62" r="13" fill="#7A0C1E"/></svg>`
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Volcar datos de config.js
  document.title = `${CONFIG_EVENTO.tituloPrincipal} — ${CONFIG_EVENTO.nombreQuinceanera}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.dataset.bind;
    if (CONFIG_EVENTO[key] !== undefined && !el.classList.contains("typewriter-line")) {
      el.textContent = CONFIG_EVENTO[key];
    }
  });

  document.getElementById("maps-link").href = CONFIG_EVENTO.googleMapsUrl;

  // 2. Cargar imágenes personalizadas o SVGs de respaldo
  document.querySelectorAll("[data-media-slot]").forEach((slot) => {
    const key = slot.dataset.mediaSlot;
    const customSrc = CONFIG_EVENTO.media[key];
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

  document.querySelector(".gold-pin-icon").innerHTML = `<svg width="38" height="38" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="#D4AF37" stroke="#8C6214" stroke-width="1.3"/><circle cx="12" cy="9.5" r="2.6" fill="#FAF7F2"/></svg>`;
  document.querySelector(".gold-envelope-icon").innerHTML = `<svg width="52" height="40" viewBox="0 0 24 24" fill="none" stroke="#C69320" stroke-width="1.6" style="margin:6px auto;"><rect x="2" y="6" width="20" height="13" rx="2" fill="#FFFDF9"/><path d="M2 8l10 6 10-6"/><path d="M12 13c-1.4-1.3-2.8-2.1-2.8-3.3a1.6 1.6 0 0 1 2.8-1 1.6 1.6 0 0 1 2.8 1c0 1.2-1.4 2-2.8 3.3z" fill="#C69320" stroke="none"/></svg>`;
  document.querySelector(".icon-dresscode").innerHTML = `<svg width="56" height="48" viewBox="0 0 64 64"><path d="M14 14 L24 14 L27 26 L23 50 L15 50 L11 26 Z" fill="#D4AF37" stroke="#8C6214" stroke-width="1.3"/><path d="M38 14 L48 14 L46 28 L56 50 L32 50 L40 28 Z" fill="#D4AF37" stroke="#8C6214" stroke-width="1.3"/></svg>`;
  document.querySelector(".icon-burgundy-gown").innerHTML = `<svg width="46" height="48" viewBox="0 0 64 64"><path d="M26 12 L38 12 L36 26 L52 54 L12 54 L28 26 Z" fill="#7A0C1E" stroke="#D4AF37" stroke-width="1.5"/></svg>`;

  if (CONFIG_EVENTO.media.imgFondoSobre) {
    document.getElementById("envelope-backdrop").style.backgroundImage = `url('${CONFIG_EVENTO.media.imgFondoSobre}')`;
  }

  // Asegurar que la sección de video opcional esté eliminada del flujo si no hay video
  const vidSection = document.getElementById("optional-video-section");
  if (CONFIG_EVENTO.media.videoDestacado) {
    document.getElementById("custom-event-video").src = CONFIG_EVENTO.media.videoDestacado;
    vidSection.hidden = false;
  } else if (vidSection) {
    vidSection.remove();
  }

  // 3. Partículas de polvo dorado
  iniciarParticulasDoradas();

  // 4. Sobre de apertura + Música
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  if (CONFIG_EVENTO.media.musicaFondo) audio.src = CONFIG_EVENTO.media.musicaFondo;

  const envelopeTrigger = document.getElementById("envelope-trigger");
  const envelopeOverlay = document.getElementById("envelope-overlay");
  let directorIniciado = false;

  function abrirInvitacion() {
    if (envelopeTrigger.classList.contains("opening")) return;
    envelopeTrigger.classList.add("opening");

    if (CONFIG_EVENTO.media.musicaFondo) {
      audio.play().then(() => musicBtn.classList.add("visible", "playing")).catch(() => musicBtn.classList.add("visible"));
    }

    setTimeout(() => {
      envelopeOverlay.classList.add("opened");
      if (!directorIniciado) {
        directorIniciado = true;
        iniciarDirectorCinematografico();
      }
    }, 750);
  }

  envelopeTrigger.addEventListener("click", abrirInvitacion);
  envelopeTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") abrirInvitacion();
  });

  musicBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      musicBtn.classList.add("playing");
    } else {
      audio.pause();
      musicBtn.classList.remove("playing");
    }
  });

  // 5. Director Cinematográfico (Auto-Play estilo video + control manual fluido)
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

    // Crear segmentos de la barra superior estilo Stories
    scenes.forEach((scene, idx) => {
      const seg = document.createElement("div");
      seg.className = "prog-seg";
      seg.innerHTML = `<div class="prog-fill"></div>`;
      seg.addEventListener("click", () => irAEscena(idx));
      progressBar.appendChild(seg);
    });

    const segments = Array.from(progressBar.querySelectorAll(".prog-seg"));
    const fills = Array.from(progressBar.querySelectorAll(".prog-fill"));

    function setPlaying(state) {
      isPlaying = state;
      playIcon.textContent = isPlaying ? "❚❚" : "▶";
      lastTick = performance.now();
    }

    playToggle.addEventListener("click", () => setPlaying(!isPlaying));

    function irAEscena(idx) {
      const clamped = Math.max(0, Math.min(scenes.length - 1, idx));
      scenes[clamped].scrollIntoView({ behavior: "smooth" });
    }

    document.getElementById("next-scene-btn")?.addEventListener("click", () => irAEscena(1));
    document.getElementById("replay-btn")?.addEventListener("click", () => {
      irAEscena(0);
      setPlaying(true);
    });

    // Navegación con teclado en PC
    window.addEventListener("keydown", (e) => {
      if (document.getElementById("rsvp-modal").classList.contains("open")) return;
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

    // Pausar automáticamente cuando el usuario interactúa con botones o abre el alias
    document.getElementById("toggle-alias-btn")?.addEventListener("click", () => setPlaying(false));
    document.getElementById("maps-link")?.addEventListener("click", () => setPlaying(false));

    function actualizarEscenario(stageMode) {
      if (stageMode === "hero") {
        topMask.classList.remove("visible");
        bottomGirl.classList.remove("visible");
        roseTR.classList.remove("visible");
        roseBL.classList.remove("visible");
        wcBottom.classList.remove("visible");
      } else if (stageMode === "story") {
        topMask.classList.add("visible");
        bottomGirl.classList.add("visible");
        roseTR.classList.remove("visible");
        roseBL.classList.add("visible");
        wcBottom.classList.remove("visible");
      } else if (stageMode === "medallion") {
        topMask.classList.remove("visible");
        bottomGirl.classList.add("visible");
        roseTR.classList.remove("visible");
        roseBL.classList.add("visible");
        wcBottom.classList.remove("visible");
      } else if (stageMode === "finale") {
        topMask.classList.remove("visible");
        bottomGirl.classList.remove("visible");
        roseTR.classList.add("visible");
        roseBL.classList.add("visible");
        wcBottom.classList.add("visible");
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
        if (i >= idx) fills[i].style.width = "0%";
      });

      actualizarEscenario(scene.dataset.stage);
      escribirLineasDeEscena(scene);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activarEscena(entry.target);
        }
      });
    }, { root: viewport, threshold: 0.55 });

    scenes.forEach((s) => observer.observe(s));
    if (scenes[0]) activarEscena(scenes[0]);

    // Motor de avance cinematográfico (60 fps)
    function cinemaTick(now) {
      const dt = now - lastTick;
      lastTick = now;

      const modalOpen = document.getElementById("rsvp-modal").classList.contains("open");
      if (isPlaying && !modalOpen && !document.hidden && scenes[currentIdx]) {
        const duration = Number(scenes[currentIdx].dataset.duration) || 6500;
        sceneElapsed += dt;
        const pct = Math.min(100, (sceneElapsed / duration) * 100);
        if (fills[currentIdx]) fills[currentIdx].style.width = `${pct}%`;

        // Sincronizar las 4 tarjetas del medallón con el progreso de la escena 8
        if (scenes[currentIdx].dataset.stage === "medallion") {
          const slideTarget = Math.min(3, Math.floor((pct / 100) * 4));
          if (slideTarget !== activeIndex) goToSlide(slideTarget);
        }

        if (sceneElapsed >= duration) {
          if (currentIdx < scenes.length - 1) {
            irAEscena(currentIdx + 1);
          } else {
            setPlaying(false); // Al llegar a "¡Te esperamos!" queda en pausa elegante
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
    const diff = Math.max(0, targetMs - Date.now());
    document.getElementById("cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 7. Alias y Carrusel Medallón
  document.getElementById("toggle-alias-btn").addEventListener("click", () => {
    document.getElementById("alias-drawer").classList.toggle("open");
  });

  document.getElementById("copy-alias-btn").addEventListener("click", (e) => {
    navigator.clipboard.writeText(CONFIG_EVENTO.aliasBancario);
    e.target.textContent = "¡Copiado!";
    setTimeout(() => (e.target.textContent = "Copiar Alias"), 2000);
  });

  const slides = document.querySelectorAll(".medallion-slide");
  const dots = document.querySelectorAll(".dot");
  let activeIndex = 0;

  function goToSlide(i) {
    slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
    activeIndex = i;
  }

  dots.forEach((d) => d.addEventListener("click", () => goToSlide(Number(d.dataset.index))));
  document.getElementById("medallion-swipe-area").addEventListener("click", () => {
    goToSlide((activeIndex + 1) % slides.length);
  });

  // 8. Modal RSVP Detallado Firebase
  const modal = document.getElementById("rsvp-modal");
  const statusSelect = document.getElementById("rsvp-status");
  const guestsInput = document.getElementById("rsvp-guests");
  const companionsField = document.getElementById("companions-field");
  const extraAttendance = document.getElementById("attendance-extra-fields");
  const songField = document.getElementById("song-field");

  function actualizarCamposRSVP() {
    const asiste = statusSelect.value === "confirmado";
    extraAttendance.hidden = !asiste;
    songField.hidden = !asiste;
    companionsField.hidden = !asiste || Number(guestsInput.value) <= 1;
  }

  statusSelect.addEventListener("change", actualizarCamposRSVP);
  guestsInput.addEventListener("input", actualizarCamposRSVP);

  document.getElementById("open-rsvp-btn").addEventListener("click", () => {
    actualizarCamposRSVP();
    modal.classList.add("open");
  });
  document.getElementById("close-rsvp-btn").addEventListener("click", () => modal.classList.remove("open"));

  document.getElementById("rsvp-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("rsvp-submit-btn");
    const feedback = document.getElementById("rsvp-feedback");
    submitBtn.disabled = true;
    submitBtn.textContent = "Guardando...";
    feedback.textContent = "";

    const payload = {
      nombre: document.getElementById("rsvp-name").value.trim(),
      telefono: document.getElementById("rsvp-phone").value.trim(),
      estado: statusSelect.value,
      cantidad: Number(guestsInput.value) || 1,
      acompanantes: document.getElementById("rsvp-companions").value.trim(),
      menuEspecial: document.getElementById("rsvp-diet").value.trim() || "Ninguna",
      cancionSugerida: document.getElementById("rsvp-song").value.trim(),
      mensajeSofia: document.getElementById("rsvp-message").value.trim()
    };

    try {
      await registrarConfirmacion(CONFIG_EVENTO.eventoId, payload);
      feedback.textContent = "¡Confirmación registrada con éxito!";
      setTimeout(() => {
        modal.classList.remove("open");
        e.target.reset();
        actualizarCamposRSVP();
        feedback.textContent = "";
      }, 1400);
    } catch (err) {
      feedback.textContent = err.message || "Error al guardar. Probá de nuevo.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Guardar Confirmación";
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