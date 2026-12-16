import { skillGroups } from "../data/portfolio";
import { Tags } from "./Tags";

export function Skills() {
  return (
    <section className="section skills-band" id="skills">
      <div className="wrap skills-layout">
        <div className="skills-copy">
          <p className="kicker">How I build</p>
          <h2>Comfortable across the stack.</h2>
          <p>
            I connect product needs to solid implementation: accessible UI,
            reliable application logic, clean data boundaries, and
            deployment-aware decisions.
          </p>
        </div>
        <div className="skill-groups">
          {skillGroups.map(({ name, tags }) => (
            <div className="skill-group" key={name}>
              <h3>{name}</h3>
              <Tags tags={tags} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
