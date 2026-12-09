import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProgrammingReadme from "./ProgrammingReadme";
import "./InterestBlocks.css";

const blocks = [
  {
    name: "Programming",
    content: <ProgrammingReadme />,
  },
  {
    name: "Reading",
    content: (
      <section className="interest-blocks__placeholder">
        <header>Library Catalog</header>
        <div>
          <h2>Book title</h2>
          <p>Author name</p>
        </div>
      </section>
    ),
  },
  {
    name: "Gaming",
    content: (
      <section className="interest-blocks__placeholder">
        <header>Save File</header>
        <div>
          <h2>Slot 01</h2>
          <p>Game title</p>
        </div>
      </section>
    ),
  },
];

export default function InterestBlocks() {
  const [activeIndex, setActiveIndex] = useState(0);

  function move(direction) {
    setActiveIndex((current) => {
      return (current + direction + blocks.length) % blocks.length;
    });
  }

  return (
    <section className="interest-blocks" aria-label="Personal interests">
      <div className="interest-blocks__panels">
        {blocks.map((block, index) => (
          <div
            key={block.name}
            className="interest-blocks__panel"
            aria-hidden={index !== activeIndex}
            inert={index !== activeIndex}
          >
            {block.content}
          </div>
        ))}
      </div>

      <div className="interest-blocks__controls">
        <button
          type="button"
          aria-label="Previous interest"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label="Next interest"
          onClick={() => move(1)}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>

      <span className="interest-blocks__status" role="status">
        {blocks[activeIndex].name}, {activeIndex + 1} of {blocks.length}
      </span>
    </section>
  );
}
