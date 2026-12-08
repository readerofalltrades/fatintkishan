import projects from "../data/projects";
import "./ProgrammingReadme.css";

const selectedProjects = projects.filter(({ featured }) => featured);

export default function ProgrammingReadme() {
  return (
    <section
      className="programming-readme"
      aria-labelledby="programming-readme-heading"
    >
      <header className="programming-readme__filename">README.md</header>

      <div className="programming-readme__content">
        <h2 id="programming-readme-heading">
          <span aria-hidden="true"># </span>
          Selected builds
        </h2>

        <ul className="programming-readme__list" role="list">
          {selectedProjects.map(({ slug, title }) => (
            <li key={slug}>
              <span aria-hidden="true">-</span>
              <span>{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
