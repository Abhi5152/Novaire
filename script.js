const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a, .nav-cta, .hero-actions a");
const menuTabs = document.querySelectorAll(".menu-tabs button");
const menuCards = document.querySelectorAll(".menu-card");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox img");
const lightboxClose = document.querySelector(".lightbox-close");
const reservationForm = document.querySelector(".reserve-form");
const formStatus = document.querySelector(".form-status");

document.documentElement.classList.add("js");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 32);
});

navToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("open");
    document.body.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    menuTabs.forEach((item) => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", String(item === tab));
    });

    menuCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });

    if (window.gsap) {
      gsap.fromTo(
        ".menu-card:not(.is-hidden)",
        { y: 28, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.55, ease: "power3.out" }
      );
    }
  });
});

document.querySelectorAll(".gallery-item").forEach((button) => {
  button.addEventListener("click", () => {
    const img = button.querySelector("img");
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(reservationForm);
  const guests = formData.get("guests");
  const experience = formData.get("experience");

  formStatus.textContent = `Request received for ${guests} guests at the ${experience}. Concierge confirmation is next.`;

  if (window.gsap) {
    gsap.fromTo(formStatus, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
  }
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 9;
    const rotateX = ((y / rect.height) - 0.5) * -9;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

if (matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    cursorDot.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
    cursorRing.animate(
      { transform: `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)` },
      { duration: 450, fill: "forwards", easing: "cubic-bezier(.2,.8,.2,1)" }
    );
  });

  document.querySelectorAll("a, button, input, select, .tilt-card").forEach((item) => {
    item.addEventListener("pointerenter", () => cursorRing.classList.add("hover"));
    item.addEventListener("pointerleave", () => cursorRing.classList.remove("hover"));
  });

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      item.style.transform = `translate(${x * 0.15}px, ${y * 0.22}px)`;
    });

    item.addEventListener("pointerleave", () => {
      item.style.transform = "";
    });
  });
}

window.addEventListener("load", () => {
  if (!window.gsap) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    document.querySelectorAll("[data-motion='rise']").forEach((item) => observer.observe(item));

    window.addEventListener("scroll", () => {
      const heroMedia = document.querySelector(".hero-media video, .hero-media img");
      const meter = document.querySelector(".video-scroll-meter span");
      const kineticTrack = document.querySelector(".kinetic-track");
      const hero = document.querySelector(".hero");
      const progress = Math.min(window.scrollY / hero.offsetHeight, 1);
      const offset = Math.min(window.scrollY * 0.1, 80);
      heroMedia.style.transform = `scale(${1.06 + progress * 0.14}) translateY(${offset}px)`;
      meter.style.width = `${20 + progress * 80}%`;
      kineticTrack.style.translate = `${progress * -180}px 0`;
    }, { passive: true });

    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll("[data-motion='rise']").forEach((item) => item.classList.remove("in-view"));

  gsap.timeline()
    .set(".page-transition", { autoAlpha: 1 })
    .to(".page-transition", { autoAlpha: 0, duration: 0.75, ease: "power4.inOut" })
    .set(".page-transition", { display: "none" })
    .from(".site-header", { y: -24, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.25")
    .from(".reveal-text", { y: 40, opacity: 0, stagger: 0.13, duration: 0.8, ease: "power3.out" }, "-=0.25")
    .from(".hero-panel", { x: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.55");

  gsap.timeline({
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  })
    .to(".hero-media video, .hero-media img", { yPercent: 12, scale: 1.18, ease: "none" }, 0)
    .to(".kinetic-track", { xPercent: -18, ease: "none" }, 0)
    .to(".video-scroll-meter span", { width: "100%", ease: "none" }, 0);

  gsap.utils.toArray("[data-motion='rise']").forEach((item) => {
    gsap.fromTo(
      item,
      { y: 46, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 86%"
        }
      }
    );
  });

  gsap.utils.toArray("[data-motion='float']").forEach((item) => {
    gsap.to(item, {
      y: -18,
      duration: 2.6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });
  });

  gsap.to(".hero-orbit", {
    y: 80,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
});
