import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const mm = gsap.matchMedia();

export const initializeAnimation = () => {
    OpacityAnimation();
    SplitContentAnimation();
    ClickToScrollAnimation();
}

export const OpacityAnimation = () => {
    gsap.utils.toArray(".opacity-animation").forEach((el: any) => {
        const delay = parseFloat(el.dataset.delay || "0");

        gsap.fromTo(
            el,
            { opacity: 0, filter: "blur(10px)" },
            {
                opacity: 1,
                filter: "blur(0px)",
                delay,
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    end: "bottom 10%",
                    toggleActions: "play reverse play reverse",
                },
                duration: 0.5,
                ease: "power2.out",
            }
        )
    });
}

export const SplitContentAnimation = () => {
    mm.add({
        all: "(min-width: 0px)",
        sm: "(min-width: 640px)",
        md: "(min-width: 768px)",
        lg: "(min-width: 1024px)",
    }, (context) => {
        let { sm } = context.conditions as any;

        let splitContentX = 0.2;
        let splitContentC = 0.6;
  
        if (sm) {
          splitContentX = 0.3;
          splitContentC = 0.4;
        }

        gsap.utils.toArray(".split-content-image").forEach((el: any) => {
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                } 
            });
    
            tl.fromTo(el, { x: -400 }, { x: 0, ease: "none", duration: splitContentX })
                .to(el, { x: 0, ease: "none", duration: splitContentC })
                .to(el, { x: -400, ease: "none", duration: splitContentX });
        });
    
        gsap.utils.toArray(".split-content-text").forEach((el: any) => {
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
    
            tl.fromTo(el, { x: 400 }, { x: 0, ease: "none", duration: splitContentX })
                .to(el, { x: 0, ease: "none", duration: splitContentC })
                .to(el, { x: 400, ease: "none", duration: splitContentX });
        });
    });
}

export const ClickToScrollAnimation = () => {
    const scrollToTop = document.querySelectorAll(".scroll-to-top");
    const navLinks = document.querySelectorAll(".nav-link");

    scrollToTop.forEach((el) => {
        el.addEventListener("click", (e) => {
            const href = el.getAttribute("href");

            if (href === window.location.pathname) {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                });
            }
        });
    });

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const hash = link.getAttribute("href");
            if (!hash || !hash.startsWith("#")) return;

            e.preventDefault();
            const target = document.querySelector(hash);
            if (target) {
                const y = target.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top: y, behavior: "smooth" });
            }
        });
    });
}