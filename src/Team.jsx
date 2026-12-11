import React from "react";
import "./team.css";

const people = [
  {
    "name": "Isabel Armenteros",
    "role": "Care Operations Research",
    "bio": "Isabel maps how open care tasks move between services and why the handoff can stall.",
    "image": "/team-portraits/isabel-armenteros.jpg"
  },
  {
    "name": "Gabriel Mendy",
    "role": "Product Engineering",
    "bio": "Gabriel connects the follow-up queue to the source records and tracks when responsibility changes.",
    "image": "/team-portraits/gabriel-mendy.jpg"
  },
  {
    "name": "Clara Ospina",
    "role": "Workflow Design",
    "bio": "Clara designs how teams can compare outstanding actions without losing the context behind each one.",
    "image": "/team-portraits/clara-ospina.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-carekiln" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Madrid, Spain</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the CareKiln team</Heading>
          <p>We study how care teams identify a follow-up gap and agree on who can take the next step.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team/">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
