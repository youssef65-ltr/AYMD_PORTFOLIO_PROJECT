import { useState } from "react";
import "../styles/footer.css"
import logo from "../assets/logoaymd.png"
import emailjs from "emailjs-com";
import {Link} from "react-router-dom";


export default function Footer() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("idle"); // idle | sending | success | error

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {

            await emailjs.send(
                "service_y001ih4",
                "template_ze0nmsl",
                {
                    name: form.name,
                    email: form.email,
                    message: form.message
                },
                "EFALg5q6HEXh0UnQU"
            ).then(
                () => {
                    setStatus("success");
                    setForm({ name: "", email: "", message: "" });
                },
                (error) => {
                     setStatus("error");
                },
            );
        } catch (err){
            setStatus(err.message);
        }
    };

    return (
        <footer className="footer">
            {/* Background noise grain */}
            <div className="footer__grain" aria-hidden="true" />

            <div className="footer__inner">
                {/* ── LEFT: Brand + nav ────────────────────────────────────── */}
                <div className="footer__brand">
                    <div className="footer__logo"><img src={logo} alt="logo_AYMD"/></div>
                    <p className="footer__tagline">
                        Crafting digital experiences that leave a mark.
                    </p>

                    <nav className="footer__nav" aria-label="Footer navigation">
                        {["Work", "About", "Services", "Blog"].map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="footer__nav-link">
                                {item}
                            </a>
                        ))}
                        {/* admin login */}
                        <Link className="footer__nav-link" to="/login">admin</Link>
                    </nav>

                </div>

                {/* ── DIVIDER ───────────────────────────────────────────────── */}
                <div className="footer__divider" aria-hidden="true" />

                {/* ── RIGHT: Contact form ───────────────────────────────────── */}
                <div className="footer__form-area">
                    <h2 className="footer__form-title">
                        Let's talk
                    </h2>
                    <p className="footer__form-sub">
                        Drop a message — we reply within 24 h.
                    </p>

                    <form className="footer__form" onSubmit={handleSubmit} noValidate>
                        <div className="footer__row">
                            <div className="footer__field">
                                <label htmlFor="footer-name">Name</label>
                                <input
                                    id="footer-name"
                                    name="name"
                                    type="text"
                                    placeholder="Jane Smith"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    disabled={status === "sending"}
                                />
                            </div>
                            <div className="footer__field">
                                <label htmlFor="footer-email">Email</label>
                                <input
                                    id="footer-email"
                                    name="email"
                                    type="email"
                                    placeholder="jane@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    disabled={status === "sending"}
                                />
                            </div>
                        </div>

                        <div className="footer__field">
                            <label htmlFor="footer-message">Message</label>
                            <textarea
                                id="footer-message"
                                name="message"
                                rows={4}
                                placeholder="Tell us about your project…"
                                value={form.message}
                                onChange={handleChange}
                                required
                                disabled={status === "sending"}
                            />
                        </div>

                        <button
                            type="submit"
                            className={`footer__submit footer__submit--${status}`}
                            disabled={status === "sending" || status === "success"}
                        >
                            {status === "idle" && "Send Message →"}
                            {status === "sending" && <span className="footer__spinner" />}
                            {status === "success" && "✓ Message Sent!"}
                            {status === "error" && "Retry →"}
                        </button>

                        {status === "error" && (
                            <p className="footer__feedback footer__feedback--error">
                                Something went wrong. Please try again.
                            </p>
                        )}
                    </form>
                </div>
            </div>
           
        </footer>
    );
}