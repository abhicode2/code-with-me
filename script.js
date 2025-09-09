// Loader Animation
import { animate, stagger } from "https://cdn.jsdelivr.net/npm/motion@12.15.0/+esm";

const segments = document.querySelectorAll(".segment");
const loaderWrapper = document.querySelector(".loader-wrapper");

const numSegments = segments.length;
const offset = 0.09;
const duration = numSegments * offset;

// Start loader animation
animate(
    segments,
    { opacity: [0, 1, 0] },
    {
        offset: [0, 0.1, 1],
        duration,
        delay: stagger(offset, { startDelay: -duration }),
        repeat: Infinity,
    }
);

// Hide loader after 3 seconds
setTimeout(() => {
    loaderWrapper.classList.add("hide");
    // Remove loader from DOM after fade out animation
    setTimeout(() => {
        loaderWrapper.remove();
    }, 300);
}, 3000);