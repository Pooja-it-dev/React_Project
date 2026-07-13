import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import "./SignInModal.css";

type Props = { open: boolean; onClose: () => void };
export default function SignInModal({ open, onClose }: Props) {
  useEffect(() => { const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose(); document.addEventListener("keydown", closeOnEscape); return () => document.removeEventListener("keydown", closeOnEscape); }, [onClose]);
  if (!open) return null;
  return <div className="signin-overlay" onMouseDown={onClose} role="presentation">
    <section className="signin-dialog" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="signin-title">
      <button type="button" className="signin-close" onClick={onClose} aria-label="Close sign in"><FontAwesomeIcon icon={faXmark} /></button>
      <p className="signin-kicker">WELCOME BACK</p><h2 id="signin-title">Sign in to maxxie</h2><p>Get personalised picks and faster checkout.</p>
      <label htmlFor="phone">Mobile number</label>
      <div className="phone-input"><span>+91</span><input id="phone" type="tel" placeholder="Enter your mobile number" /></div>
      <button type="button" className="continue-btn">Continue</button>
    </section>
  </div>;
}
