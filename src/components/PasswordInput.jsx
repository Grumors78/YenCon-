import { useState } from "react";
import { Icon } from "../icons.jsx";

// Password input with an accessible eye button to reveal or hide what the user is typing.
export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <span className="pw-wrap">
      <input {...props} type={visible ? "text" : "password"} />
      <button
        type="button"
        className="pw-toggle"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
      >
        <Icon name={visible ? "eyeOff" : "eye"} size={20} />
      </button>
    </span>
  );
}
