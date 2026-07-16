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
    window.dataLayer.push({
      ...properties,
      event: eventName,
      page_id: config.page?.pageId || "unknown",
      build_version: config.page?.buildVersion || "unknown",
      funnel_stage: config.page?.funnelStage || "unknown"
    });
  }

  function getAttribution() {
    const current = new URLSearchParams(window.location.search);
    let stored = {};
    try {
      stored = JSON.parse(localStorage.getItem("stepup_founder_attribution") || "{}");
    } catch (_error) {
      stored = {};
    }
    const latestCampaign = {};

    allowedAttributionKeys.forEach((key) => {
      const value = current.get(key);
      if (value) latestCampaign[key] = value.slice(0, 180);
    });

    let sanitizedReferrer = "";
    if (document.referrer) {
      try {
        const referrerUrl = new URL(document.referrer);
        sanitizedReferrer = `${referrerUrl.origin}${referrerUrl.pathname}`.slice(0, 300);
      } catch (_error) {
        sanitizedReferrer = "";
      }
    }

    const latestTouch = {
      ...latestCampaign,
      landing_url: window.location.origin + window.location.pathname,
      referrer: sanitizedReferrer,
      audience: "founder",
      captured_at: new Date().toISOString()
    };

    const legacyTouch = {};
    allowedAttributionKeys.forEach((key) => {
      if (stored[key]) legacyTouch[key] = stored[key];
    });
    ["landing_url", "referrer", "audience", "captured_at"].forEach((key) => {
      if (stored[key]) legacyTouch[key] = stored[key];
    });

    const firstTouch = stored.first_touch || (
      Object.keys(legacyTouch).length ? legacyTouch : latestTouch
    );
    const attribution = {
      first_touch: firstTouch,
      last_touch: latestTouch
    };

    try {
      localStorage.setItem("stepup_founder_attribution", JSON.stringify(attribution));
    } catch (_error) {
      // A página e o formulário continuam funcionais quando o armazenamento é bloqueado.
    }
    return attribution;
  }

  function forwardAttributionToForm(attribution) {
    const frames = document.querySelectorAll("[data-form-id]");
    const embedUrl = config.form?.embedUrl;
    if (!frames.length || !embedUrl) return;

    frames.forEach((frame) => {
      const url = new URL(embedUrl);
      allowedAttributionKeys.forEach((key) => {
        const firstValue = attribution.first_touch?.[key];
        const lastValue = attribution.last_touch?.[key];
        if (firstValue) url.searchParams.set(`first_${key}`, firstValue);
        if (lastValue) {
          url.searchParams.set(key, lastValue);
          url.searchParams.set(`last_${key}`, lastValue);
        }
      });

      ["landing_url", "referrer", "captured_at"].forEach((key) => {
        const firstValue = attribution.first_touch?.[key];
        const lastValue = attribution.last_touch?.[key];
        if (firstValue) url.searchParams.set(`first_${key}`, firstValue);
        if (lastValue) url.searchParams.set(`last_${key}`, lastValue);
      });

      url.searchParams.set("landing_audience", "founder");
      url.searchParams.set("form_instance", frame.dataset.formInstance || "unknown");

      if (frame.src !== url.toString()) frame.src = url.toString();
    });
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

  function initializeMobileStickyCta() {
    const stickyCta = document.querySelector("[data-mobile-sticky]");
    const heroCta = document.querySelector('.hero [data-location="hero"]');
    if (!stickyCta || !heroCta) return;

    const mobileQuery = window.matchMedia("(max-width: 560px)");
    let heroCtaVisible = true;

    const render = () => {
      const shouldShow = mobileQuery.matches && !heroCtaVisible;
      stickyCta.classList.toggle("is-visible", shouldShow);
      stickyCta.setAttribute("aria-hidden", String(!shouldShow));
    };

    if (typeof window.IntersectionObserver !== "function") {
      const updateFromPosition = () => {
        const rect = heroCta.getBoundingClientRect();
        heroCtaVisible = rect.bottom > 0 && rect.top < window.innerHeight;
        render();
      };
      window.addEventListener("scroll", updateFromPosition, { passive: true });
      window.addEventListener("resize", updateFromPosition);
      updateFromPosition();
      return;
    }

    const observer = new window.IntersectionObserver((entries) => {
      const [entry] = entries;
      if (!entry) return;
      heroCtaVisible = entry.isIntersecting;
      render();
    }, { threshold: [0] });

    observer.observe(heroCta);
    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", render);
    } else {
      mobileQuery.addListener(render);
    }
    render();
  }

  function initializeRegistrationModal() {
    const dialog = document.querySelector("[data-registration-modal]");
    const closeButton = dialog?.querySelector("[data-registration-modal-close]");
    const title = dialog?.querySelector("#registration-modal-title");
    const registrationFrame = dialog?.querySelector("[data-form-id]");
    const triggers = document.querySelectorAll("[data-open-registration]");

    if (!dialog) return;

    if (typeof dialog.showModal !== "function") {
      document.body.classList.add("modal-open");
      return;
    }

    if (dialog.hasAttribute("open")) dialog.close();

    let lastInvoker = null;
    let closeReason = "dismissed";

    const resetModalViewport = () => {
      if (!dialog.open) return;
      dialog.scrollTop = 0;
      title?.focus({ preventScroll: true });
    };

    const openDialog = (trigger, invoker = null) => {
      lastInvoker = invoker;
      if (!dialog.open) {
        dialog.scrollTop = 0;
        dialog.showModal();
        document.body.classList.add("modal-open");
        pushEvent("registration_popup_opened", {
          trigger,
          audience: "founder"
        });
      }
      window.requestAnimationFrame(resetModalViewport);
    };

    registrationFrame?.addEventListener("load", () => {
      window.requestAnimationFrame(resetModalViewport);
      window.setTimeout(resetModalViewport, 350);
    }, { once: true });

    triggers.forEach((trigger) => {
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-controls", dialog.id);
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        closeReason = "dismissed";
        openDialog(trigger.dataset.location || "cta", trigger);
      });
    });

    closeButton?.addEventListener("click", () => {
      closeReason = "close_button";
      dialog.close();
    });

    dialog.addEventListener("cancel", () => {
      closeReason = "escape";
    });

    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      closeReason = "backdrop";
      dialog.close();
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      pushEvent("registration_popup_closed", {
        reason: closeReason,
        audience: "founder"
      });
      if (lastInvoker instanceof HTMLElement) lastInvoker.focus();
      lastInvoker = null;
      closeReason = "dismissed";
    });

    if (config.form?.popupOpenOnLoad === true) {
      openDialog("immediate");
    }

    window.addEventListener("pageshow", (event) => {
      if (!event.persisted || config.form?.popupOpenOnLoad !== true || dialog.open) return;
      openDialog("page_restored");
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
    document.querySelectorAll("[data-form-id]").forEach((frame) => {
      frame.addEventListener("load", () => {
        frame.dataset.loaded = "true";
        pushEvent("registration_form_loaded", {
          audience: "founder",
          instance: frame.dataset.formInstance || "unknown"
        });
      });
    });
  }

  function initializeConversionStageTracking() {
    const stages = document.querySelectorAll("[data-conversion-stage]");
    const registrationDialog = document.querySelector("[data-registration-modal]");
    if (!stages.length) return;

    const viewedStages = new Set();
    const recordStage = (element) => {
      const stage = element.dataset.conversionStage;
      if (!stage || viewedStages.has(stage)) return;
      viewedStages.add(stage);
      pushEvent("conversion_stage_viewed", {
        stage,
        audience: "founder"
      });
    };

    const startObserver = () => {
      if (typeof window.IntersectionObserver !== "function") {
        recordStage(stages[0]);
        return;
      }

      const observer = new window.IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.1) return;
          recordStage(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: [0.1] });

      stages.forEach((stage) => observer.observe(stage));
    };

    if (registrationDialog?.open) {
      const startObserverAfterModalClose = () => {
        if (registrationDialog.open) {
          registrationDialog.addEventListener("close", startObserverAfterModalClose, { once: true });
          return;
        }
        startObserver();
      };
      registrationDialog.addEventListener("close", startObserverAfterModalClose, { once: true });
      return;
    }

    startObserver();
  }

  const attribution = getAttribution();
  forwardAttributionToForm(attribution);
  initializeCtaTracking();
  initializeMobileStickyCta();
  initializeRegistrationModal();
  initializeHeroVideo();
  initializeCountdown();
  initializeFormStatus();
  pushEvent("landing_viewed", { audience: "founder" });
  initializeConversionStageTracking();
})();
