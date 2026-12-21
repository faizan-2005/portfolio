(function () {
  const items = [...document.querySelectorAll("[data-lightbox]")];
  const box = document.getElementById("lightbox");
  if (!box || items.length === 0) return;

  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  const closeBtn = box.querySelector("[data-lb-close]");
  let index = 0;

  const open = (i) => {
    index = (i + items.length) % items.length;
    const trigger = items[index];
    const source = trigger.querySelector("img");
    img.src = source.currentSrc || source.src;
    img.alt = source.alt || "";
    caption.textContent = trigger.getAttribute("data-caption") || source.alt || "";
    box.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const close = () => {
    box.hidden = true;
    img.src = "";
    document.body.style.overflow = "";
    items[index].focus();
  };

  items.forEach((trigger, i) => trigger.addEventListener("click", () => open(i)));
  closeBtn.addEventListener("click", close);
  box.querySelector("[data-lb-prev]").addEventListener("click", () => open(index - 1));
  box.querySelector("[data-lb-next]").addEventListener("click", () => open(index + 1));
  box.addEventListener("click", (event) => {
    if (event.target === box) close();
  });
  document.addEventListener("keydown", (event) => {
    if (box.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") open(index - 1);
    if (event.key === "ArrowRight") open(index + 1);
  });
})();
