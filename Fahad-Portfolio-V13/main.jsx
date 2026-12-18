import { Phone, MapPin } from "lucide-react";
import Projects from "./Projects";
import { Profile } from "./Profile";

import React, { useState, useEffect, useRef } from "react";
import { hydrateRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Mail,
  Menu,
  X,
  Copy,
  Check,
} from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiFlutter,
  SiFirebase,
  SiJavascript,
  SiPython,
  SiGithub,
  SiWhatsapp,
  SiLinkedin,
} from "react-icons/si";
const mail = "ranafahad00789@gmail.com",
  github = "https://github.com/RanaFahad007",
  linkedin = "https://www.linkedin.com/in/faharana23/";
const tech = [
  [SiReact, "React", "#04aad7"],
  [SiNodedotjs, "Node.js", "#44994c"],
  [SiMongodb, "MongoDB", "#12a052"],
  [SiFlutter, "Flutter", "#179ce6"],
  [SiFirebase, "Firebase", "#ff851b"],
  [SiJavascript, "JavaScript", "#f0c400"],
  [SiPython, "Python", "#fac458"],
];
function Social() {
  return (
    <div className="social">
      <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
        <SiGithub />
      </a>
      <a href={linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <SiLinkedin />
      </a>
      <a href={"mailto:" + mail} aria-label="Email Fahad">
        <Mail />
      </a>
    </div>
  );
}
function Footer() {
  return (
    <footer className="siteEnd" id="Footer">
      <div className="wrap">
        <div className="endGrid">
          <div className="signature">
            <a href="#Home"><img src="mark.svg" alt="" width="44" height="44"/>Rana Muhammad Fahad</a>
            <p>Full Stack &amp; Flutter Developer</p>
            <div className="endCity"><MapPin size={16} aria-hidden="true"/> Lahore, Pakistan</div>
          </div>
          <div className="endLinks">
            <h2>Explore</h2>
            <div className="endPages">
              {["Home","Projects","About","Skills","Education","Contact"].map(label => <a key={label} href={"#"+label}>{label}</a>)}
            </div>
          </div>
          <div className="endConnect">
            <h2>Connect</h2>
            <Social/>
            <a className="endCV" href="Rana-Fahad-Resume.pdf" download>Download CV <Download size={16} aria-hidden="true"/></a>
          </div>
        </div>
        <div className="endBase">
          <span>© {new Date().getFullYear()} Rana Muhammad Fahad</span>
          <a href="#Home">Back to top <ArrowUp size={17} aria-hidden="true"/></a>
        </div>
      </div>
    </footer>
  )
}
function Studio() {
  const ref = useRef();
  function move(e) {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    ref.current.style.transform =
      "rotateY(" +
      ((e.clientX - rect.left) / rect.width - 0.5) * 19 +
      "deg) rotateX(" +
      (0.5 - (e.clientY - rect.top) / rect.height) * 14 +
      "deg)";
  }
  return (
    <div
      className="studio"
      onPointerMove={move}
      onPointerLeave={() => (ref.current.style.transform = "")}
    >
      <div ref={ref}>
        <img
          src="fahad.webp"
          width="960"
          height="960"
          fetchPriority="high"
          alt="Fahad wearing glasses and a blue hoodie, working on a laptop"
        />
      </div>
    </div>
  );
}
export function App() {
  const [open, menu] = useState(false),
    [active, set] = useState("Home"),
    [copy, status] = useState("Copy email");

  const toggle = useRef();
  useEffect(() => {
    if (!open) return;
    const dismiss = e => {
      if (!e.target.closest("header")) menu(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.querySelector("#navigation a")?.focus({preventScroll:true});
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  const nav = ["Home", "Projects", "About", "Skills", "Education", "Contact"];
  useEffect(() => {
    let sections = [...document.querySelectorAll("section")];
    function track() {
      set(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 5
          ? "Contact"
          : sections
              .filter((e) => e.getBoundingClientRect().top < innerHeight * 0.42)
              .pop()?.id || "Home",
      );
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    if (!("IntersectionObserver" in window))
      return () => window.removeEventListener("scroll", track);
    let ob = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("shown");
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => ob.observe(el));
    return () => {
      ob.disconnect();
      window.removeEventListener("scroll", track);
    };
  }, []);
  async function clip() {
    try {
      await navigator.clipboard.writeText(mail);
      status("Copied!");
    } catch {
      status("Select the email address to copy it");
    }
    setTimeout(() => status("Copy email"), 3000);
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (open && e.key === "Escape") { menu(false); toggle.current.focus(); }
        }}
      >
        <div className="wrap bar">
          <a className="brand" href="#Home" onClick={() => menu(false)}>
            <img src="mark.svg" alt="" />
            Fahad<span>.</span>
          </a>
          <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
            {nav.map((n) => (
              <a
                key={n}
                aria-current={n === active ? "location" : undefined}
                className={n === active ? "active" : ""}
                href={"#" + n}
                onClick={() => menu(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <a className="btn dark" href="#Contact" onClick={() => menu(false)}>
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile" ref={toggle} aria-controls="navigation"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => menu(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="Home" className="wrap hero">
          <div className="intro">
            <div className="status">
              <i />
              Available for work
            </div>
            <h1>
              Rana Muhammad
              <br />
              <span>Fahad.</span>
            </h1>
            <h2>Full Stack & Flutter Developer</h2>
            <p>
              I build web and mobile apps with the MERN stack and Flutter, from
              clinic dashboards to shared expense trackers.
            </p>
            <div className="actions">
              <a className="btn blue" href="#Projects">
                View projects <ArrowDown />
              </a>
              <a className="btn light" href="Rana-Fahad-Resume.pdf" download>
                Download CV <Download />
              </a>
            </div>
            <Social />
          </div>
          <Studio />
        </section>
        <div className="strip">
          <div className="wrap tech">
            {tech.map(([I, n, c]) => (
              <div key={n}>
                <I color={c} />
                {n}
              </div>
            ))}
          </div>
        </div>
        <Projects />
        <Profile />
        <section id="Contact" aria-labelledby="contact-title">
          <div className="wrap block">
            <div className="connect">
              <div className="contactText">
                <div className="availability">
                  <i /> Available for work
                </div>
                <h2 id="contact-title">
                  Let’s <span>talk.</span>
                </h2>
                <p>
                  Have a project in mind or a role on your team? Send me a brief
                  or a job description.
                </p>
                <div className="inbox">
                  <a href={"mailto:" + mail}>
                    <Mail size={21} />
                    {mail}
                  </a>
                  <button
                    type="button"
                    onClick={clip}
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {copy === "Copied!" ? (
                      <Check size={19} />
                    ) : (
                      <Copy size={19} />
                    )}
                  </button>
                  <div role="status">{copy === "Copy email" ? "" : copy}</div>
                </div>
                <div className="channels">
                  <a
                    className="whats"
                    href="https://wa.me/923466072649"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SiWhatsapp size={21} />
                    WhatsApp <ArrowUpRight size={17} />
                  </a>
                  <a className="number" href="tel:+923466072649">
                    <Phone size={18} />
                    +92 346 6072649
                  </a>
                </div>
              </div>
              <div className="mailScene" aria-hidden="true">
                <img
                  width="1402"
                  height="1122"
                  loading="lazy"
                  src="mail.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
if (typeof document !== "undefined")
  hydrateRoot(document.getElementById("root"), <App />);
