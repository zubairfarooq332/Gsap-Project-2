// LINE 1 GSAP CODE
const svg = document.getElementById("line");
const path = svg.querySelector("path");
const pathLength = path.getTotalLength();

gsap.set(path, {
  strokeDasharray: pathLength,
  strokeDashoffset: pathLength,
  opacity: 1,
});

gsap.to(path, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".navbar",
    start: "top top",
    end: "bottom top",
    scrub: 2,
  },
});
section2line1;

// Line 2
const svg2 = document.getElementById("line2");
const path2 = svg2.querySelector("path");
const pathLength2 = path2.getTotalLength();

gsap.set(path2, {
  strokeDasharray: pathLength2,
  strokeDashoffset: pathLength2,
  opacity: 1,
});

gsap.to(path2, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".line",
    start: "top -13%",
    end: "bottom bottom",
    scrub: 2,
  },
});

let mm = gsap.matchMedia();

mm.add("(min-width: 999px)", () => {
  gsap.to("body .sections", {
    x: "-100vw",
    ease: "none",
    scrollTrigger: {
      trigger: ".sections",
      start: "top -240%",
      end: "bottom top",
      scrub: true,
      pin: true,
    },
  });
});

// Section2 draw line 1
const section2svg = document.getElementById("section2line1");
const section2path1 = section2svg.querySelector("path");
const section2pathLength1 = section2path1.getTotalLength();

gsap.set(section2path1, {
  strokeDasharray: section2pathLength1,
  strokeDashoffset: section2pathLength1,
  opacity: 1,
});

gsap.to(section2path1, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen2__line-1",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});

// Section2 draw line 2
const section2svg2 = document.getElementById("section2line2");
const section2path2 = section2svg2.querySelector("path");
const section2pathLength2 = section2path2.getTotalLength();

gsap.set(section2path2, {
  strokeDasharray: section2pathLength2,
  strokeDashoffset: section2pathLength2,
  opacity: 1,
});

gsap.to(section2path2, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen2__line-2",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});

const section3svg1 = document.getElementById("section3line1");
const section3paths1 = section3svg1.querySelectorAll("path");

section3paths1.forEach((path) => {
  const length = path.getTotalLength();

  gsap.set(path, {
    strokeDasharray: length,
    strokeDashoffset: length,
    opacity: 1,
  });

  gsap.to(path, {
    strokeDashoffset: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".screen3__line-1",
      start: "top -20%",
      end: "bottom -120%",
      scrub: 2,
    },
  });
});

// Section4 animation

const section4svg1 = document.getElementById("section4line1");
const section4path1 = section4svg1.querySelector("path");
const section4pathLength1 = section4path1.getTotalLength();

gsap.set(section4path1, {
  strokeDasharray: section4pathLength1,
  strokeDashoffset: section4pathLength1,
  opacity: 1,
});

gsap.to(section4path1, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen4__line-1",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});

const section4svg2 = document.getElementById("section4line2");
const section4path2 = section4svg2.querySelector("path");
const section4pathLength2 = section4path2.getTotalLength();

gsap.set(section4path2, {
  strokeDasharray: section4pathLength2,
  strokeDashoffset: section4pathLength2,
  opacity: 1,
});

gsap.to(section4path2, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen4__line-2",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});

// Section5

const section5svg1 = document.getElementById("section5line1");
const section5path1 = section5svg1.querySelector("path");
const section5pathLength1 = section5path1.getTotalLength();

gsap.set(section5path1, {
  strokeDasharray: section5pathLength1,
  strokeDashoffset: section5pathLength1,
  opacity: 1,
});

gsap.to(section5path1, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen5__line-1",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});

gsap.set("#opacity", { opacity: 0 });

gsap.to("#opacity", {
  opacity: 1,
  ease: "none", // scrub ke sath smooth
  scrollTrigger: {
    trigger: ".screen5__description4", // SVG element
    start: "top 130%", // jab viewport ka 80% reach ho
    end: "top 50%", // jab 50% reach ho
    scrub: true, // scrub enable
  },
});

const section6svg1 = document.getElementById("section6line1");
const section6path1 = section6svg1.querySelector("path");
const section6pathLength1 = section6path1.getTotalLength();

gsap.set(section6path1, {
  strokeDasharray: section6pathLength1,
  strokeDashoffset: section6pathLength1,
  opacity: 1,
});

gsap.to(section6path1, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen6__line-1",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});

const section7svg1 = document.getElementById("section7line1");
const section7path1 = section7svg1.querySelector("path");
const section7pathLength1 = section7path1.getTotalLength();

gsap.set(section7path1, {
  strokeDasharray: section7pathLength1,
  strokeDashoffset: section7pathLength1,
  opacity: 1,
});

gsap.to(section7path1, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen7__line-1",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});

const section7svg2 = document.getElementById("section7line2");
const section7path2 = section7svg2.querySelector("path");
const section7pathLength2 = section7path2.getTotalLength();

gsap.set(section7path2, {
  strokeDasharray: section7pathLength2,
  strokeDashoffset: section7pathLength2,
  opacity: 1,
});

gsap.to(section7path2, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".screen7__line-2",
    start: "top center",
    end: "bottom bottom",
    scrub: 2,
  },
});
// Mobile version

// Mobile Line 1
const mobsvg = document.getElementById("mobileline1");
const mobpath = mobsvg.querySelector("path");
const mobilepathLength = mobpath.getTotalLength();

gsap.set(mobpath, {
  strokeDasharray: mobilepathLength,
  strokeDashoffset: mobilepathLength,
  opacity: 1,
});

gsap.to(mobpath, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".line",
    start: "top 10%",
    end: "bottom 10%",
    scrub: 2,
  },
});

// Mobile Line 2
const mobsvg2 = document.getElementById("mobileline2");
const mobpath2 = mobsvg2.querySelector("path");
const mobilepathLength2 = mobpath2.getTotalLength();

gsap.set(mobpath2, {
  strokeDasharray: mobilepathLength2,
  strokeDashoffset: mobilepathLength2,
  opacity: 1,
});

gsap.to(mobpath2, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero-title",
    start: "top 10%",
    end: "bottom 0%",
    scrub: 3,
  },
});

const mobsvg3 = document.getElementById("mobileline3");
const mobpath3 = mobsvg3.querySelector("line");
const mobilepathLength3 = mobpath3.getTotalLength();

gsap.set(mobpath3, {
  strokeDasharray: mobilepathLength3,
  strokeDashoffset: mobilepathLength3,
  opacity: 1,
});

gsap.to(mobpath3, {
  strokeDashoffset: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero-subtitle",
    start: "top 0%",
    end: "bottom 0%",
    scrub: 3,
  },
});
