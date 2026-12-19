const { useState, useEffect, useRef } = React,
  html = htm.bind(React.createElement);
const BAT =
  "M27 24a23 23 0 1 0 46 0a23 23 0 1 0 -46 0Z M33 24a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z M50 12L60 29H40Z";
const Emblem = ({ w = 64 }) =>
  html`<svg class="emb" width=${w} viewBox="0 0 100 48"><path fill-rule="evenodd" d=${BAT} fill="#9fe6ff"/></svg>`;
const PHOTO = "ID.webp";
const LOGO_U = "DOrSU.webp";
const LOGO_B = "Badas.webp";
const LOGO_E = "Belsonda.webp";
const IMG_A1 = "PSITS Region XI.webp";
const IMG_A2 = "SIGALAKAS.webp";
const IMG_ABOUT = "Aboutme.webp";
const IMG_IRON = "Rider.webp"; // shown when you hover or drag on the About photo
// TODO: paste your real profile URLs between the quotes (leave "" to hide gracefully).
// Single source of truth: the nav icons AND the contact links both read from here.
const LINKS = { github: "", linkedin: "", facebook: "https://www.facebook.com/nx.adiiee" };
// TODO: put your CV file in this folder (e.g. "Cabuenas-CV.pdf") and set it here.
// Leave "" to hide the Download CV buttons.
const CV_URL = "";
// TODO: once the site is deployed, point the QR code on the ID card at the site URL
// (e.g. "https://your-domain.example") instead of your email address.
const QR_LINK = "mailto:adriannerodjem@gmail.com";
const NAME = "Adrianne Rodjem P. Cabueñas";
const NAVSECS = [
  "Home",
  "About",
  "Projects",
  "Education",
  "Achievements",
  "Skills",
  "Contact",
];

