document.addEventListener('DOMContentLoaded', () => {

    /* 1. Loading */
    const overlay = document.querySelector('.loading-overlay');
    if(overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 500);
    }

    /* 2. Fade Up Animation */
    const targets = document.querySelectorAll('.fade-up, .fade-text, .reveal-trigger, .rec-card, .benefit-card, .section-title-wrap, .student-card, .soft-bloom');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    targets.forEach(el => observer.observe(el));

    /* 3. FAQ Accordion */
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        if (!trigger.hasAttribute('aria-expanded')) {
            trigger.setAttribute('aria-expanded', 'false');
        }

        const content = trigger.nextElementSibling;

        trigger.addEventListener('click', () => {
            const isOpen = trigger.classList.toggle('is-open');
            trigger.setAttribute('aria-expanded', String(isOpen));

            if (isOpen) {
                content.style.height = content.scrollHeight + 'px';
                const onEnd = () => {
                    content.style.height = 'auto';
                    content.removeEventListener('transitionend', onEnd);
                };
                content.addEventListener('transitionend', onEnd, { once: true });
            } else {
                content.style.height = content.scrollHeight + 'px';
                requestAnimationFrame(() => {
                    content.style.height = '0';
                });
            }
        });
    });

    /* 4. Smooth Scroll */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* 5. Sticky Footer Control */
    const stickyFooter = document.querySelector('.sticky-footer');
    const targetSection = document.querySelector('#line-section');

    if(stickyFooter) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            
            // FVを過ぎたか(300px)
            const isPastHero = scrollY > 300;
            
            // CTAセクション（targetSection）が画面内に入ってきたら、スティッキーフッターを隠すかどうか
            // もしtargetSectionが存在すれば、その位置を計算
            let isTargetVisible = false;
            if (targetSection) {
                const targetRect = targetSection.getBoundingClientRect();
                isTargetVisible = targetRect.top < (windowHeight - 50);
            }

            // FVを過ぎていて、かつCTAエリアに達していなければ表示
            if (isPastHero && !isTargetVisible) {
                stickyFooter.classList.add('is-visible');
            } else {
                stickyFooter.classList.remove('is-visible');
            }
        });
    }
});