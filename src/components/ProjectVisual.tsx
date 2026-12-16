import type { Project } from "../data/portfolio";

export function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  if (visual === "map") {
    return (
      <div className="project-visual visual-map" aria-hidden="true">
        <svg viewBox="0 0 600 230" preserveAspectRatio="xMidYMid slice">
          <g stroke="#344255" strokeWidth="1.2" fill="none" opacity=".8">
            <path d="M0 35 95 50l92-32 84 44 96-27 75 32 158-39M-10 105l102-17 78 36 107-34 70 31 93-35 173 25M-10 185l96-40 93 31 99-37 92 37 98-42 142 37M65 0l17 230M174 0l-16 230M290 0l8 230M405 0l-10 230M520 0l-12 230" />
          </g>
          <path
            className="route"
            d="M100 144C155 132 178 63 260 79s83 73 154 44 75-57 114-45"
          />
          <circle className="pin" cx="100" cy="144" r="7" />
          <circle className="pin" cx="528" cy="78" r="7" />
          <circle
            cx="260"
            cy="79"
            r="12"
            fill="none"
            stroke="#c5f36b"
            strokeWidth="1"
            opacity=".6"
          />
        </svg>
      </div>
    );
  }
  if (visual === "cash") {
    return (
      <div className="project-visual visual-cash" aria-hidden="true">
        <div className="cash-window">
          <div className="cash-top">
            <span>QUICK CASH / OVERVIEW</span>
            <span>•••</span>
          </div>
          <div className="cash-amount">Simple money tools</div>
          <div className="cash-line">
            <i />
            <i />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="project-visual visual-api" aria-hidden="true">
      <div className="api-code">
        <span className="blue">POST</span> /api/v1/records
        <br />
        <span className="green">201 Created</span>
        <br />
        {'{ "status": "ready",'}
        <br />
        {'  "data": [...] }'}
      </div>
    </div>
  );
}
