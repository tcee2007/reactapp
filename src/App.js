import './App.css';

function App() {
  return (
    <div className="cv">
      <header className="cv-header">
        <h1>hello — I'm Tozy</h1>
        <p className="subtitle">Developer &amp; DJ</p>
        <p className="tagline">Building web things by day, moving crowds by night.</p>
        <div className="actions">
          <a className="btn" href="mailto:tozy@example.com">Email</a>
          <button
            type="button"
            className="btn ghost"
            onClick={() => window.open('/cv.pdf', '_blank')}
          >
            Download CV
          </button>
        </div>
      </header>

      <main className="cv-body">
        <section className="about">
          <h2>About</h2>
          <p>
            I'm Tozy — a full-stack developer and DJ who loves clean interfaces and great mixes. I
            build web apps, automate workflows, and play events.
          </p>
        </section>

        <section className="skills">
          <h2>Skills</h2>
          <ul>
            <li>JavaScript / React</li>
            <li>Node.js / APIs</li>
            <li>HTML &amp; CSS</li>
            <li>Audio Production &amp; DJing</li>
          </ul>
        </section>

        <section className="contact">
          <h2>Contact</h2>
          <p>Email: <a href="mailto:djtozy@gmail.com">djtozy@gmail.com</a></p>
          <p>Location: Your City</p>
        </section>
      </main>

      <footer className="cv-footer">© {new Date().getFullYear()} Tozy — Developer &amp; DJ</footer>
    </div>
  );
}

export default App;
