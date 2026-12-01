export default function AboutHero() {
    return (
        <section className="about-hero">
            <div className="about-hero-grid" />
            <div className="about-hero-glow" />

            <div className="about-hero-content">
                <span className="about-eyebrow">
                    <span className="about-eyebrow-line" />
                    THE PEOPLE AND PURPOSE BEHIND CYNBIT
                </span>

                <h1>
                    Engineering a future
                    <br />
                    <span>built on optimism.</span>
                </h1>

                <p>
                    We are a team of builders, thinkers and problem-solvers
                    creating technology that makes businesses stronger and
                    creates meaningful impact beyond them.
                </p>

                <div className="about-hero-actions">
                    <a href="#our-story" className="about-primary-btn">
                        Discover our story <span>↗</span>
                    </a>

                    <a href="#our-team" className="about-text-link">
                        Meet the team <span>↓</span>
                    </a>
                </div>
            </div>

            <div className="about-hero-bottom">
                <span>JAIPUR, INDIA</span>
                <span>ENGINEERED FOR OPTIMISM</span>
                <span>EST. 2024</span>
            </div>

            <div className="about-hero-orbit">
                <div className="about-orbit-ring orbit-ring-one" />
                <div className="about-orbit-ring orbit-ring-two" />
                <div className="about-orbit-core">
                    <span>C</span>
                </div>
                <span className="orbit-point orbit-point-one" />
                <span className="orbit-point orbit-point-two" />
                <span className="orbit-point orbit-point-three" />
            </div>
        </section>
    );
}