function FX() {
  const c = useRef();
  useEffect(() => {
    const x = c.current.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W,
      H,
      raf,
      flash = 0;
    const rs = () => {
      W = c.current.width = innerWidth;
      H = c.current.height = innerHeight;
    };
    rs();
    addEventListener("resize", rs);
    const drops = [...Array(0)].map(() => ({
      x: Math.random() * W,
      y: Math.random() * H,
      l: 10 + Math.random() * 14,
      v: 12 + Math.random() * 10,
    }));
    const bats = [...Array(30)].map(() => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: 1 + Math.random() * 2.5,
      v: 0.4 + Math.random() * 1.2,
      p: Math.random() * 6,
      c: Math.random() < 0.7 ? 0 : 1,
    }));
    let t = 0;
    const lt = reduce
      ? null
      : setInterval(() => {
          if (!document.hidden && Math.random() < 0.5) {
            flash = 1;
          }
        }, 7000);
    const draw = () => {
      t += 0.1;
      x.clearRect(0, 0, W, H);
      if (flash > 0) {
        x.fillStyle = `rgba(120,200,255,${flash * 0.12})`;
        x.fillRect(0, 0, W, H);
        flash -= 0.04;
      }
      x.strokeStyle = "rgba(200,200,215,.22)";
      x.lineWidth = 1;
      x.beginPath();
      drops.forEach((d) => {
        x.moveTo(d.x, d.y);
        x.lineTo(d.x - 2, d.y + d.l);
        d.y += d.v;
        d.x -= 0.6;
        if (d.y > H) {
          d.y = -20;
          d.x = Math.random() * W;
        }
      });
      x.stroke();
      bats.forEach((b) => {
        b.y -= b.v;
        b.x += Math.sin(t + b.p) * 0.6;
        if (b.y < -10) {
          b.y = H + 10;
          b.x = Math.random() * W;
        }
        x.fillStyle =
          (b.c
            ? "rgba(127,220,255,"
            : "rgba(255," + ((150 + b.s * 25) | 0) + ",50,") +
          (0.35 + 0.25 * Math.sin(t * 2 + b.p)) +
          ")";
        x.beginPath();
        x.arc(b.x, b.y, b.s, 0, 6.3);
        x.fill();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    // stop burning battery when the tab is in the background
    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!reduce && !raf) {
        draw();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(lt);
      removeEventListener("resize", rs);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return html`<canvas id="fx" ref=${c} aria-hidden="true"/>`;
}

function Nav({ act, intro }) {
  const brandHidden = !!intro;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") return setOpen(false);
      trapFocus(e, document.querySelector(".main-nav"));
    };
    const mq = matchMedia("(min-width: 821px)");
    const closeOnDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // page content behind the open menu shouldn't be tabbable
    const bg = [document.querySelector("main"), document.querySelector("footer")];
    bg.forEach((el) => el && (el.inert = true));
    addEventListener("keydown", key);
    mq.addEventListener("change", closeOnDesktop);
    const first = document.querySelector("#primary-links a");
    if (first) first.focus();
    return () => {
      removeEventListener("keydown", key);
      mq.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = prevOverflow;
      bg.forEach((el) => el && (el.inert = false));
      // if focus was inside the closing menu, hand it back to the toggle
      const active = document.activeElement;
      const links = document.getElementById("primary-links");
      if (links && active && (links === active || links.contains(active))) {
        const tg = document.querySelector(".nav-toggle");
        if (tg) tg.focus();
      }
    };
  }, [open]);
  const githubIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.78 2.71 1.27 3.37.97.1-.75.4-1.27.73-1.56-2.57-.29-5.27-1.29-5.27-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.16 1.19A10.9 10.9 0 0 1 12 6.04c.98 0 1.95.13 2.87.39 2.19-1.5 3.16-1.19 3.16-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.84 1.19 3.11 0 4.45-2.71 5.43-5.29 5.72.42.36.79 1.07.79 2.16v3.25c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"/></svg>`;
  const linkedinIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.35 7.1A2.1 2.1 0 1 0 5.35 2.9a2.1 2.1 0 0 0 0 4.2ZM3.55 21h3.6V9.2h-3.6V21Zm5.75 0h3.6v-6.57c0-1.73.33-3.4 2.47-3.4 2.11 0 2.14 1.98 2.14 3.51V21h3.6v-7.28c0-3.58-.77-6.33-4.95-6.33-2.01 0-3.36 1.1-3.91 2.14h-.05V9.2H9.3V21Z"/></svg>`;
  const githubVisible = LINKS.github !== '';
  const linkedinVisible = LINKS.linkedin !== '';
  return html`<nav class='main-nav' aria-label='Primary'>
    <a class='brand' href='#home' aria-label='adie home' onClick=${() => setOpen(false)} style=${brandHidden ? {opacity:0,transition:'none'} : {opacity:1,transition:'opacity .35s ease'}}><b class='lt'>${'<'}<span>adie</span>${'>'}</b></a>
    <div class=${'links2' + (open ? ' open' : '')} id='primary-links'>
      ${NAVSECS.map(s=>html`<a key=${s} href=${'#'+s.toLowerCase()} class=${act===s.toLowerCase()?'act':''} aria-current=${act===s.toLowerCase()?'page':undefined} onClick=${() => setOpen(false)}>${s}</a>`)}
    </div>
    <div class='nav-socials'>
      ${githubVisible?html`<a class='nav-social' href=${LINKS.github} target='_blank' rel='noopener noreferrer' aria-label='GitHub profile' title='GitHub'>${githubIcon}</a>`:null}
      ${linkedinVisible?html`<a class='nav-social' href=${LINKS.linkedin} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn profile' title='LinkedIn'>${linkedinIcon}</a>`:null}
      <a class='nav-social' href='#music' aria-label='Music' title='Music'><svg viewBox='0 0 24 24' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 18V5l12-2v13'/><circle cx='6' cy='18' r='3'/><circle cx='18' cy='16' r='3'/></svg></a>
    </div>
    <button class='nav-toggle' type='button' aria-expanded=${open} aria-controls='primary-links' aria-label=${open ? 'Close navigation menu' : 'Open navigation menu'} onClick=${() => setOpen((o) => !o)}><span/><span/><span/></button>
  </nav>`;
}

const QR = ({ text }) => {
  const r = useRef();
  useEffect(() => {
    r.current.innerHTML = "";
    if (window.QRCode)
      new QRCode(r.current, {
        text,
        width: 190,
        height: 190,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.M,
      });
  }, [text]);
  return html`<div class="qrw" ref=${r} role='img' aria-label=${'QR code linking to ' + text} title=${text}/>`;
};

function IDCard() {
  const [rot, setR] = useState({ x: 0, y: 0 }),
    [flip, setF] = useState(false),
    [drag, setD] = useState(false),
    st = useRef(null),
    moved = useRef(false);
  const down = (e) => {
    st.current = { x: e.clientX, y: e.clientY, r: { ...rot } };
    moved.current = false;
    setD(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (st.current) {
      const dx = e.clientX - st.current.x,
        dy = e.clientY - st.current.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) moved.current = true;
      setR({
        y: st.current.r.y + dx * 0.5,
        x: Math.max(-40, Math.min(40, st.current.r.x - dy * 0.4)),
      });
    } else if (e.pointerType === "mouse") {
      const b = e.currentTarget.getBoundingClientRect();
      setR((r) => ({
        x: -((e.clientY - b.top) / b.height - 0.5) * 22,
        y: ((e.clientX - b.left) / b.width - 0.5) * 26 + (flip ? 180 : 0),
      }));
    }
  };
  const up = () => {
    st.current = null;
    setD(false);
    if (!moved.current) {
      setF((f) => {
        const n = !f;
        setR({ x: 0, y: n ? 180 : 0 });
        return n;
      });
    } else setR((r) => ({ x: 0, y: Math.round(r.y / 180) * 180 }));
  };
  const cancel = () => {
    // browser took over the gesture (e.g. touch scroll) — release cleanly
    st.current = null;
    setD(false);
    setR({ x: 0, y: flip ? 180 : 0 });
  };
  const leave = () => {
    if (!st.current) setR((r) => ({ x: 0, y: flip ? 180 : 0 }));
  };
  const flipKey = () => {
    setF((f) => {
      const n = !f;
      setR({ x: 0, y: n ? 180 : 0 });
      return n;
    });
  };
  const key = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      flipKey();
    }
  };
  return html`<div class="stage"><div>
  <div class=${"card3"+(drag?" drag":"")} style=${{transform:`rotateX(${rot.x}deg) rotateY(${rot.y}deg)`}} tabIndex=${0} role="button" aria-pressed=${flip} aria-label="ID card. Press Enter or Space to flip, or drag with a pointer to rotate." onKeyDown=${key} onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${cancel} onPointerLeave=${leave}>
   <div class="strap"><span>${(NAME+"  ·  ").repeat(14)}</span></div>
   <div class="face cr"><div class="holo"/><div class="cb-slot"/>
    <div class="cr-tag">3RD YEAR</div>
    <img class="cr-logo" src=${LOGO_U} alt="DOrSU"/>
    <div class="cr-big">DEVELOPER</div>
    <div class="cr-pf"><img src=${PHOTO} alt=${NAME}/></div>
    <div class="cr-vt">INFORMATION TECHNOLOGY</div>
    <div class="cr-name">${NAME.toUpperCase()}</div>
    <div class="cr-foot"><span>PORTFOLIO</span><small>Code it. Ship it.</small></div><div class="glass-cover"/>
   </div>
   <div class="face bk cr cb">
    <div class="cb-stripe"/>
    <div class="cb-slot"/><div class="cb-scan"><b>SCAN HERE</b><i/></div><div class="cb-school"><b>DAVAO ORIENTAL</b><span>STATE UNIVERSITY</span></div><div class="cb-corner"/>
    
    <div class="cb-box"><h4>CONNECT WITH ME</h4><${QR} text=${QR_LINK}/></div>
    <div class="cb-vt"><span>BS INFORMATION TECHNOLOGY</span></div>
    <div class="cb-name"><b>${NAME}</b><small>IT Student · Developer</small></div>
   </div>
   <div class="metal"><div class="body"/><div class="ring"/></div>
  </div><div class="hint">DRAG TO ROTATE · TAP TO FLIP</div></div></div>`;
}

function Hero() {
  return html`<section id="home"><div class="giant" aria-hidden="true">${NAME.split(" ")[0].toUpperCase()}</div>
 <div class="hl"><h1 class="nmh">${NAME.split(" ").slice(1).join(" ")}</h1><div class="loc">MATI CITY, PHILIPPINES</div>
  <div class="avail"><span class="dot" aria-hidden="true"></span>Open to internships & freelance work</div>
  <p class="intro"><b>IT Student, Developer & Creative Thinker.</b> Building clean, fast and powerful web experiences, engineered like a suit of armor.</p>
  <div class="cta"><a class="btn p" href="#projects">EXPLORE MY WORK</a><a class="btn" href="#contact">CONTACT ME</a>${CV_URL?html`<a class="btn" href=${CV_URL} download>DOWNLOAD CV</a>`:null}</div></div>
  <${IDCard}/>
  </section>`;
}

const Sec = ({ i, t, s, children }) =>
  html`<section id=${i}><h2 class="sec-t rv"><small>${s}</small>${t}</h2>${children}</section>`;

const Reveal = () => {
  const r = useRef();
  const set = (e, rad) => {
    const b = r.current.getBoundingClientRect(),
      s = r.current.style;
    s.setProperty("--rx", e.clientX - b.left + "px");
    s.setProperty("--ry", e.clientY - b.top + "px");
    s.setProperty("--rr", rad);
  };
  return html`<div class="rvl" ref=${r} onPointerMove=${(e) => set(e,"95px")} onPointerDown=${(e) => set(e,"95px")} onPointerLeave=${() => r.current.style.setProperty("--rr","0px")}>
  <img class="base" src=${IMG_ABOUT} alt=${NAME} loading="lazy" decoding="async"/><img class="iron" src=${IMG_IRON} alt="" aria-hidden="true" loading="lazy" decoding="async"/><div class="rglow"/></div>`;
};

const About = () =>
  html`<section id="about" class="abt"><div class="ghost" aria-hidden="true">ABOUT ME</div><div class="abg"><div class="abl rv"><h2 class="hi2">Hi, I'm</h2><h2 class="nm3">${NAME.replace(" P. "," P.\u00a0").split(" ").map(w=>html`<span key=${w}>${w}</span>`)}</h2><a class="btn p ic" href="#contact"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg> Contact Me</a></div><div class="abp rv"><${Reveal}/></div><div class="abr rv"><p>I'm a <b>third-year BSIT student</b> at Davao Oriental State University, building full-stack web applications with a focus on performance, clarity, and polished user experiences. I've developed projects ranging from React-based dealer management dashboards to PHP and MySQL systems, and I enjoy turning complex requirements into interfaces that are fast, intuitive, and engaging.</p><p>I'm currently deepening my skills in <b>React, PHP, MySQL, and Laravel</b>. I'm also seeking an internship where I can contribute to real-world projects, develop production-quality code, and learn from experienced developers.</p><a class="btn ic" href="#projects"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/></svg> View Projects</a>${CV_URL?html`<a class="btn ic" href=${CV_URL} download style=${{marginLeft:"10px"}}>Download CV</a>`:null}</div></div></section>`;

/* Edit your projects here. [title, description, tags, GitHub link, live demo link, screenshot file, status, isVideo]
   Leave a link "" to hide its button. Order matters: strongest first. */
const PROJ = [
  {
    title: "Rider's Peak Dealer Management",
    desc: "A connected dealership workspace for unit sales, parts, service, customers and finance. A responsive React web app that keeps dealer operations in one organized place — I built and shipped the front end, deployed on Vercel.",
    tags: ["React", "Web App", "Vercel"],
    github: "",
    demo: "https://riders-peak-dealer-system.vercel.app/",
    img: "riders-peak.svg",
    status: "Live",
  },
  {
    title: "Mini System Integration: From Data to Functionality",
    desc: "A Java walkthrough of separate data and display classes wired into one working mini system — showing clean class separation, data flow and reusable components.",
    tags: ["Java", "OOP", "System Integration"],
    github: "",
    demo: "https://youtu.be/uHfgm9RezaA",
    img: "yt-project.jpg",
    status: "Video",
    video: true,
    videoId: "uHfgm9RezaA",
  },
  {
    title: "ATM Proxy Pattern Demo",
    desc: "A Java console application that simulates secure ATM withdrawals using the Proxy design pattern to control access to account operations.",
    tags: ["Java", "OOP", "Design Patterns"],
    github: "",
    demo: "",
    img: "atm-proxy.png",
    status: "Academic",
  },
  {
    title: "PIR Motion Detection",
    desc: "A motion detection setup built around an Arduino Uno and a PIR sensor — sensor wiring, trigger logic and a compact C++ sketch that reacts to movement.",
    tags: ["Arduino", "PIR", "Motion Sensor"],
    github: "",
    demo: "",
    img: "pir-motion.webp",
    status: "Hardware",
  },
  {
    title: "Snake Game on OLED",
    desc: "A playable Snake game running on a small OLED display, steered with an analog joystick — from the render loop to input handling, written in C++ for Arduino.",
    tags: ["Arduino", "OLED", "C++"],
    github: "",
    demo: "",
    img: "snake-oled.webp",
    status: "Hardware",
  },
  {
    title: "Laboratory 6: API Testing",
    desc: "A walkthrough of API testing for Laboratory 6, covering request handling, responses and test cases.",
    tags: ["API", "Testing", "Laboratory"],
    github: "",
    demo: "https://www.youtube.com/watch?v=Q6i21H2qfxw",
    img: "lab6-api-testing.jpg",
    status: "Classwork",
    video: true,
    videoId: "Q6i21H2qfxw",
  },
];

const YT_ID = "uHfgm9RezaA";
const YT_URL = "https://youtu.be/" + YT_ID;
const playIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.1v13.8c0 .7.8 1.1 1.4.7l10.2-6.9c.5-.4.5-1.1 0-1.4L9.4 4.4C8.8 4 8 4.4 8 5.1Z"/></svg>`;
const arrowIcon = (d) => html`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${d}/></svg>`;

const FOCUSABLE = 'a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])';
const trapFocus = (e, box) => {
  if (e.key !== "Tab" || !box) return;
  const els = [...box.querySelectorAll(FOCUSABLE)];
  if (!els.length) return;
  const first = els[0],
    last = els[els.length - 1];
  if (!box.contains(document.activeElement)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  } else if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
};

function Projects() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const trigger = useRef(null),
    closeBtn = useRef(null),
    dragX = useRef(null),
    dragMoved = useRef(false);
  const total = PROJ.length;
  const go = (d) => setI((p) => (p + d + total) % total);
  const cur = PROJ[i];
  const openFrom = (e) => {
    trigger.current = e.currentTarget;
    setOpen(true);
  };
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") return setOpen(false);
      trapFocus(e, document.querySelector(".vmodal"));
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // keep keyboard focus from wandering behind the dialog
    const bg = [document.querySelector("main"), document.querySelector("nav")];
    bg.forEach((el) => el && (el.inert = true));
    addEventListener("keydown", key);
    if (closeBtn.current) closeBtn.current.focus();
    return () => {
      removeEventListener("keydown", key);
      document.body.style.overflow = prevOverflow;
      bg.forEach((el) => el && (el.inert = false));
      if (trigger.current) trigger.current.focus();
    };
  }, [open]);
  const key = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };
  const down = (e) => {
    dragX.current = e.clientX;
    dragMoved.current = false;
  };
  const up = (e) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    if (Math.abs(dx) > 10) dragMoved.current = true;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };
  const modal = html`<div class="vmodal" role="dialog" aria-modal="true" aria-label=${cur.title + " video player"} onClick=${() => setOpen(false)}>
    <div class="vshell" onClick=${(e) => e.stopPropagation()}>
      <div class="vframe">
        <iframe src=${"https://www.youtube-nocookie.com/embed/" + (cur.videoId || YT_ID) + "?autoplay=1&rel=0"} title=${cur.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
      </div>
      <button ref=${closeBtn} class="vclose" type="button" aria-label="Close video" onClick=${() => setOpen(false)}>✕</button>
    </div>
  </div>`;
  return html`<${Sec} i="projects" t=${html`<span>PROJECTS</span>`} s=${null}>
    <div class="pcar rv" role="region" aria-roledescription="carousel" aria-label="Featured projects" tabIndex=${0} onKeyDown=${key}>
      <div class="pcar-stage" onPointerDown=${down} onPointerUp=${up}>
        ${PROJ.map((p, k) => {
          const cls = k === i ? "is-active" : k === (i - 1 + total) % total ? "is-prev" : k === (i + 1) % total ? "is-next" : "";
          return html`<div key=${p.title} class=${"pcar-slide " + cls} onClick=${(e) => { if (dragMoved.current) { dragMoved.current = false; return; } if (k !== i) setI(k); }} aria-hidden=${k !== i}>
            <img src=${p.img} alt=${p.title} loading="lazy" decoding="async" onError=${(e) => { e.currentTarget.style.display = "none"; const fb = e.currentTarget.parentElement.querySelector(".pcar-fallback"); if (fb) fb.style.display = "grid"; }}/>
            <div class="pcar-fallback" aria-hidden="true"><${Emblem} w=${72}/></div>
            ${p.video ? html`<button class="pcar-play" type="button" onClick=${(e) => { e.stopPropagation(); openFrom(e); }} aria-label=${"Play video: " + p.title} tabIndex=${k === i ? 0 : -1}>${playIcon}</button>` : null}
          </div>`;
        })}
      </div>
      <div class="pcar-ctrl">
        <button class="pcar-btn" type="button" onClick=${() => go(-1)} aria-label="Previous project">${arrowIcon("M15 18l-6-6 6-6")}</button>
        <div class="pcar-dots" aria-label="Choose project">
          ${PROJ.map((p, k) => html`<button key=${p.title} type="button" aria-label=${"Show " + p.title} class=${"pcar-dot" + (k === i ? " on" : "")} onClick=${() => setI(k)}/>`)}
        </div>
        <button class="pcar-btn" type="button" onClick=${() => go(1)} aria-label="Next project">${arrowIcon("M9 18l6-6-6-6")}</button>
      </div>
      <div class="pcar-info" aria-live="polite">
        ${cur.status ? html`<span class="pstatus">${cur.status}</span>` : null}
        <h3>${cur.title}</h3>
        <p>${cur.desc}</p>
        <div class="ptags">${cur.tags.map((x) => html`<span class="tag" key=${x}>${x}</span>`)}</div>
        <div class="links">
          ${cur.video ? html`<button class="btn p" type="button" onClick=${openFrom}>${playIcon} Play video</button><a class="btn" href=${cur.demo || YT_URL} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>` : null}
          ${cur.github ? html`<a class="btn" href=${cur.github} target="_blank" rel="noopener noreferrer">GitHub</a>` : null}
          ${cur.demo ? html`<a class="btn p" href=${cur.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>` : null}
          ${!cur.video && !cur.github && !cur.demo ? html`<span class="soon">Code available on request</span>` : null}
        </div>
      </div>
    </div>
    ${open ? ReactDOM.createPortal(modal, document.body) : null}
  <//>`;
}

