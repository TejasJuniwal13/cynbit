const milestones = [
    {
        year: "2021",
        label: "The Preparation",
        title: "Before the identity, there was the logic.",
        description:
            "We began by engineering the foundations — exploring system architecture, building technical blueprints and preparing the groundwork for a resilient digital ecosystem.",
        tag: "SYSTEM LOGIC",
        number: "01",
    },
    {
        year: "2022",
        label: "The Validation",
        title: "Taking ideas into the real world.",
        description:
            "We tested our approach against real business challenges, refining our frameworks and validating how thoughtful architecture could solve complex problems at scale.",
        tag: "REAL-WORLD VALIDATION",
        number: "02",
    },
    {
        year: "2023",
        label: "The Pivot",
        title: "Turning experimentation into direction.",
        description:
            "A year of focused experimentation. We refined our AI engines, shaped our product roadmap and prepared the foundations for BitElevate and our SaaS ecosystem.",
        tag: "PRODUCT DEVELOPMENT",
        number: "03",
    },
    {
        year: "2024",
        label: "The Arrival",
        title: "Cynbit takes shape.",
        description:
            "Cynbit Technologies officially launched, bringing years of preparation into a unified identity. With BitElevate and TenantEase, we entered a new chapter of building and innovation.",
        tag: "CYNBIT TECHNOLOGIES",
        number: "04",
    },
];

export default function StorySection() {
    return (
        <section className="story-section" id="our-story">
            <div className="story-container">
                <div className="story-heading">
                    <div>
                        <span className="section-eyebrow">
                            <span /> THE CYNBIT NARRATIVE
                        </span>

                        <h2>
                            Every big idea
                            <br />
                            has a <span>beginning.</span>
                        </h2>
                    </div>

                    <p>
                        Cynbit was founded in Jaipur, Rajasthan, with a vision
                        to create scalable AI solutions, automation systems
                        and modern software products that solve real business
                        problems.
                    </p>
                </div>

                <div className="story-timeline">
                    <div className="timeline-track" />

                    {milestones.map((item) => (
                        <article className="timeline-item" key={item.year}>
                            <div className="timeline-marker">
                                <span>{item.number}</span>
                            </div>

                            <div className="timeline-year">{item.year}</div>

                            <div className="timeline-card">
                                <span className="timeline-tag">{item.tag}</span>
                                <span className="timeline-label">{item.label}</span>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>

                                <div className="timeline-card-footer">
                                    <span>0{item.number}</span>
                                    <span>THE CYNBIT JOURNEY</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="story-products">
                    <span>BUILT THROUGH OUR JOURNEY</span>
                    <div>
                        <strong>BitElevate</strong>
                        <strong>Cynbit Studio</strong>
                        <strong>TenantEase</strong>
                        <strong>AI Agents</strong>
                    </div>
                </div>


                <div className="story-principles">
                    <article className="principle-card principle-vision">
                        <span className="principle-number">01 / OUR VISION</span>
                        <div className="principle-symbol">◎</div>
                        <h3>
                            The engineering
                            <br />
                            of optimism.
                        </h3>
                        <p>
                            To be a global architectural benchmark for the
                            digital age — engineering resilient infrastructures
                            that bridge technical precision with human warmth.
                        </p>
                    </article>

                    <article className="principle-card principle-mission">
                        <span className="principle-number">02 / OUR MISSION</span>
                        <div className="principle-symbol">↗</div>
                        <h3>
                            Eliminating the
                            <br />
                            invisible friction.
                        </h3>
                        <p>
                            We build scalable, autonomous ecosystems that
                            democratize innovation and simplify complexity for
                            visionaries worldwide.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
}