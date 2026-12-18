import React, { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  X,
  ChevronDown,
  BookOpen,
  FolderGit2, ChevronLeft, ChevronRight, Link2,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import snapshot from "./repositories.json";
const base = "https://github.com/RanaFahad007/";
export const items = [
  [
    "Clinic Management System",
    "MERN",
    "React · Express · MongoDB",
    "A clinic portal with registration, sign-in and a protected dashboard.",
    "The React interface separates public medical service pages from logged-in views. Node.js routes handle registration, login and account updates.",
    "Clinic-managemnet-system-",
    "case-0",
  ],
  [
    "KharchaSplit",
    "Flutter",
    "Flutter · Dart · REST API",
    "A mobile app for recording shared expenses and settling balances.",
    "Members can review expenses, request edits and see how much they owe. The app separates balance calculations, account state and API requests into dedicated layers.",
    "Kharcha",
    "case-1",
  ],
  [
    "SplitTrack",
    "MERN",
    "React · Node.js · MongoDB",
    "A shared ledger for groups of friends and families.",
    "Group members can join by invitation and split bills. The app simplifies debts, supports approvals and offers reports in a multilingual interface.",
    "kharcha-marcha",
    "case-2",
  ],
  [
    "Apple Ahmad",
    "MERN",
    "React · Vite · Express · MongoDB",
    "A storefront for browsing devices, choosing variants and placing orders.",
    "The customer flow connects search, product comparison, a cart and order tracking. A separate dashboard gives the retailer tools to manage the catalogue.",
    "Ahmad-apple-web",
    "case-3",
  ],
  [
    "Music Player",
    "Web",
    "HTML · CSS · JavaScript",
    "Playback controls, track artwork and a seekable timeline.",
    "The player keeps track information and playback position in sync. Listeners can skip, pause or jump to a specific moment.",
    "Music-Player-",
    "work-0",
  ],
  [
    "Image Gallery",
    "Web",
    "HTML · CSS · JavaScript",
    "An interactive photo grid that adapts to screen size.",
    "The layout uses CSS transitions and hover effects to call attention to individual images without breaking the grid.",
    "-Image-Gallery",
    "work-1",
  ],
  [
    "Calculator",
    "Web",
    "JavaScript · CSS",
    "A responsive calculator with instant feedback.",
    "The calculator supports basic arithmetic, shows the current input and handles invalid expressions.",
    "-Calculator-Web-App",
    "work-2",
  ],
  [
    "Simon Says",
    "Web",
    "JavaScript · HTML · CSS",
    "A browser game that challenges players to remember a sequence.",
    "Players watch a sequence of colored pads and repeat it in order as the challenge grows.",
    "Simon-Says-Game",
    "work-3",
  ],
  [
    "Sales Analytics",
    "Data & AI",
    "SQL · Python · Pandas",
    "A dashboard for comparing sales trends and performance.",
    "I cleaned sales records, explored the data and turned the results into charts for reviewing revenue patterns.",
    null,
    "sales-dashboard",
  ],
  [
    "Churn Prediction",
    "Data & AI",
    "Python · scikit-learn",
    "A classification project exploring customer retention.",
    "I prepared customer features and compared predictions using precision, recall and F1 alongside accuracy.",
    null,
    "churn-prediction",
  ],
  [
    "Career Recommendations",
    "Data & AI",
    "Flask · Python · scikit-learn",
    "A web interface that suggests career paths.",
    "I compared nearest neighbors, decision trees and random forests and presented the recommendations in a Flask interface.",
    null,
    "career-recommender",
  ],
  [
    "Digital Marketing",
    "Web",
    "HTML · CSS · JavaScript",
    "A responsive agency website with animated banners.",
    "Visitors can browse services and testimonials before reaching the contact form.",
    null,
    "digital-marketing",
  ],
  [
    "Online Storefront",
    "Web",
    "HTML · CSS · JavaScript",
    "A shopping template for exploring a product catalog.",
    "Product cards lead into category browsing and a checkout preview.",
    null,
    "ecommerce-storefront",
  ],
  [
    "Food Ordering Website",
    "Web",
    "HTML · CSS · JavaScript",
    "A multi-page menu and ordering experience.",
    "The site combines pricing, image sliders and client-side form validation for a guided ordering flow.",
    null,
    "food-ordering",
  ],
  [
    "Restaurant Orders",
    "Desktop",
    "C# · Windows Forms",
    "A desktop ordering app for building a cart and generating a bill.",
    "Customers choose items and quantities from a menu. The order summary brings the selections and total together.",
    "Food-Ordering-Application-C-Windows-Forms-GUI",
    "desktop-0",
  ],
  [
    "Password Checker",
    "Desktop",
    "C# · Windows Forms",
    "A desktop utility for checking password strength.",
    "The interface provides feedback on the entered password and suggests stronger alternatives.",
    "Password-Checker-Manager",
    "desktop-1",
  ],
  [
    "Snake Game",
    "Desktop",
    "C# · Windows Forms",
    "A keyboard-controlled arcade game for Windows.",
    "The game tracks movement and collisions as the snake collects food and grows.",
    "Snake-Game",
    "desktop-2",
  ],
  [
    "Library Manager",
    "Desktop",
    "C++ · Console",
    "A searchable catalog for a library’s book collection.",
    "The program records book details and issuance status. Users can search by title, author or identifier.",
    "Library-management-System-",
    "desktop-3",
  ],
  [
    "UniSplit",
    "MERN",
    "React · Vite · Express · MongoDB",
    "Group expenses for university students.",
    "Students can create a group, join by ID, add participants and record shared purchases.",
    "Unisplit",
    "studio",
  ],
];
export const normalize = (data) =>
  data
    .filter(
      (r) =>
        r.private === false &&
        r.owner?.login?.toLowerCase() === "ranafahad007" &&
        /^[a-z0-9_.-]+$/i.test(r.name),
    )
    .map(({ name, language }) => ({ name, language }));
function Directory() {
  const [repos, setRepos] = useState(snapshot),
    [query, setQuery] = useState("");
  const [requested, request] = useState(false);
  useEffect(() => {
    if (!requested) return;
    const c = new AbortController();
    fetch(
      "https://api.github.com/users/RanaFahad007/repos?per_page=100&sort=pushed",
      { signal: c.signal, credentials: "omit" },
    )
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        const clean = normalize(data);
        if (clean.length) setRepos(clean);
      })
      .catch(() => {});
    return () => c.abort();
  }, [requested]);
  const matches = repos.filter((r) =>
    (r.name + " " + (r.language || ""))
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  return (
    <details className="directory" onToggle={e => e.currentTarget.open && request(true)}>
      <summary>
        <FolderGit2 />
        Public repositories ({repos.length})<ChevronDown />
      </summary>
      <input
        type="search"
        placeholder="Search by repository or language"
        aria-label="Search repositories"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="repoList">
        {matches.map((r) => (
          <a key={r.name} href={base + r.name} target="_blank" rel="noreferrer">
            <span>{r.name}</span>
            <small>{r.language || "GitHub"}</small>
            <ArrowUpRight size={17} />
          </a>
        ))}
        {!matches.length && <p>No matching repositories.</p>}
      </div>
    </details>
  );
}
const slug = item => item[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
export default function Projects() {
  const [group, setGroup] = useState("Featured"),
    [current, select] = useState(items[0]),
    [feedback, report] = useState(""),
    dialog = useRef();
  function preview(item) {
    select(item);
    report("");
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }
  useEffect(() => {
    const url = new URL(location.href);
    const item = items.find(p => slug(p) === url.searchParams.get("project"));
    if (!item) return;
    setGroup("All");
    document.getElementById("Projects").scrollIntoView({behavior:"instant"});
    preview(item);
    url.searchParams.delete("project");
    history.replaceState(history.state, "", url);
  }, []);
  async function copyLink() {
    const url = new URL(location.href);
    url.searchParams.set("project", slug(current));
    url.hash = "Projects";
    try {
      await navigator.clipboard.writeText(url.href);
      report("Copied!");
    } catch {
      window.prompt("Copy this project link", url.href);
    }
  }
  const visible = items.filter((p, i) =>
    group === "Featured" ? i < 4 : group === "All" || p[1] === group,
  );
  const position = visible.indexOf(current);
  function step(delta) {
    preview(visible[(position + delta + visible.length) % visible.length]);
  }
  useEffect(() => {
    function navigate(e) {
      if (!dialog.current?.open || visible.length < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [current, group]);
  return (
    <section id="Projects" className="wrap block reveal">
      <small>Selected work</small>
      <div className="heading">
        <h2>
          Projects<span>.</span>
        </h2>
        <a
          className="link"
          href={base + "?tab=repositories"}
          target="_blank"
          rel="noreferrer"
        >
          <SiGithub /> GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="filters">
        {[
          "Featured",
          "MERN",
          "Flutter",
          "Web",
          "Desktop",
          "Data & AI",
          "All",
        ].map((g) => (
          <button
            key={g}
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="showcase">
        {visible.map((p) => (
          <button
            className="project"
            key={p[0]}
            onClick={() => preview(p)}
          >
            <div className="cover">
              <img src={p[6] + ".webp"} alt="" loading="lazy" />
            </div>
            <div className="caption">
              <strong>{p[2]}</strong>
              <h3>
                {p[0]}
                <ArrowUpRight />
              </h3>
              <p>{p[3]}</p>
              <div className="kind">
                {p[5] ? (
                  <>
                    <SiGithub />
                    View project & code
                  </>
                ) : (
                  <>
                    <BookOpen size={17} />
                    Project preview
                  </>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
      <Directory />
      <dialog
        ref={dialog}
        aria-labelledby="project-name"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            aria-label="Close project"
            className="close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <img alt="" src={current[6] + ".webp"} />
          <div className="previewTools">
            {visible.length > 1 && <>
              <button aria-label="Previous project" onClick={() => step(-1)}><ChevronLeft size={19}/></button>
              <span>{position + 1} / {visible.length}</span>
              <button aria-label="Next project" onClick={() => step(1)}><ChevronRight size={19}/></button>
            </>}
            <button className="shareProject" onClick={copyLink}><Link2 size={16}/><span aria-live="polite">{feedback || "Copy link"}</span></button>
          </div>
          <div className="caption">
            <strong>{current[2]}</strong>
            <h2 aria-live="polite" id="project-name">{current[0]}</h2>
            <p>{current[4]}</p>
            <a
              className="btn blue"
              target="_blank"
              rel="noreferrer"
              href={
                base +
                (current[5] || "Fahad-Portfolio/blob/main/src/data/projects.js")
              }
            >
              <SiGithub />
              {current[5]
                ? "View source on GitHub"
                : "View project notes on GitHub"}
              <ArrowUpRight />
            </a>
          </div>
        </article>
      </dialog>
    </section>
  );
}