const Edu = () =>
  html`<${Sec} i="education" t="EDUCATION" s=""><div class="edu">${[[LOGO_E,"Belsonda Elementary School","Elementary"],[LOGO_B,"Badas National High School","Junior High School and Senior High School"],[LOGO_U,"Davao Oriental State University","College (Current) · 3rd-year BSIT"]].map(([lg,n,d])=>html`<div class="glass edc rv" key=${n}><div class="lg">${lg?html`<img src=${lg} alt=${n} loading="lazy" decoding="async"/>`:html`<${Emblem} w=${48}/>`}</div><div><h3>${n}</h3><p>${d}</p></div></div>`)}</div><//>`;

const ACH = [
  [
    IMG_A1,
    "PSITS Region XI",
    "2nd Runner-Up · Bronze Medalist",
    "Bronze Medalist (2nd Runner-Up) at the PSITS Region XI Badminton Competition, proudly representing DOrSU Main Campus.",
  ],
  [
    IMG_A2,
    "SIGLAKAS 2026",
    "Men's Singles Badminton Champion",
    "Represented FACET in the SIGLAKAS 2026 Men's Singles Badminton Event and secured 1st Place. Final standings: FACET (1st), FBM (2nd), and San Isidro (3rd).",
  ],
];
const Ach = () =>
  html`<${Sec} i="achievements" t="BEYOND THE CODE" s="SPORTS & EXTRACURRICULAR"><div class="grid" style=${{gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))"}}>${ACH.map(([im,y,t,d])=>html`<div class="glass tech ach rv" key=${t}><img class="aimg" src=${im} alt=${t} loading="lazy" decoding="async"/><div class="yr">${y}</div><h3 style=${{fontSize:"1.05rem",margin:"6px 0"}}>${t}</h3><p>${d}</p></div>`)}</div><//>`;

