const motion = matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector(".hero-stage");
const route = document.querySelector("#route");
const tabs = [...route.querySelectorAll('[role="tab"]')];
const twoRowTabs = matchMedia("(max-width: 560px)");
const dialog = document.querySelector("#route-photo-dialog");
let photoTrigger;

function selectStage(index, focus = false) {
  tabs.forEach((tab, i) => {
    const selected = i === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  });
  if (focus) tabs[index].focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectStage(index));
  tab.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (twoRowTabs.matches && ["ArrowUp", "ArrowDown"].includes(event.key)) next = (index + 2) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    selectStage(next, true);
  });
});

function openStageFromHash() {
  const index = tabs.findIndex((tab) => `#${tab.dataset.stage}` === location.hash);
  if (index < 0) return;
  selectStage(index);
  route.scrollIntoView();
}
addEventListener("hashchange", openStageFromHash);
openStageFromHash();

route.querySelectorAll(".gallery-photo").forEach((button) => {
  button.addEventListener("click", () => {
    const source = button.querySelector("img");
    const image = dialog.querySelector("img");
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    dialog.querySelector("#route-photo-caption").textContent = button.querySelector(".photo-label").textContent;
    photoTrigger = button;
    dialog.showModal();
  });
});
dialog.querySelector("[data-close-photo]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => photoTrigger?.focus());

let frame = 0;
function updateShift() {
  frame = 0;
  const box = route.getBoundingClientRect();
  const shift = motion.matches ? 0 : Math.max(-18, Math.min(18, (innerHeight / 2 - (box.top + box.height / 2)) * .025));
  route.style.setProperty("--route-shift", `${shift}px`);
}
function queueShift() {
  if (!frame) frame = requestAnimationFrame(updateShift);
}
addEventListener("scroll", queueShift, { passive: true });
addEventListener("resize", queueShift);
motion.addEventListener("change", queueShift);
queueShift();

for (const stage of [hero, ...document.querySelectorAll(".specimen")]) {
  stage.addEventListener("pointermove", (event) => {
    if (motion.matches || (stage === hero && event.pointerType !== "mouse")) return;
    const box = stage.getBoundingClientRect();
    const x = Math.max(-.5, Math.min(.5, (event.clientX - box.left) / box.width - .5));
    const y = Math.max(-.5, Math.min(.5, (event.clientY - box.top) / box.height - .5));
    stage.style.setProperty("--rock-x", `${x * 14}px`);
    stage.style.setProperty("--rock-y", `${y * 10}px`);
    stage.style.setProperty("--rock-roll", `${x * 2}deg`);
  });
  const reset = () => {
    for (const prop of ["--rock-x", "--rock-y", "--rock-roll"]) stage.style.removeProperty(prop);
  };
  stage.addEventListener("pointerleave", reset);
  stage.addEventListener("pointercancel", reset);
  stage.addEventListener("pointerup", reset);
}
