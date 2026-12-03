// Tombol scroll-up & scroll-down (kanan layar)
export default function ScrollButtons() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const toBottom = () =>
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });

  return (
    <div className="scroll-btns">
      <button type="button" className="scroll-btn" onClick={toTop} aria-label="Scroll ke atas">
        <i className="fa-solid fa-caret-up" />
      </button>
    </div>
  );
}