const SKILL_ICONS = {
  HTML: "html.webp",
  CSS: "css.webp",
  JavaScript: "javascript.webp",
  React: "React.webp",
  PHP: "php_.webp",
  Laravel: "laravel.svg",
  MySQL: "mysqlworkbench.webp",
  Java: "java.webp",
  Python: "python.webp",
  "UI/UX Design": "uiux.svg",
  "Figma": "figma.webp",
  "GitHub": "GitHub.svg",
  "Problem Solving": "problem-solving.svg",
};
const SKILL_GROUPS = [
  ["Front End", "Interfaces I can ship", ["HTML", "CSS", "JavaScript", "React"]],
  ["Back End", "Server, data & logic", ["PHP", "Laravel", "MySQL"]],
  ["Languages", "Also in my toolkit", ["Java", "Python"]],
  ["Design & Tools", "How I approach the work", ["UI/UX Design", "Figma", "GitHub", "Problem Solving"]],
];
const SKILL_LABELS = { HTML: "HTML", CSS: "CSS", JavaScript: "JavaScript", React: "React", PHP: "PHP", Laravel: "Laravel", MySQL: "MySQL", Java: "Java", Python: "Python", "UI/UX Design": "UI/UX Design", Figma: "Figma", GitHub: "GitHub", "Problem Solving": "Problem Solving" };
const Skills = () =>
  html`<${Sec} i="skills" t="SKILLS" s=${null}><div class="skgrid-wrap">${SKILL_GROUPS.map(([g,sub,items])=>html`<div class="glass rv skcard" key=${g}><div class="skhead"><h3>${g}</h3><p>${sub}</p></div><div class="sktiles">${items.map(x=>html`<div class="sktile" key=${x}><span class="skchip">${SKILL_ICONS[x]?html`<img src=${SKILL_ICONS[x]} alt="" aria-hidden="true" loading="lazy" decoding="async"/>`:null}</span><span class="skname">${SKILL_LABELS[x] || x}</span></div>`)}</div></div>`)}</div><//>`;

