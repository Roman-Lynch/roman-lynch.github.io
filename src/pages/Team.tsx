import TeamCard from "../components/TeamCard.tsx";
import "../styles/team_styles.css";

export default function Team() {
  return (
    <main>
      <h1>Meet Our Team</h1>

      <section className="team-container">
        <div className="team-row">

          <TeamCard
            name="Zach Mund"
            role="Actor / Producer"
            image="/images/zach_headshot.jpeg"
            frontText="A versatile actor, musician, and producer..."
            backText="Zach is an actor, writer, and producer..."
            links={[
              { label: "Instagram", url: "https://instagram.com/zachmundart" },
              { label: "IMDB", url: "https://www.imdb.com/name/nm12904769/" }
            ]}
          />

          <TeamCard
            name="Ethan McAleavy"
            role="Post Production Manager"
            image="/images/ethan_headshot.jpg"
            frontText="Passionate about post-production..."
            backText="Ethan has worked on plugins, grading..."
          />

        </div>
      </section>
    </main>
  );
}
