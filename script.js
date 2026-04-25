// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Integrate GSAP with Lenis
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Loading Sequence
const tl = gsap.timeline();

// Dummy loader progress
let progress = { val: 0 };
gsap.to(progress, {
    val: 100,
    duration: 1.5,
    ease: "power2.inOut",
    onUpdate: () => {
        const loaderProgress = document.querySelector('.loader-progress');
        if(loaderProgress) loaderProgress.innerHTML = Math.round(progress.val);
    }
});

tl.to('.loader', {
    yPercent: -100,
    duration: 1,
    ease: "expo.inOut",
    delay: 1.5
})
.from('.hero-subtitle, .hero-bio, .y2k-badge', {
    y: 20,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
}, "-=0.5")
.from('.hero-title', {
    y: 50,
    opacity: 0,
    duration: 1.2,
    stagger: 0.1,
    ease: "expo.out"
}, "-=0.8")
.from('.navbar', {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
}, "-=1");

// Fade in elements
const fadeElements = document.querySelectorAll('[data-fade]');
fadeElements.forEach(el => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// Staggered lists
const staggerContainers = document.querySelectorAll('[data-stagger]');
staggerContainers.forEach(container => {
    gsap.from(container.children, {
        scrollTrigger: {
            trigger: container,
            start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
    });
});
