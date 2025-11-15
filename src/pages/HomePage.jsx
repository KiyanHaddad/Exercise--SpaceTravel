import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section>
      <h2>Welcome to Space Travel</h2>
      <p>
        Commanders use this console to coordinate the evacuation of humanity:
        manage spacecraft, track planetary populations and dispatch ships
        between worlds.
      </p>

      <div style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}>
        <article>
          <h3>Manage spacecraft</h3>
          <p>View all spacecraft, inspect details and decommission them.</p>
          <Link to="/spacecrafts">Open spacecrafts page</Link>
        </article>

        <article>
          <h3>Construct new vessels</h3>
          <p>Build new spacecraft to expand evacuation capacity.</p>
          <Link to="/spacecrafts/new">Build a spacecraft</Link>
        </article>

        <article>
          <h3>Monitor planets</h3>
          <p>
            See populations and stationed spacecraft, and dispatch ships to
            different planets.
          </p>
          <Link to="/planets">Open planets page</Link>
        </article>
      </div>
    </section>
  );
}

export default HomePage;
