import { useState } from "react";

const MAX_LENGTH = 100;
const WARN_THRESHOLD = 80;

function CharacterCounter() {
  const [bio, setBio] = useState("");
  const count = bio.length;
  const nearLimit = count >= WARN_THRESHOLD;

  return (
    <section className="card">
      <h2>Exercise 3 — Live Character Counter</h2>
      <p className="muted">
        Max 100 characters. Shows a warning starting at 80 characters.
      </p>

      <div className="form-field">
        <label htmlFor="bio-input">Short Bio</label>
        <textarea
          id="bio-input"
          rows={3}
          value={bio}
          maxLength={MAX_LENGTH}
          placeholder="Tell us briefly about your learning goals..."
          onChange={(e) => setBio(e.target.value.slice(0, MAX_LENGTH))}
        />
      </div>

      <div className="counter-row">
        <span className={nearLimit ? "counter-warn" : ""}>
          {count} / {MAX_LENGTH} characters
        </span>
        <span>{MAX_LENGTH - count} remaining</span>
      </div>

      {nearLimit && (
        <p className="warn-text" role="status">
          Heads up! You have reached {count} characters (warning threshold: 80).
        </p>
      )}
    </section>
  );
}

export default CharacterCounter;
