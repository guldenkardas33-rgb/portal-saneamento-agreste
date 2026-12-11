/* ============================================
   AGRESTE SANEAMENTO — SCRIPTS DE INTERATIVIDADE
   ============================================ */

(function () {
    'use strict';

    /* --------------------------------------------------
       1. HEADER — EFEITO AO ROLAR
       -------------------------------------------------- */
    const header = document.getElementById('header');
    let lastScroll = 0;

    function handleHeaderScroll() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    /* --------------------------------------------------
       2. MENU MOBILE — TOGGLE
       -------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const menuList = document.getElementById('menuList');

    if (menuToggle && menuList) {
        menuToggle.addEventListener('click', function () {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            menuList.classList.toggle('aberto');
            this.setAttribute('aria-label', isExpanded ? 'Abrir menu' : 'Fechar menu');
        });

        // Fecha o menu ao clicar em um link
        menuList.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuList.classList.remove('aberto');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            });
        });

        // Fecha o menu ao clicar fora
        document.addEventListener('click', function (e) {
            if (!menuToggle.contains(e.target) && !menuList.contains(e.target)) {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuList.classList.remove('aberto');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            }
        });
    }

    /* --------------------------------------------------
       3. NAVEGAÇÃO ATIVA — DESTAQUE CONFORME SCROLL
       -------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollPos = window.pageYOffset + 120;

        sections.forEach(function (section) {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    /* --------------------------------------------------
       4. CONTADORES ANIMADOS (HERO + INDICADORES)
       -------------------------------------------------- */
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 1800;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Easing: easeOutQuart
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.round(eased * target);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    document.querySelectorAll('[data-count]').forEach(function (counter) {
        counterObserver.observe(counter);
    });

    /* --------------------------------------------------
       5. ANIMAÇÃO DE REVELAÇÃO AO SCROLL
       -------------------------------------------------- */
    const revealElements = document.querySelectorAll(
        '.sobre-card, .servico-card, .premio-card, .indicador-card, .info-block'
    );

    revealElements.forEach(function (el) {
        el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
        revealObserver.observe(el);
    });

    /* --------------------------------------------------
       6. FORMULÁRIO DE CONTATO — VALIDAÇÃO E FEEDBACK
       -------------------------------------------------- */
    const form = document.getElementById('contatoForm');
    const feedback = document.getElementById('formFeedback');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const assunto = document.getElementById('assunto').value;
            const mensagem = document.getElementById('mensagem').value.trim();

            // Reset
            feedback.textContent = '';
            feedback.className = 'form-feedback';

            // Validações
            if (!nome || nome.length < 3) {
                feedback.textContent = 'Por favor, informe seu nome completo.';
                feedback.classList.add('erro');
                document.getElementById('nome').focus();
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                feedback.textContent = 'Por favor, informe um e-mail válido.';
                feedback.classList.add('erro');
                document.getElementById('email').focus();
                return;
            }

            if (!assunto) {
                feedback.textContent = 'Por favor, selecione um assunto.';
                feedback.classList.add('erro');
                document.getElementById('assunto').focus();
                return;
            }

            if (!mensagem || mensagem.length < 10) {
                feedback.textContent = 'Por favor, escreva uma mensagem com pelo menos 10 caracteres.';
                feedback.classList.add('erro');
                document.getElementById('mensagem').focus();
                return;
            }

            // Simulação de envio (em produção, conectar a um backend/API)
            const btn = form.querySelector('button[type="submit"]');
            const btnOriginal = btn.innerHTML;
            btn.innerHTML = '<span>Enviando...</span>';
            btn.disabled = true;

            setTimeout(function () {
                feedback.textContent = 'Mensagem enviada com sucesso! Retornaremos em breve.';
                feedback.classList.add('sucesso');
                form.reset();
                btn.innerHTML = btnOriginal;
                btn.disabled = false;
            }, 1200);
        });
    }

    /* --------------------------------------------------
       7. SCROLL SUAVE PARA LINKS INTERNOS (FALLBACK)
       -------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 72;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* --------------------------------------------------
       8. EFEITO PARALLAX SUAVE NO HERO (OPCIONAL)
       -------------------------------------------------- */
    const hero = document.querySelector('.hero');
    if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener(
            'scroll',
            function () {
                const scrolled = window.pageYOffset;
                if (scrolled < window.innerHeight) {
                    hero.style.backgroundPositionY = scrolled * 0.3 + 'px';
                }
            },
            { passive: true }
        );
    }

    /* --------------------------------------------------
       9. ANO ATUAL NO FOOTER (DINÂMICO)
       -------------------------------------------------- */
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2026', currentYear);
    }

})();
