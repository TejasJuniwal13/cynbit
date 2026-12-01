const leaders = [
    {
        role: "FOUNDER & CEO",
        name: "Mohak Saini",
        description:
            "Leading technical strategy and systemic design of our core digital ecosystems.",
        initials: "MS",
    },
    {
        role: "CO-FOUNDER",
        name: "Ashutosh Upadhyay",
        description:
            "Ensuring intuitive architectures while maintaining rigorous technical integrity.",
        initials: "AU",
    },
    {
        role: "CO-FOUNDER & CTO",
        name: "Dhawan Nama",
        description:
            "Scaling global footprints through strategic partnerships and ecosystem development.",
        initials: "DN",
    },
];

export default function TeamSection() {
    return (
        <section className="team-section" id="our-team">
            <div className="team-grid-bg" />

            <div className="team-container">
                <div className="team-heading">
                    <div>
                        <span className="team-eyebrow">
                            <span /> THE INNER CIRCLE
                        </span>

                        <h2>
                            Meet the minds
                            <br />
                            <span>behind the build.</span>
                        </h2>
                    </div>

                    <p>
                        A team of digital architects united by technical
                        curiosity, thoughtful engineering and a shared belief
                        in building a better digital future.
                    </p>
                </div>

                <div className="team-values">
                    <div className="team-value">
                        <span className="team-value-icon">✳</span>
                        <div>
                            <h4>Radical integrity</h4>
                            <p>Technical and ethical transparency.</p>
                        </div>
                    </div>

                    <div className="team-value">
                        <span className="team-value-icon">↗</span>
                        <div>
                            <h4>Proven rigor</h4>
                            <p>A commitment to solving complex challenges.</p>
                        </div>
                    </div>

                    <div className="team-value">
                        <span className="team-value-icon">◎</span>
                        <div>
                            <h4>Collaborative thinking</h4>
                            <p>Better outcomes through shared expertise.</p>
                        </div>
                    </div>
                </div>

                <div className="team-section-label">
                    <span>THE LEADERSHIP</span>
                    <span>01 — 03</span>
                </div>

                <div className="team-grid">
                    {leaders.map((person, index) => (
                        <article className="team-card" key={person.name}>
                            <div className={`team-photo team-photo-${index + 1}`}>
                                <div className="team-photo-placeholder">
                                    <span>{person.initials}</span>
                                    <small>PHOTO COMING SOON</small>
                                </div>

                                <span className="team-photo-index">
                                    0{index + 1}
                                </span>
                            </div>

                            <div className="team-card-content">
                                <span className="team-role">{person.role}</span>
                                <h3>{person.name}</h3>
                                <p>{person.description}</p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="team-metrics">
                    <div>
                        <strong>100+</strong>
                        <span>PROJECTS</span>
                    </div>
                    <div>
                        <strong>15+</strong>
                        <span>ARCHITECTS</span>
                    </div>
                    <div>
                        <strong>01</strong>
                        <span>SHARED VISION</span>
                    </div>
                </div>


                <div className="team-bottom">
                    <div>
                        <span className="team-eyebrow">GROWING TOGETHER</span>
                        <h3>
                            Good things happen
                            <br />
                            when great minds <span>connect.</span>
                        </h3>
                    </div>

                    <a href="#careers" className="team-join-btn">
                        Join our team <span>↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}