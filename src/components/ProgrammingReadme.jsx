import wipProjects from "../data/wipProjects";
import "./ProgrammingReadme.css";

export default function ProgrammingReadme() {
  return (
    <section
      className="programming-readme"
      aria-labelledby="programming-readme-heading"
    >
      <header className="programming-readme__filename">work-in-progress.md</header>

      <div className="programming-readme__body">
        <h2
          id="programming-readme-heading"
          className="programming-readme__heading"
        >
          <span aria-hidden="true">#</span> Selected builds
        </h2>

        <ul className="programming-readme__list" role="list">
          {wipProjects.map(({ slug, title, readmeSummary}) => (
            <li key={slug} className="programming-readme__entry">
              <span className="programming-readme__dash" aria-hidden="true">
                -
              </span>

              <div>
                <h3 className="programming-readme__title">{title}</h3>
                <p className="programming-readme__summary">
                  {readmeSummary}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
