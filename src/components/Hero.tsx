function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="orb" />
      <div className="core">
        <span>A.</span>
      </div>
      <div className="float-card fc-one">
        &lt;<b>build</b> with purpose /&gt;
      </div>
      <div className="float-card fc-two">
        stack: <b>full</b> + back end
      </div>
      <div className="float-card fc-three">
        status: <b>shipping</b>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner wrap">
        <div>
          <div className="eyebrow">Full-Stack Software Engineer</div>
          <h1>
            Building useful things for <span>real life.</span>
          </h1>
          <p className="hero-copy">
            I’m Alendor, a full-stack software developer and founder of Buddies.
            I build web products with Ruby on Rails, React, TypeScript, and
            PostgreSQL, and bring experience with AI-enabled image matching,
            model/API integration, and MCP servers.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work
            </a>
            <a
              className="button button-secondary"
              href="mailto:alendor6@gmail.com"
            >
              Contact me
            </a>
          </div>
          <div className="availability">
            <i aria-hidden="true" /> OPEN TO ENGINEERING OPPORTUNITIES
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}
