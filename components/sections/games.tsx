"use client";

import { Crown, Grid3X3, Keyboard, Sparkles, type LucideIcon } from "lucide-react";
import { useContent } from "../content";
import { Reveal, SectionHeading } from "../ui";
import { Badge } from "../ui/primitives";

const gameIcons: Record<string, LucideIcon> = {
  "neon-sequence": Sparkles,
  "type-strike": Keyboard,
  "tic-tac-shift": Grid3X3,
  "chess-march": Crown,
};

export function GamesSection() {
  const t = useContent();
  const featuredExperiments = t.games.items.slice(0, 1);

  return (
    <section className="section games-section experiments-section" id="games">
      <div className="shell">
        <SectionHeading eyebrow={t.games.eyebrow} title={t.games.title} copy={t.games.copy} />
        <div className="experiments-grid">
          {featuredExperiments.map((game, index) => {
            const Icon = gameIcons[game.key];
            return (
              <Reveal key={game.key} delay={index * 0.035}>
                <article className="experiment-item ds-card">
                  <span className="experiment-icon" aria-hidden="true"><Icon size={17} /></span>
                  <div className="experiment-copy">
                    <span>{game.number}</span>
                    <h3>{game.title}</h3>
                    <p>{game.concepts.join(" · ")}</p>
                  </div>
                  <Badge tone={game.key === "neon-sequence" || game.key === "tic-tac-shift" ? "primary" : "neutral"}>
                    {game.status}
                  </Badge>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
