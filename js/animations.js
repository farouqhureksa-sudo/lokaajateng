import {
    animate,
    hover,
    inView,
    stagger
} from "https://cdn.jsdelivr.net/npm/motion@14.14.0/+esm";

// ==================================
// 1. MENGAMBIL LIBRARY
// ==================================

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const Lenis = window.Lenis;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==================================
// 2. LENIS SMOOTH SCROLL
// ==================================

if (gsap && ScrollTrigger && Lenis) {

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
        autoRaf: false,
        duration: 1.15,
        smoothWheel: true,
        anchors: true,
        respectReducedMotion: true
    });

    // Sinkronisasi Lenis dan ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Lenis berjalan melalui GSAP ticker
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Agar dapat diakses untuk debugging
    window.lenis = lenis;


    // ==================================
    // 3. GSAP SCROLL ANIMATIONS
    // ==================================

    if (!reducedMotion) {

        // Memisahkan judul menjadi beberapa kata
        function splitWords(element) {

            const walker = document.createTreeWalker(
                element,
                NodeFilter.SHOW_TEXT
            );

            const textNodes = [];

            while (walker.nextNode()) {
                textNodes.push(walker.currentNode);
            }

            textNodes.forEach(node => {

                const parts =
                    node.textContent.match(/\s+|[^\s]+/g) || [];

                const fragment = document.createDocumentFragment();

                parts.forEach(part => {

                    if (/^\s+$/.test(part)) {

                        fragment.appendChild(
                            document.createTextNode(part)
                        );

                    } else {

                        const span = document.createElement("span");

                        span.className = "word";
                        span.textContent = part;

                        fragment.appendChild(span);
                    }
                });

                node.replaceWith(fragment);
            });

            return element.querySelectorAll(".word");
        }


        // Judul muncul per kata saat di-scroll
        document.querySelectorAll("[data-word-reveal]")
            .forEach(heading => {

                const words = splitWords(heading);

                gsap.from(words, {

                    y: 40,
                    opacity: 0,
                    rotateX: -35,

                    duration: 0.8,
                    stagger: 0.08,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: heading,
                        start: "top 86%",
                        toggleActions: "play none none reverse"
                    }
                });
            });


        // Animasi elemen biasa saat masuk layar
        gsap.utils.toArray("[data-gsap-reveal]")
            .forEach(element => {

                gsap.from(element, {

                    y: 30,
                    opacity: 0,

                    duration: 0.8,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    }
                });
            });


        // Hero background parallax
        const hero = document.querySelector(".hero");

        if (hero) {

            gsap.to(hero, {

                backgroundPositionY: "75%",
                ease: "none",

                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        }


        // Scroll progress bar
        const progress = document.querySelector("#scroll-progress");

        if (progress) {

            gsap.to(progress, {

                scaleX: 1,
                ease: "none",

                scrollTrigger: {
                    trigger: document.documentElement,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0.15
                }
            });
        }
    }

    // Menghitung ulang posisi animasi setelah gambar dimuat
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });
}


// ==================================
// 4. MOTION CARD ANIMATION
// ==================================

if (!reducedMotion) {

    // Animasi kartu baru dengan stagger
    function animateNewCards(container) {

        const cards = [
            ...container.querySelectorAll(
                ".wisata-card:not([data-card-animated])"
            )
        ];

        if (!cards.length) return;

        cards.forEach(card => {
            card.dataset.cardAnimated = "true";
        });

        animate(cards, {
            opacity: [0, 1],
            y: [35, 0],
            scale: [0.97, 1]
        }, {
            duration: 0.7,
            delay: stagger(0.09),
            ease: [0.22, 1, 0.36, 1]
        });
    }

    // Daftarkan interaksi hover kartu
    function bindCardHover(container = document) {

        const cards = container.querySelectorAll(
            ".wisata-card:not([data-hover-bound])"
        );

        cards.forEach(element => {

            element.dataset.hoverBound = "true";

            hover(element, () => {

                const image = element.querySelector("img");

                const animation = animate(element, {
                    y: -8,
                    scale: 1.015
                }, {
                    type: "spring",
                    stiffness: 300,
                    damping: 24
                });

                if (image) {
                    animate(image, {
                        scale: 1.07
                    }, {
                        duration: 0.4
                    });
                }

                return () => {

                    animation.stop();

                    animate(element, {
                        y: 0,
                        scale: 1
                    }, {
                        duration: 0.3
                    });

                    if (image) {
                        animate(image, {
                            scale: 1
                        }, {
                            duration: 0.3
                        });
                    }
                };
            });
        });
    }

    // Jalankan animasi untuk kartu pertama
    document.querySelectorAll(".wisata-container")
        .forEach(container => {

            inView(container, () => {
                animateNewCards(container);
            });

            bindCardHover(container);

            // Amati kartu yang dibuat ulang oleh fitur search
            const observer = new MutationObserver(() => {
                animateNewCards(container);
                bindCardHover(container);
            });

            observer.observe(container, {
                childList: true
            });
        });
}


console.log("LOKAJATENG animations initialized.");
