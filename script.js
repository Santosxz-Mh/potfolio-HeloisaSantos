document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================
     HEADER: sombra/blur ao rolar
  ========================================================== */
  const header = document.getElementById("site-header");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ==========================================================
     MENU MOBILE
  ========================================================== */
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("is-open");
      const expanded = mobileMenu.classList.contains("is-open");
      mobileMenuButton.setAttribute("aria-expanded", String(expanded));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        mobileMenuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ==========================================================
     SCROLL SUAVE
  ========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  /* ==========================================================
     REVELAÇÃO AO ROLAR (IntersectionObserver)
  ========================================================== */
  const revealTargets = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && revealTargets.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ==========================================================
     BOTÃO VOLTAR AO TOPO
  ========================================================== */
  const backToTopButton = document.getElementById("back-to-top");

  if (backToTopButton) {
    window.addEventListener(
      "scroll",
      () => {
        backToTopButton.classList.toggle("is-visible", window.scrollY > 300);
      },
      { passive: true }
    );

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ==========================================================
     INDICADOR LATERAL DE SEÇÃO (dots)
  ========================================================== */
  const dotButtons = document.querySelectorAll(".side-dots button");
  const trackedSections = Array.from(dotButtons)
    .map((btn) => document.querySelector(btn.dataset.target))
    .filter(Boolean);

  if (dotButtons.length && trackedSections.length) {
    dotButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.querySelector(btn.dataset.target);
        if (target) {
          window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
        }
      });
    });

    const updateActiveDot = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      let activeIndex = 0;

      trackedSections.forEach((section, index) => {
        if (section.offsetTop <= scrollPos) {
          activeIndex = index;
        }
      });

      dotButtons.forEach((btn, index) => {
        btn.classList.toggle("is-active", index === activeIndex);
      });
    };

    window.addEventListener("scroll", updateActiveDot, { passive: true });
    updateActiveDot();
  }

  /* ==========================================================
     CURSOR GLOW (elemento de assinatura visual)
  ========================================================== */
  const cursorGlow = document.getElementById("cursor-glow");
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (cursorGlow && supportsHover) {
    window.addEventListener("mousemove", (e) => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursorGlow.classList.add("is-active");
    });

    document.addEventListener("mouseleave", () => {
      cursorGlow.classList.remove("is-active");
    });
  }

  /* ==========================================================
     ROTAÇÃO DE PAPÉIS NO HERO (efeito de digitação)
  ========================================================== */
  const roleEl = document.getElementById("hero-role-text");
  const roles = ["Desenvolvimento Web", "Design de Interfaces", "Análise de Sistemas"];

  if (roleEl) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeRole = () => {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        roleEl.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
          deleting = true;
          setTimeout(typeRole, 1600);
          return;
        }
      } else {
        charIndex--;
        roleEl.textContent = current.slice(0, charIndex);

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(typeRole, deleting ? 35 : 55);
    };

    typeRole();
  }

  /* ==========================================================
     VALIDAÇÃO DO FORMULÁRIO
  ========================================================== */
  const form = document.getElementById("contact-form");
  const mensagem = document.getElementById("form-message");

  if (form && mensagem) {
    form.addEventListener("submit", function (e) {
      const nome = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const assunto = document.getElementById("subject").value.trim();
      const texto = document.getElementById("message").value.trim();

      if (!nome || !email || !assunto || !texto) {
        e.preventDefault();
        mensagem.textContent = "Preencha todos os campos.";
        mensagem.style.color = "#f87171";
        return;
      }

      mensagem.textContent = "Mensagem enviada com sucesso!";
      mensagem.style.color = "#a78bfa";
    });
  }

  /* ==========================================================
     FALLBACK DOS ÍCONES DE TECNOLOGIA
     Caso um ícone não carregue (ex.: CDN indisponível),
     substitui por um ícone genérico para não quebrar o layout.
  ========================================================== */
  document.querySelectorAll(".tech-icon img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const wrapper = img.parentElement;
        wrapper.innerHTML = '<i class="fas fa-code" aria-hidden="true"></i>';
      },
      { once: true }
    );
  });

  /* ==========================================================
     RELÓGIO EM TEMPO REAL
  ========================================================== */
  function atualizarRelogio() {
    const relogio = document.getElementById("clock");
    if (!relogio) return;

    const agora = new Date();
    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");

    relogio.textContent = `${horas}:${minutos}:${segundos}`;
  }

  atualizarRelogio();
  setInterval(atualizarRelogio, 1000);
});
