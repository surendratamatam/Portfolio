/**
 * Interactive 5-Pose Animated Avatar Controller
 * ---------------------------------------------
 * Always-active transparent character anchored at the bottom-right corner.
 * Uses the 5 exact aligned transparent PNG poses sliced from the user's sheet:
 *   - wave     : Greeting / Contact / Email / Phone / Click
 *   - think    : Evaluation / Deep Learning / Intro thinking beat
 *   - explain  : Projects / Experience / Two-hand explaining
 *   - thumbsup : Idle confident pose / Education / Certification / Success
 *   - talk     : Technical Skills / Mid-sentence conversational gesture
 */

(function initPoseAvatar() {
  const dockEl = document.getElementById("avatarCornerDock");
  const stageEl = document.getElementById("avatarCornerStage");
  const poseImgs = document.querySelectorAll(".avatar-pose-img");

  if (!dockEl || !stageEl || !poseImgs.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  // Natural pose sequences cycled while speaking each category
  const GESTURE_SEQUENCES = {
    idle: ["thumbsup"],
    wave: ["wave", "thumbsup"],
    explain: ["explain", "talk", "explain", "thumbsup"],
    pointLeft: ["talk", "explain", "talk"],
    enumerate: ["talk", "explain"],
    present: ["thumbsup", "explain", "thumbsup"],
    think: ["think", "talk", "think"]
  };

  let isSpeaking = false;
  let activeSequence = ["thumbsup"];
  let seqIndex = 0;
  let cycleTimer = null;
  let welcomeTimer = null;
  let hasWelcomed = false;

  const showPose = (poseName) => {
    poseImgs.forEach((img) => {
      img.classList.toggle("is-active", img.dataset.pose === poseName);
    });
  };

  const clearCycle = () => {
    if (cycleTimer) {
      clearInterval(cycleTimer);
      cycleTimer = null;
    }
  };

  const startPoseSequence = (mode) => {
    clearCycle();
    activeSequence = GESTURE_SEQUENCES[mode] || GESTURE_SEQUENCES.explain;
    seqIndex = 0;
    showPose(activeSequence[0]);

    if (activeSequence.length > 1 && !prefersReducedMotion) {
      const intervalMs = mode === "enumerate" ? 1850 : mode === "wave" ? 2100 : 2500;
      cycleTimer = setInterval(() => {
        seqIndex = (seqIndex + 1) % activeSequence.length;
        showPose(activeSequence[seqIndex]);
      }, intervalMs);
    }
  };

  // Always active below the Hero banner (#home)
  const updateDockVisibility = () => {
    const hero = document.getElementById("home");
    const threshold = hero ? hero.offsetHeight - 160 : 400;
    const show = window.scrollY > threshold;
    dockEl.classList.toggle("is-visible", show);

    if (show && !hasWelcomed) {
      hasWelcomed = true;
      showPose("wave");
      if (welcomeTimer) clearTimeout(welcomeTimer);
      welcomeTimer = setTimeout(() => {
        if (!isSpeaking) showPose("thumbsup");
      }, 2600);
    }
  };

  showPose("thumbsup");
  updateDockVisibility();
  window.addEventListener("scroll", updateDockVisibility, { passive: true });

  // Subtle 3D parallax tilt following mouse cursor
  if (!isTouchDevice && !prefersReducedMotion) {
    let targetRX = 0;
    let targetRY = 0;
    let currRX = 0;
    let currRY = 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        if (!dockEl.classList.contains("is-visible")) return;
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetRY = nx * 8;
        targetRX = -ny * 5;
      },
      { passive: true }
    );

    const animateTilt = () => {
      currRX += (targetRX - currRX) * 0.1;
      currRY += (targetRY - currRY) * 0.1;
      stageEl.style.transform = `perspective(780px) rotateX(${currRX.toFixed(2)}deg) rotateY(${currRY.toFixed(2)}deg)`;
      requestAnimationFrame(animateTilt);
    };
    requestAnimationFrame(animateTilt);
  }

  // Click character directly to wave & open Voice Assistant drawer
  stageEl.addEventListener("click", () => {
    if (welcomeTimer) clearTimeout(welcomeTimer);
    showPose("wave");
    dockEl.classList.add("is-waving");
    setTimeout(() => dockEl.classList.remove("is-waving"), 900);
    if (typeof window.openPortfolioVoiceDrawer === "function") {
      window.openPortfolioVoiceDrawer();
    }
  });

  // Public API used by script.js when narration starts/stops
  window.portfolioAvatar3D = {
    setSpeaking(speaking, _label = "", gesture = "explain") {
      const nextSpeaking = Boolean(speaking);
      if (welcomeTimer) clearTimeout(welcomeTimer);

      if (nextSpeaking) {
        isSpeaking = true;
        dockEl.classList.add("is-speaking");
        startPoseSequence(gesture || "explain");
      } else {
        isSpeaking = false;
        dockEl.classList.remove("is-speaking");
        clearCycle();
        showPose("thumbsup");
      }
    },
    wave(durationSec = 2.4) {
      if (welcomeTimer) clearTimeout(welcomeTimer);
      showPose("wave");
      welcomeTimer = setTimeout(() => {
        if (!isSpeaking) showPose("thumbsup");
      }, durationSec * 1000);
    }
  };
})();
