/* ==========================================================================
   notes.js — the NotesDrawer.
   A bottom sheet on phones, a side panel on desktop. Fragments come from
   copy.notes.items. Escape closes it; focus returns to the button.
   ========================================================================== */

export function initNotes({ root, button, copy }) {
  const panel = root.querySelector(".drawer__panel");
  const scrim = root.querySelector(".drawer__scrim");
  const closeBtn = root.querySelector("#drawerClose");
  const list = root.querySelector("#notesList");
  const keptCount = root.querySelector("#keptCount");

  root.querySelector("#drawerEyebrow").textContent = copy.notes.eyebrow;
  root.querySelector("#drawerTitle").textContent = copy.notes.title;
  root.querySelector("#keptLabel").textContent = copy.notes.keptLabel;
  closeBtn.textContent = copy.notes.close;
  button.textContent = copy.notes.button;

  list.innerHTML = "";
  copy.notes.items.forEach((text, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", i);
    li.textContent = text;
    list.appendChild(li);
  });

  let open = false;
  function setOpen(v) {
    open = v;
    root.classList.toggle("is-open", v);
    root.setAttribute("aria-hidden", String(!v));
    button.setAttribute("aria-expanded", String(v));
    document.body.classList.toggle("drawer-open", v);
    if (v) setTimeout(() => panel.focus({ preventScroll: true }), 80);
    else button.focus({ preventScroll: true });
  }

  button.addEventListener("click", () => setOpen(!open));
  closeBtn.addEventListener("click", () => setOpen(false));
  scrim.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) setOpen(false); });

  return {
    open: () => setOpen(true),
    close: () => setOpen(false),
    setKept: (n) => { keptCount.textContent = String(n); },
  };
}
