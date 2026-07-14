(() => {
  "use strict";

  const config = window.STEPUP_FOUNDER_LP_CONFIG || {};
  const allowedAttributionKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
    "campaign_id",
    "adset_id",
    "ad_id"
  ];

  function pushEvent(eventName, properties = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...properties });
  }

  function getAttribution() {
    const current = new URLSearchParams(window.location.search);
    let stored = {};
    try {
      stored = JSON.parse(localStorage.getItem("stepup_founder_attribution") || "{}");
    } catch (_error) {
      stored = {};
    }
    const latest = {};

    allowedAttributionKeys.forEach((key) => {
      const value = current.get(key);
      if (value) latest[key] = value.slice(0, 180);
    });

    const merged = {
      ...stored,
      ...latest,
      landing_url: window.location.origin + window.location.pathname,
      referrer: document.referrer ? document.referrer.slice(0, 300) : "",
      audience: "founder",
      captured_at: new Date().toISOString()
    };

    try {
      localStorage.setItem("stepup_founder_attribution", JSON.stringify(merged));
    } catch (_error) {
      // A página e o formulário continuam funcionais quando o armazenamento é bloqueado.
    }
    return merged;
  }

  function forwardAttributionToForm(attribution) {
    const frame = document.querySelector("[data-form-id]");
    const embedUrl = config.form?.embedUrl;
    if (!frame || !embedUrl) return;

    const url = new URL(embedUrl);
    allowedAttributionKeys.forEach((key) => {
      if (attribution[key]) url.searchParams.set(key, attribution[key]);
    });
    url.searchParams.set("landing_audience", "founder");

    if (frame.src !== url.toString()) frame.src = url.toString();
  }

  function initializeCtaTracking() {
    document.querySelectorAll("[data-track-cta]").forEach((cta) => {
      cta.addEventListener("click", () => {
        pushEvent("cta_clicked", {
          location: cta.dataset.location || "unknown",
          audience: "founder"
        });
      });
    });
  }

  function initializeHeroVideo() {
    const trigger = document.querySelector("[data-hero-video-trigger]");
    const stage = document.querySelector("[data-hero-video-stage]");
    const message = document.querySelector("[data-hero-video-message]");
    const youtubeId = config.video?.youtubeId || "";

    if (!trigger || !stage) return;

    if (!/^[a-zA-Z0-9_-]{11}$/.test(youtubeId)) {
      trigger.disabled = true;
      if (message) {
        message.textContent = "El video no está disponible en este momento.";
        message.hidden = false;
      }
      return;
    }

    trigger.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;
      iframe.title = "Invitación de Harold Mesa a la masterclass para empresarios fundadores";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      stage.replaceChildren(iframe);
      pushEvent("video_started", {
        location: "hero",
        audience: "founder",
        provider: "youtube"
      });
    }, { once: true });
  }

  function initializeCountdown() {
    const container = document.querySelector("[data-countdown]");
    const startsAt = config.session?.startsAt;
    if (!container || !startsAt) return;

    const eventTime = new Date(startsAt).getTime();
    const days = container.querySelector("[data-days]");
    const hours = container.querySelector("[data-hours]");
    const minutes = container.querySelector("[data-minutes]");
    const seconds = container.querySelector("[data-seconds]");
    const grid = container.querySelector(".countdown-grid");
    const fallback = container.querySelector("[data-countdown-fallback]");

    if (!Number.isFinite(eventTime)) return;

    const render = () => {
      const distance = eventTime - Date.now();
      if (distance <= 0) {
        grid.hidden = true;
        fallback.hidden = false;
        return false;
      }

      days.textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
      hours.textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");
      minutes.textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");
      seconds.textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
      return true;
    };

    if (!render()) return;
    const timer = window.setInterval(() => {
      if (!render()) window.clearInterval(timer);
    }, 1000);
  }

  function initializeFormStatus() {
    const frame = document.querySelector("[data-form-id]");
    if (!frame) return;
    frame.addEventListener("load", () => {
      frame.dataset.loaded = "true";
      pushEvent("registration_form_loaded", { audience: "founder" });
    });
  }

  const attribution = getAttribution();
  forwardAttributionToForm(attribution);
  initializeCtaTracking();
  initializeHeroVideo();
  initializeCountdown();
  initializeFormStatus();
  pushEvent("landing_viewed", { audience: "founder" });
})();
