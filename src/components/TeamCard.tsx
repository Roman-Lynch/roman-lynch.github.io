import { useState } from "react";
import "../styles/team_styles.css";

interface Props {
  name: string;
  role: string;
  image: string;
  frontText: string;
  backText: string;
  links?: { label: string; url: string }[];
}

export default function TeamCard({
  name,
  role,
  image,
  frontText,
  backText,
  links = [],
}: Props) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="team-member">
      <div className={`card ${flipped ? "flipped" : ""}`}>
        {/* FRONT */}
        <div className="card-front">
          <img src={image} alt={name} />
          <h2>{name}</h2>
          <h3>{role}</h3>
          <p>{frontText}</p>
          <button onClick={() => setFlipped(true)}>Learn More</button>
        </div>

        {/* BACK */}
        <div className="card-back">
          <h2>{name}</h2>
          <p>{backText}</p>

          {links.map(link => (
            <p key={link.url}>
              <a href={link.url} target="_blank">{link.label}</a>
            </p>
          ))}

          <button onClick={() => setFlipped(false)}>Return</button>
        </div>
      </div>
    </div>
  );
}