const Contact = () => {
  const [f, setF] = useState({ n: "", e: "", m: "" });
  const [status, setStatus] = useState("");
  const [tried, setTried] = useState(false);
  const [copied, setCopied] = useState(false);
  const EMAIL = "adriannerodjem@gmail.com";
  const invalid = {
    n: !f.n.trim(),
    e: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.e),
    m: !f.m.trim(),
  };
  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (tried) setStatus("");
  };
  const go = () => {
    setTried(true);
    if (invalid.n || invalid.e || invalid.m) {
      setStatus(
        invalid.n ? "Please add your name."
          : invalid.e ? "Please add a valid email address."
          : "Please add a message.",
      );
      const which = invalid.n ? "name" : invalid.e ? "email" : "message";
      const el = document.querySelector('#contact [name="' + which + '"]');
      if (el) el.focus();
      return;
    }
    setStatus("Opening your email app…");
    setTimeout(() => setStatus(""), 8000);
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + f.n)}&body=${encodeURIComponent(f.m + "\n\n" + f.n + " (" + f.e + ")")}`;
  };
  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      setStatus("Couldn't copy automatically — select the address instead.");
    }
  };
  return html`<${Sec} i="contact" t="CONTACT" s=${null}><div class="cg rv"><div class="glass"><p>Got a project, a question or an opportunity? Don't hold back.</p><p class="mailrow"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${{verticalAlign:"-3px",marginRight:"8px",color:"#EA4335"}}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg><a href=${"mailto:" + EMAIL}>${EMAIL}</a> <button type="button" class="copy-mail" onClick=${copyMail} aria-label="Copy email address">${copied ? "Copied ✓" : "Copy"}</button></p><p><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style=${{verticalAlign:"-3px",marginRight:"8px",color:"#1877F2"}}><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.973h-1.513c-1.49 0-1.956.931-1.956 1.887v2.261h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/></svg>${LINKS.facebook ? html`<a href=${LINKS.facebook} target="_blank" rel="noopener noreferrer">Adrianne Cabueñas</a>` : html`<span>Adrianne Cabueñas</span>`}</p><p><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style=${{verticalAlign:"-3px",marginRight:"8px",color:"#E4405F"}}><path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg><a href="https://www.instagram.com/a.adiiee_" target="_blank" rel="noopener noreferrer" aria-label="Open Instagram profile a.adiiee_">@a.adiiee_</a></p><p><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style=${{verticalAlign:"-3px",marginRight:"8px",color:"#FE2C55"}}><path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg><a href="https://www.tiktok.com/@nx.adiee" target="_blank" rel="noopener noreferrer" aria-label="Open TikTok profile nx.adiee">@nx.adiee</a></p>${[["💻","GitHub",LINKS.github],["🔗","LinkedIn",LINKS.linkedin]].filter(x=>x[2]).map(([i,n,u])=>html`<p key=${n}>${i} <a href=${u} target="_blank" rel="noopener">${n}</a></p>`)}<p class="reply-hint">I usually reply within a day.</p></div>
 <div class="glass"><input type="text" name="name" aria-label="Your name" autocomplete="name" placeholder="Your name" required aria-invalid=${tried && invalid.n ? "true" : undefined} value=${f.n} onInput=${set("n")}/><input type="email" name="email" aria-label="Your email" autocomplete="email" placeholder="Your email" required aria-invalid=${tried && invalid.e ? "true" : undefined} value=${f.e} onInput=${set("e")}/><textarea rows="4" name="message" aria-label="Your message" placeholder="Your message" required aria-invalid=${tried && invalid.m ? "true" : undefined} value=${f.m} onInput=${set("m")}/><button type="button" class="btn p" onClick=${go}>SEND MESSAGE</button><p class="form-status" role="status" aria-live="polite">${status}</p><p class="form-hint">This opens your email app with the message ready to send.</p></div></div><//>`;
};

