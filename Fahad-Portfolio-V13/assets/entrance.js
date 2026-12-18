// Animate a decorative copy so the real heading retains its layout and semantics.
(() => {
  if ((location.hash && location.hash !== "#Home") || scrollY ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      performance.getEntriesByType("navigation")[0]?.type === "back_forward") return;
  const title = document.querySelector(".intro h1");
  if (!title || !title.animate) return;
  const scene = document.createElement("div");
  scene.className = "entrance";
  scene.setAttribute("aria-hidden", "true");
  const name = title.cloneNode(true);
  const words = name.firstChild.textContent.trim().split(/\s+/).map(text => {
    const word = document.createElement("b");
    word.textContent = text;
    return word;
  });
  name.firstChild.replaceWith(words[0], " ", words[1]);
  scene.append(name);
  document.body.append(scene);
  title.parentElement.style.animation = "none";
  title.style.opacity = "0";
  const abort = new AbortController();
  function finish() {
    abort.abort();
    scene.remove();
    title.style.removeProperty("opacity");
  }
  for (const event of ["pointerdown","keydown","wheel","touchstart","scroll","resize","pagehide"])
    window.addEventListener(event, finish, {signal:abort.signal, passive:true});
  setTimeout(finish, 2400);
  const measure = () => {
    const box = title.getBoundingClientRect();
    name.style.width = box.width+"px";
    name.style.left = box.left+"px";
    name.style.top = box.top+"px";
    const range = document.createRange();
    range.selectNodeContents(title.firstChild);
    const shift = words[0].offsetLeft + box.left - range.getBoundingClientRect().left;
    name.style.setProperty("--offset", shift+"px");
    const last = title.querySelector("span").getBoundingClientRect();
    name.style.setProperty("--last", (shift + last.left - box.left - name.querySelector("span").offsetLeft)+"px");
  };
  measure();
  document.fonts.ready.then(() => {
    if (scene.isConnected && name.getAnimations()[0]?.currentTime < 900) measure();
  });
  scene.addEventListener("animationend", event => {
    if (event.animationName === "enterHome") finish();
  });
})();
