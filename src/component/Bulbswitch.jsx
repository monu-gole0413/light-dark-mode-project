import { useState } from "react";
import "./Bulbswitch.css"; // neeche wali CSS copy kar lena

export default function Bulbswitch() {
  const [on, setOn] = useState(false);

  function toggle() {
    setOn(prev => !prev);
    // optional: change body bg
    document.body.style.background = !on ? "radial-gradient(circle at 50% 10%, rgba(255,200,60,0.08), rgba(2,6,23,0.9) 40%)" : "#111827";
  }

  return (
    <div className="card" role="application" aria-label="Bulb control">
      <h3>Real Bulb Switch</h3>

      <div className="bulb-wrap">
        <div className={`bulb ${on ? "on" : ""}`} aria-live="polite" aria-pressed={on}>
          <div className="filament" />
          <div className="cap" />
          <div className="socket" />
        </div>
      </div>

      <div className="switch-row">
        <div className="label">Off</div>

        <div
          className={`switch ${on ? "on" : ""}`}
          role="switch"
          tabIndex={0}
          aria-checked={on}
          aria-label="Bulb on off switch"
          onClick={toggle}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              toggle();
            }
          }}
        >
          <div className="knob"></div>
        </div>

        <div className="label">On</div>
      </div>

      <small className="hint">Use Space / Enter to toggle for keyboard users.</small>
    </div>
  );
}