const Music = () =>
  html`<section id="music"><div class="glass msc rv"><div class="mtx"><h2 class="mh2">A little music.<span>A lot of ideas.</span></h2>
 <p>Music that keeps me going while I turn ideas into something real. Take a peek at the playlist on repeat lately.</p>
 <a class="btn ic" href="https://open.spotify.com/playlist/4Fcz6tBSjGReLT33cZrBS9?si=CrFpIrLqTgamP69YkSQ8iA" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg> Daily Rotation on Spotify ↗</a></div>
  <div class="spotify-embed"><iframe title="Spotify playlist player" src="https://open.spotify.com/embed/playlist/4Fcz6tBSjGReLT33cZrBS9?utm_source=generator&theme=0" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div></div></section>`;

function Intro({ onDone }) {
  const [n, setN] = useState(0),
    [ph, setPh] = useState("load"),
    timer = useRef(null),
    logo = useRef(null);

  // 1) counter 0 -> 100
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let p = 0;
    timer.current = setInterval(() => {
      p = Math.min(100, p + (reduce ? 100 : Math.random() * 16 + 8));
      setN(Math.floor(p));
      if (p >= 100) {
        clearInterval(timer.current);
        setTimeout(
          () => setPh((s) => (s === "load" ? "welcome" : s)),
          reduce ? 0 : 150,
        );
      }
    }, reduce ? 0 : 40);
    return () => clearInterval(timer.current);
  }, []);

  // 2) timeline: welcome -> logo -> move (fly into navbar) -> out
  useEffect(() => {
    if (ph === "out") {
      const t = setTimeout(onDone, 280);
      return () => clearTimeout(t);
    }
    const steps = {
      welcome: ["logo", 220],
      logo: ["move", 180],
      move: ["out", 240],
    };
    if (!steps[ph]) return;
    const [to, ms] = steps[ph];
    const t = setTimeout(() => setPh(to), ms);
    return () => clearTimeout(t);
  }, [ph]);

  // 3) measure the navbar brand and send the logo there
  useEffect(() => {
    if (ph !== "move" || !logo.current) return;
    const brand = document.querySelector(".main-nav .brand");
    if (!brand) return;
    const a = logo.current.getBoundingClientRect(),
      b = brand.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (a.left + a.width / 2),
      dy = b.top + b.height / 2 - (a.top + a.height / 2),
      s = b.height / a.height;
    logo.current.style.transform = `translate(${dx}px, ${dy}px) scale(${s})`;
  }, [ph]);

  // click or key press jumps to the site
  const skip = () => {
    clearInterval(timer.current);
    setN(100);
    setPh((s) => (s === "out" ? s : "out"));
  };
  useEffect(() => {
    addEventListener("keydown", skip, { once: true });
    return () => removeEventListener("keydown", skip);
  }, []);

  const cls = [ph === "out" ? "out" : "", ph === "move" ? "bg" : ""]
    .filter(Boolean)
    .join(" ");
  return html`<div id="intro" class=${cls} onClick=${skip} role="button" tabIndex=${0} aria-label="Intro animation. Activate to skip." onKeyDown=${skip}>
    <div class="in-glow a"></div><div class="in-glow b"></div>
    <div class="in-stack">
      <div class=${"in-load" + (ph === "load" ? " on" : "")}>
        <div class="in-count">${n}<span class="pct">%</span></div>
        <div class="in-bar"><div style=${{ width: n + "%" }}></div></div>
      </div>
      <div class=${"in-welcome" + (ph === "welcome" ? " on" : "")}>
        <p>welcome to <b>my website</b></p>
      </div>
      <div ref=${logo} class=${"in-logo" + (ph === "logo" || ph === "move" ? " on" : "")}>
        <b>${"<"}</b><span>adie</span><b>${">"}</b>
      </div>
    </div>
    <div class="in-skip" aria-hidden="true">click or press any key to skip</div>
  </div>`;
}

