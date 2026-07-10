export function ProjectVisual({ type, color }: { type: string; color: string }) {
  if (type === "games") {
    return (
      <div className="project-visual visual-games" style={{ "--project-color": color } as React.CSSProperties} aria-hidden="true">
        <div className="visual-noise" />
        <div className="games-visual-label"><span>GAMES LAB</span><small>EM CONSTRUÇÃO</small></div>
        <div className="games-console">
          <div className="games-console-bar"><i /><span>TR / LAB 01</span><b>•••</b></div>
          <div className="pixel-snake">
            <i /><i /><i /><i /><i /><i /><i />
          </div>
          <div className="game-board">
            {Array.from({ length: 9 }).map((_, index) => <i key={index} />)}
          </div>
          <span className="games-score">LEARN · BUILD · REPEAT</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-dashboard" style={{ "--project-color": color } as React.CSSProperties} aria-hidden="true">
      <div className="visual-noise" />
      <div className="mock dashboard-mock">
        <div className="mock-sidebar" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="mock-content">
          <div className="mock-top"><span>BUILD / VERSION 01</span><b>•••</b></div>
          <strong>T-RAMOS DEV</strong>
          <div className="chart">
            <svg viewBox="0 0 360 110" preserveAspectRatio="none">
              <path d="M0 90 C35 82 36 38 75 58 S130 83 156 40 S210 73 240 42 S300 52 360 8" />
            </svg>
          </div>
          <div className="mock-metrics" aria-hidden="true"><i /><i /><i /></div>
        </div>
      </div>
    </div>
  );
}
