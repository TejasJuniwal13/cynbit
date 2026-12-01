const phaseOne = [
    "Technical training",
    "Career readiness",
    "Practical learning",
    "Industry exposure",
];

const phaseTwo = [
    "Mental wellness",
    "Emotional health",
    "Safe ecosystem",
    "Confidence building",
];

export default function ImpactSection() {
    return (
        <section className="impact-section" id="social-impact">
            <div className="impact-container">
                <div className="impact-heading">
                    <div>
                        <span className="section-eyebrow">
                            <span /> TECHNOLOGY WITH PURPOSE
                        </span>

                        <h2>
                            Progress means
                            <br />
                            <span>lifting others forward.</span>
                        </h2>
                    </div>

                    <p>
                        We believe technology is a lever for social progress.
                        Through education, community initiatives and
                        collaboration, we aim to make opportunity more
                        accessible.
                    </p>
                </div>

                <div className="impact-feature">
                    <div className="impact-feature-content">
                        <span className="impact-feature-label">
                            <span>✳</span> FLAGSHIP INITIATIVE
                        </span>

                        <h3>
                            Bit<span>Elevate</span>
                        </h3>

                        <p>
                            More than a learning initiative — a journey from
                            building technical skills to building confident,
                            resilient individuals.
                        </p>

                        <a
                            href="https://bitelevate.com"
                            target="_blank"
                            rel="noreferrer"
                            className="impact-feature-link"
                        >
                            Explore BitElevate <span>↗</span>
                        </a>
                    </div>

                    <div className="impact-feature-art">
                        <div className="impact-art-circle impact-art-circle-one" />
                        <div className="impact-art-circle impact-art-circle-two" />
                        <div className="impact-art-circle impact-art-circle-three" />
                        <div className="impact-art-center">
                            <span>BE</span>
                        </div>
                        <span className="impact-art-caption">
                            ELEVATING POTENTIAL
                        </span>
                    </div>
                </div>

                <div className="impact-phases">
                    <article className="impact-phase phase-one">
                        <div className="phase-top">
                            <span className="phase-version">01.0</span>
                            <span className="phase-status">PHASE ONE</span>
                        </div>

                        <div className="phase-icon">⌘</div>

                        <span className="phase-kicker">BUILD SKILLS</span>
                        <h3>
                            Prepare for
                            <br />
                            the real world.
                        </h3>

                        <p>
                            Helping students become professionally capable
                            and industry-ready through practical workshops,
                            technical training and industry exposure.
                        </p>

                        <div className="phase-tags">
                            {phaseOne.map((item) => (
                                <span key={item}>{item}</span>
                            ))}
                        </div>
                    </article>

                    <article className="impact-phase phase-two">
                        <div className="phase-top">
                            <span className="phase-version">02.0</span>
                            <span className="phase-status">PHASE TWO</span>
                        </div>

                        <div className="phase-icon">♡</div>

                        <span className="phase-kicker">BUILD PEOPLE</span>
                        <h3>
                            Empower the
                            <br />
                            person behind the potential.
                        </h3>

                        <p>
                            Supporting the emotional side of student life —
                            mental wellness, stress management and academic
                            pressure — to nurture confident future leaders.
                        </p>

                        <div className="phase-tags">
                            {phaseTwo.map((item) => (
                                <span key={item}>{item}</span>
                            ))}
                        </div>
                    </article>
                </div>

                <div className="impact-stat">
                    <div className="impact-stat-number">50k+</div>
                    <div className="impact-stat-copy">
                        <span>COMMUNITY REACH</span>
                        <p>
                            Lives touched through tech-enabled community
                            programs.
                        </p>
                    </div>
                    <div className="impact-stat-symbol">↗</div>
                </div>

                <div className="impact-partnership">
                    <div className="partnership-icon">✳</div>

                    <div className="partnership-content">
                        <span className="section-eyebrow">
                            STRATEGIC PARTNERSHIP
                        </span>

                        <h3>
                            Bridging the digital divide with
                            <br />
                            <span>Manav Seva Trust.</span>
                        </h3>

                        <p>
                            Through our collaboration with Manav Seva Trust,
                            we support foundational Computer and IT education
                            for government schools and students in rural
                            communities. Together, we aim to make digital
                            knowledge and opportunity more accessible.
                        </p>

                        <div className="partnership-tags">
                            <span>Rural IT literacy</span>
                            <span>Community wellness</span>
                            <span>Government school support</span>
                        </div>
                    </div>

                    <div className="partnership-side">
                        <span>IMPACT THROUGH</span>
                        <strong>EDUCATION</strong>
                        <strong>ACCESS</strong>
                        <strong>OPPORTUNITY</strong>
                    </div>
                </div>

                <div className="impact-cta">
                    <div>
                        <span className="section-eyebrow">
                            BE PART OF THE CHANGE
                        </span>
                        <h3>
                            Build a future that
                            <br />
                            <span>includes everyone.</span>
                        </h3>
                    </div>

                    <a
                        href="mailto:opportunities@cynbit.in?subject=Social%20Impact%20Collaboration"
                        className="impact-cta-btn"
                    >
                        Partner with us <span>↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}