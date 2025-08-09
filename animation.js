        gsap.registerPlugin(ScrollTrigger);

        document.addEventListener("DOMContentLoaded", function() {
            gsap.from(".gsap-hero-title", { duration: 1, y: 50, opacity: 0, ease: "power3.out" });
            gsap.from(".gsap-hero-text", { duration: 1, y: 50, opacity: 0, ease: "power3.out", delay: 0.3 });
            gsap.from(".gsap-hero-buttons", { duration: 1, y: 50, opacity: 0, ease: "power3.out", delay: 0.6 });
            gsap.from(".gsap-hero-image", { duration: 1, x: 100, opacity: 0, ease: "power3.out", delay: 0.9 });

            gsap.utils.toArray('.section-heading').forEach(heading => {
                gsap.from(heading, {
                    scrollTrigger: {
                        trigger: heading,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                });
            });

            gsap.utils.toArray('.gsap-feature-item').forEach((item, i) => {
                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: "top 90%",
                        toggleActions: "play none none reverse",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    delay: i * 0.1
                });
            });

            gsap.from(".gsap-connection-text", {
                scrollTrigger: {
                    trigger: ".connection-showcase",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
                x: -100,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            });
            gsap.from(".gsap-connection-images", {
                scrollTrigger: {
                    trigger: ".connection-showcase",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
                x: 100,
                opacity: 0,
                duration: 1,
                ease: "power2.out",
                delay: 0.3
            });

            gsap.utils.toArray('.gsap-install-step').forEach((step, i) => {
                gsap.from(step, {
                    scrollTrigger: {
                        trigger: step,
                        start: "top 90%",
                        toggleActions: "play none none reverse",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    delay: i * 0.15
                });
            });

            gsap.from(".gsap-cta-content", {
                scrollTrigger: {
                    trigger: ".cta-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            });
            gsap.from(".gsap-cta-image", {
                scrollTrigger: {
                    trigger: ".cta-section",
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
                scale: 0.8,
                opacity: 0,
                duration: 1,
                ease: "back.out(1.7)",
                delay: 0.3
            });

            gsap.utils.toArray('.gsap-testimonial-card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        toggleActions: "play none none reverse",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    delay: i * 0.1
                });
            });

            gsap.from(".gsap-footer-heading", {
                scrollTrigger: {
                    trigger: "footer",
                    start: "top 90%",
                    toggleActions: "play none none reverse",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            });
            gsap.from(".gsap-footer-buttons", {
                scrollTrigger: {
                    trigger: "footer",
                    start: "top 90%",
                    toggleActions: "play none none reverse",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.2
            });
            gsap.from(".footer-images img", {
                scrollTrigger: {
                    trigger: "footer",
                    start: "top 90%",
                    toggleActions: "play none none reverse",
                },
                scale: 0.8,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.7)",
                stagger: 0.2,
                delay: 0.4
            });

            gsap.utils.toArray('.feature-item').forEach(item => {
                item.addEventListener('mouseenter', () => {
                    gsap.to(item, { scale: 1.03, duration: 0.3, ease: "power2.out" });
                });
                item.addEventListener('mouseleave', () => {
                    gsap.to(item, { scale: 1, duration: 0.3, ease: "power2.out" });
                });
            });

            gsap.utils.toArray('.install-step').forEach(step => {
                step.addEventListener('mouseenter', () => {
                    gsap.to(step, { backgroundColor: '#FF4D4D', color: 'white', duration: 0.3 });
                    gsap.to(step.querySelector('span'), { color: 'white', duration: 0.3 });
                    gsap.to(step.querySelector('h3'), { color: 'white', duration: 0.3 });
                    gsap.to(step.querySelector('p'), { color: 'white', duration: 0.3 });
                });
                step.addEventListener('mouseleave', () => {
                    gsap.to(step, { backgroundColor: '#ffffff', color: '#333', duration: 0.3 });
                    gsap.to(step.querySelector('span'), { color: '#FF4D4D', duration: 0.3 });
                    gsap.to(step.querySelector('h3'), { color: '#333', duration: 0.3 });
                    gsap.to(step.querySelector('p'), { color: '#6b7280', duration: 0.3 }); 
                });
            });

            gsap.utils.toArray('.testimonial-card').forEach(card => {
                card.addEventListener('mouseenter', () => {
                    gsap.to(card, { y: -5, duration: 0.3, ease: "power2.out" });
                });
                card.addEventListener('mouseleave', () => {
                    gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
                });
            });
        });