import { useState, useEffect } from "react";
import "../styles/project_styles.css";

type DropdownId =
  | "mustard-man"
  | "wkb"
  | "banito"
  | "antho"
  | "cosmos-institute";

export default function Projects() {
  const [openDropdown, setOpenDropdown] = useState<DropdownId | null>(null);

  const toggleDropdown = (id: DropdownId) => {
    setOpenDropdown(prev => (prev === id ? null : id));
  };

  // replicate your DOMContentLoaded color logic
  useEffect(() => {
    document.querySelectorAll(".project-text").forEach(el => {
      const color = el.getAttribute("project-color");
      if (color) {
        (el as HTMLElement).style.setProperty("--project-color", color);
      }
    });

    document.querySelectorAll(".project-mirror-text").forEach(el => {
      const color = el.getAttribute("project-color");
      if (color) {
        (el as HTMLElement).style.setProperty("--project-color", color);
      }
    });

    document.querySelectorAll(".dropdown-content").forEach(el => {
      const color = el.getAttribute("dropdown-color");
      if (color) {
        (el as HTMLElement).style.setProperty("--dropdown-color", color);
      }
    });

    document.querySelectorAll(".dropdown-text").forEach(el => {
      const color = el.getAttribute("dropdown-text-color");
      if (color) {
        (el as HTMLElement).style.setProperty("--dropdown-text-color", color);
      }
    });
  }, []);

  return (
    <main>

      {/* FEATURE FILMS */}
      <div id="feature-films" style={{ position: "relative", top: "-80px" }} />
      <h1>Feature Films</h1>

      <div className="projects-container">

        {/* MUSTARD MAN */}
        <section className="project-mirror">
          <div className="project-mirror-text" project-color="var(--dark-red)">
            <h2>Mustard Man</h2>
            <p>
              A college dropout marooned in his hometown discovers himself
              through the eclectic lifestyle of a rock and roll band.
            </p>

            <h3 style={{ display: "inline" }}>DIRECTED BY | </h3>
            <p style={{ display: "inline" }}>Roman Lynch</p>

            <p />

            <h3 style={{ display: "inline" }}>Watch now | </h3>
            <p style={{ display: "inline" }}>
              <a
                href="https://www.amazon.com/gp/video/detail/B0D2KYMSZ2"
                target="_blank"
                className="clickable-text"
              >
                Amazon Prime Video
              </a>
            </p>

            <p />

            <h1 onClick={() => toggleDropdown("mustard-man")}>
              Learn More
              <span className={`arrow ${openDropdown === "mustard-man" ? "rotated" : ""}`}>
                ▼
              </span>
            </h1>
          </div>

          <img src="/images/MM_3.jpg" alt="Mustard Man" />
        </section>

        {openDropdown === "mustard-man" && (
          <div
            className="dropdown-content"
            dropdown-color="var(--yellow)"
          >
            <div
              className="dropdown-text"
              dropdown-text-color="var(--white)"
            >
              <h1>Mustard Man</h1>
              <p>
                Merlin Productions’ debut feature film. Shot Summer 2023
                with a $7,000 production budget and released June 10, 2024.
              </p>
            </div>

            <img src="/images/MustardManPoster.jpg" alt="poster" />
          </div>
        )}
      </div>

      {/* SHORTS */}
      <div id="shorts" style={{ position: "relative", top: "-80px" }} />
      <h1>Shorts</h1>

      <div className="projects-container">

        {/* WKB */}
        <section className="project-mirror">
          <div className="project-mirror-text" project-color="var(--dark-red)">
            <h2>Who Killed Bradley?</h2>
            <p>Two clueless roommates, one dead body, zero plans.</p>

            <h1 onClick={() => toggleDropdown("wkb")}>
              Learn More
              <span className={`arrow ${openDropdown === "wkb" ? "rotated" : ""}`}>
                ▼
              </span>
            </h1>
          </div>

          <img src="/images/WKB_3.jpg" alt="WKB" />
        </section>

        {openDropdown === "wkb" && (
          <div
            className="dropdown-content"
            dropdown-color="var(--yellow)"
          >
            <div
              className="dropdown-text"
              dropdown-text-color="var(--dark-red)"
            >
              <h1>Who Killed Bradley?</h1>
              <p>
                A whodunnit comedy following two college roommates
                attempting to solve a murder — badly.
              </p>
            </div>

            <img src="/images/WKB_Poster_FINALrescale.jpg" />
          </div>
        )}
      </div>

    </main>
  );
}
