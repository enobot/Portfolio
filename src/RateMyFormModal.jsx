import { useEffect, useId, useRef } from "react";
import { lockPageScroll } from "./lockPageScroll.js";

export default function RateMyFormModal({ onClose }) {
  const titleId = useId();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const focusable = () =>
      [...dialog.querySelectorAll("a, button, video")].filter(
        (node) => !node.hasAttribute("disabled"),
      );
    focusable()[0]?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    const unlockScroll = lockPageScroll();
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-top">
          <h2 id={titleId}>RateMyForm</h2>
          <button type="button" className="close" onClick={onClose}>
            Close
          </button>
        </div>

        <section>
          <h3>The project</h3>
          <p>
            RateMyForm gives personalized feedback on your exercise form, and it&rsquo;s being
            built to judge every exercise. The prototype starts with squats: from one side-view
            video and four body measurements, it counts your reps, scores each one out of 10,
            explains every deduction, and adjusts how much forward lean is okay for your body
            proportions. I&rsquo;m the founder and president.
          </p>
        </section>

        <section className="demo-section">
          <h3>Prototype demo</h3>
          <p className="demo-lead">
            A screen recording of the working prototype running on my computer. It uses our
            computer-generated test squat instead of a real person, first with a long-femur body
            and then a short-femur one, so you can see the same lean score differently.
          </p>
          <video
            className="demo-video"
            controls
            playsInline
            preload="metadata"
            width="1920"
            height="1080"
            poster={`${import.meta.env.BASE_URL}ratemyform/poster.jpg`}
            src={`${import.meta.env.BASE_URL}ratemyform/demo.mp4`}
          >
            A recording of the RateMyForm prototype: entering body measurements, analyzing a test
            squat, and comparing personalized and baseline scores for two body types.
          </video>
        </section>
      </div>
    </div>
  );
}
