import '../styles/introSection.css'

export default function IntroSection() {
    return (
        <section className="IntroSection">

            {/* ── Title row: AYMD [logo] GENCY ── */}
            <div className="title-row">
                <span className="title-left">AYMD</span>
                <span className="title-right">AGENCY</span>
            </div>


            {/* ── Main centered logo ── */}
            <img
                className="main-logo"
                src="public/images/Futuristic_cyberpunk_triangle_logo-AYMD.png"
                alt="AYMD Agency"
            />

            <div>
            {/* ── Tagline ── */}
            <p className="intro-tagline">
                let's build your idea<br />into reality
            </p>
            </div>

        </section>
    );
}