import { Link } from "react-router-dom";
import "../styles/navbar_styles.css";

export default function Navbar() {
  return (
    <header>
      <nav>
        <ul>
          <li className="logo">
            <Link to="/">M</Link>
          </li>

          <li className="dropdown">
            <Link to="/projects">Projects</Link>
            <ul className="dropdown-content">
              <li><Link to="/projects#feature-films">Feature Films</Link></li>
              <li><Link to="/projects#shorts">Shorts</Link></li>
              <li><Link to="/projects#commercial">Commercial</Link></li>
            </ul>
          </li>

          <li><Link to="/team">Team</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
