import { experience } from "../data/portfolio";

export function Experience() {
  return (
    <section className="section wrap" id="experience">
      <div className="history">
        <div className="history-copy">
          <p className="kicker">Experience & education</p>
          <h2>Building products and leading teams.</h2>
          <p>
            My background spans software development, technical support,
            customer operations, and team leadership. I pair hands-on product
            work with full-stack engineering training and civil engineering
            studies.
          </p>
        </div>
        <div className="timeline">
          {experience.map(({ dates, organization, title, description }) => (
            <article className="timeline-item" key={`${organization}-${title}`}>
              <time>{dates}</time>
              <div>
                <div className="role">{organization}</div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
