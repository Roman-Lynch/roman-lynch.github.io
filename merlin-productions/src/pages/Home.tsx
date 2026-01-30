import "../styles/styles.css";

export default function Home() {
  return (
    <main>
      <section>
        <h1>MERLIN</h1>
        <p>It's simply...magic</p>

        <img src="/images/Banito1.jpg" alt="main_img" />
        <p className="sub-text">From "Banito" (2024).</p>
      </section>

      <section>
        <h2>
          <a href="/projects#feature-films">Feature Films</a>
        </h2>
        <img src="/images/MM_1.jpg" />
        <p className="sub-text">From "Mustard Man" (2024).</p>
      </section>

      <section>
        <h2>
          <a href="/projects#shorts">Shorts</a>
        </h2>
        <img src="/images/WKB_1.jpg" />
        <p className="sub-text">From "Who Killed Bradley" (2024).</p>
      </section>

      <section>
        <h2>
          <a href="/projects#commercial">Commercial</a>
        </h2>
        <img src="/images/CU-AI1.jpg" />
        <p className="sub-text">From Cosmos Institute</p>
      </section>
    </main>
  );
}
