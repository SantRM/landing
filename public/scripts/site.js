const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const header = document.querySelector(".site-header");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const easeInOutCubic = (progress) =>
  progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

const createSmoothSectionScroller = () => {
  if (!document.body.classList.contains("landing-page")) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const sections = Array.from(document.querySelectorAll("[data-scroll-section]"));
  if (sections.length < 2) {
    return;
  }

  let isAnimating = false;
  let activeIndex = 0;
  let touchStartY = 0;
  let wheelDeltaBuffer = 0;
  let wheelReleaseTimer;

  const getTargetY = (section) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const sectionHeight = section.offsetHeight;
    const centeredOffset = (window.innerHeight - sectionHeight) / 2;
    return Math.max(0, Math.round(top - centeredOffset));
  };

  const getCurrentIndex = () => {
    const isAtPageEnd =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;

    if (isAtPageEnd) {
      return sections.length - 1;
    }

    const viewportCenter = window.scrollY + window.innerHeight * 0.5;

    return sections.reduce(
      (closest, section, index) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const sectionCenter = sectionTop + section.offsetHeight * 0.5;
        const distance = Math.abs(viewportCenter - sectionCenter);
        return distance < closest.distance ? { index, distance } : closest;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY }
    ).index;
  };

  const setActiveSection = (targetSection) => {
    sections.forEach((section) => {
      section.classList.toggle("is-scroll-active", section === targetSection);
    });

    const nextActiveIndex = sections.indexOf(targetSection);
    if (nextActiveIndex >= 0) {
      activeIndex = nextActiveIndex;
    }
  };

  const animateTo = (targetY, targetSection) => {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const durationScale = reducedMotion.matches ? 0.42 : 1;
    const duration = Math.min(1400, Math.max(900, Math.abs(distance) * 0.66)) * durationScale;
    const startTime = performance.now();

    isAnimating = true;
    document.body.classList.add("is-soft-scrolling");
    setActiveSection(targetSection);

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress); // cubic-bezier-like easing

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
        return;
      }

      window.scrollTo(0, targetY);
      window.setTimeout(() => {
        isAnimating = false;
        document.body.classList.remove("is-soft-scrolling");
      }, 120);
    };

    requestAnimationFrame(step);
  };

  const moveToSection = (direction) => {
    activeIndex = getCurrentIndex();
    const currentIndex = activeIndex;
    const nextIndex = Math.max(0, Math.min(sections.length - 1, currentIndex + direction));

    if (nextIndex === currentIndex) {
      return false;
    }

    const targetSection = sections[nextIndex];
    animateTo(getTargetY(targetSection), targetSection);
    return true;
  };

  const onWheel = (event) => {
    event.preventDefault();

    if (isAnimating) {
      return;
    }

    wheelDeltaBuffer += event.deltaY;
    window.clearTimeout(wheelReleaseTimer);
    wheelReleaseTimer = window.setTimeout(() => {
      wheelDeltaBuffer = 0;
    }, 180);

    if (Math.abs(wheelDeltaBuffer) < 18) {
      return;
    }

    const direction = wheelDeltaBuffer > 0 ? 1 : -1;
    wheelDeltaBuffer = 0;
    moveToSection(direction);
  };

  const onTouchStart = (event) => {
    touchStartY = event.touches[0]?.clientY || 0;
  };

  const onTouchEnd = (event) => {
    const touchEndY = event.changedTouches[0]?.clientY || 0;
    const distance = touchStartY - touchEndY;

    if (Math.abs(distance) > 46 && !isAnimating) {
      moveToSection(distance > 0 ? 1 : -1);
    }
  };

  const onKeyDown = (event) => {
    const forwardKeys = ["ArrowDown", "PageDown", " "];
    const backKeys = ["ArrowUp", "PageUp"];

    if (forwardKeys.includes(event.key)) {
      event.preventDefault();
      moveToSection(1);
    }

    if (backKeys.includes(event.key)) {
      event.preventDefault();
      moveToSection(-1);
    }
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("keydown", onKeyDown);
  activeIndex = getCurrentIndex();
  setActiveSection(sections[activeIndex]);
};

createSmoothSectionScroller();