function App() {
  const [act, setAct] = useState("home"),
    [intro, setIntro] = useState(() => {
      try {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
        return !sessionStorage.getItem("introDone");
      } catch (e) {
        return true;
      }
    });
  const finishIntro = () => {
    setIntro(false);
    try {
      sessionStorage.setItem("introDone", "1");
    } catch (e) {}
  };
  // Keep the navbar brand fully hidden while the intro runs (no CSS :has() needed).
  useEffect(() => {
    if (intro) document.body.classList.add("intro-active");
    else document.body.classList.remove("intro-active");
  }, [intro]);
  useEffect(() => {
    let queued = 0;
    const mm = (e) => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        document.getElementById("spot").style.cssText =
          `--mx:${e.clientX}px;--my:${e.clientY}px`;
      });
    };
    addEventListener("pointermove", mm);
    const updateAct = () => {
      const nav = document.querySelector(".main-nav");
      const line = (nav ? nav.offsetHeight : 88) + 80;
      const ids = ["home", "about", "projects", "education", "achievements", "skills", "music", "contact"];
      let cur = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      // keyboard: the section holding the focused element is the one on screen
      const ae = document.activeElement;
      const sec = ae && ae.closest ? ae.closest("section") : null;
      if (sec && ids.includes(sec.id)) cur = sec.id;
      setAct(cur);
      // only the active section stays visible; everything else fades away
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("dim", id !== cur);
      }
    };
    addEventListener("scroll", updateAct, { passive: true });
    addEventListener("focusin", updateAct);
    updateAct();
    const ro = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.isIntersecting && e.target.classList.add("on")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".rv").forEach((s) => ro.observe(s));
    return () => {
      removeEventListener("pointermove", mm);
      if (queued) cancelAnimationFrame(queued);
      removeEventListener("scroll", updateAct);
      removeEventListener("focusin", updateAct);
      ro.disconnect();
    };
  }, []);
  return html`<div id="spot"/>${intro ? html`<${Intro} onDone=${finishIntro}/>` : null}<${Nav} act=${act} intro=${intro}/>
 <main><${Hero}/><${About}/><${Projects}/><${Edu}/><${Ach}/><${Skills}/><${Music}/><${Contact}/></main><footer><p class="foot-copy">© 2026 ${NAME}. All rights reserved.</p><div class="foot-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#home">Back to top ↑</a></div></footer>`;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);