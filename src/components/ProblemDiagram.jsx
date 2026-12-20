// Publication-grade botanical-themed SVG diagrams for AMC 8 geometry & visual problems.
// Supports both authentic past AMC 8 problems and parameterized generated twins.

const INK = '#1f2a24';
const MUTED = '#66736b';
const GREEN = '#2b6751';
const GREEN_SOFT = 'rgba(43, 103, 81, 0.22)';
const AMBER = '#c48216';
const AMBER_SOFT = 'rgba(196, 130, 22, 0.26)';
const TERRACOTTA = '#be4f38';
const TERRACOTTA_SOFT = 'rgba(190, 79, 56, 0.2)';
const PAPER = '#fffdf8';

export default function ProblemDiagram({ diagram }) {
  if (!diagram || !diagram.type) return null;

  switch (diagram.type) {
    case 'nested-squares': {
      const sides = diagram.sides || [4, 7, 9, 10];
      const maxS = Math.max(...sides);
      const scale = 170 / maxS;
      const ox = 45;
      const oy = 195;
      // Draw largest to smallest, alternating shaded / paper
      const descending = [...sides].reverse();
      return (
        <figure className="problem-diagram" aria-label="Nested alternating squares diagram">
          <svg viewBox="0 0 260 225" width="240" height="208">
            {descending.map((s, idx) => {
              const px = s * scale;
              const isShaded = idx % 2 === 0;
              return (
                <rect
                  key={s}
                  x={ox}
                  y={oy - px}
                  width={px}
                  height={px}
                  fill={isShaded ? GREEN_SOFT : PAPER}
                  stroke={INK}
                  strokeWidth="1.8"
                />
              );
            })}
            {/* Side length labels along bottom and left */}
            {sides.map((s) => {
              const px = s * scale;
              return (
                <g key={`lbl-${s}`}>
                  <line x1={ox + px} y1={oy} x2={ox + px} y2={oy + 6} stroke={MUTED} strokeWidth="1.2" />
                  <text x={ox + px} y={oy + 19} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>
                    {s}
                  </text>
                </g>
              );
            })}
            <text x={ox - 12} y={oy - (maxS * scale) / 2} textAnchor="end" fontSize="12" fontWeight="700" fill={INK}>
              {maxS}
            </text>
          </svg>
        </figure>
      );
    }

    case 'tilted-logo': {
      // 5 tilted squares forming an X on a 6x6 unit grid
      const cell = 28;
      const pad = 26;
      const n = 6;
      const centers = [
        [3, 3],
        [2, 2],
        [4, 2],
        [2, 4],
        [4, 4],
      ];
      return (
        <figure className="problem-diagram" aria-label="Tilted squares X-logo on grid">
          <svg viewBox="0 0 225 225" width="215" height="215">
            {Array.from({ length: n + 1 }).map((_, i) => (
              <g key={i}>
                <line
                  x1={pad + i * cell}
                  y1={pad}
                  x2={pad + i * cell}
                  y2={pad + n * cell}
                  stroke="rgba(31,42,36,0.16)"
                  strokeWidth="1"
                />
                <line
                  x1={pad}
                  y1={pad + i * cell}
                  x2={pad + n * cell}
                  y2={pad + i * cell}
                  stroke="rgba(31,42,36,0.16)"
                  strokeWidth="1"
                />
              </g>
            ))}
            {centers.map(([cx, cy], idx) => {
              const x = pad + cx * cell;
              const y = pad + cy * cell;
              const pts = `${x},${y - cell} ${x + cell},${y} ${x},${y + cell} ${x - cell},${y}`;
              return (
                <polygon
                  key={idx}
                  points={pts}
                  fill={AMBER_SOFT}
                  stroke={AMBER}
                  strokeWidth="2"
                />
              );
            })}
            <text x={pad + cell / 2} y={pad - 8} textAnchor="middle" fontSize="11" fontWeight="600" fill={MUTED}>
              {diagram.unit ? `${diagram.unit} cm` : '1 in'}
            </text>
          </svg>
        </figure>
      );
    }

    case 'iced-cube': {
      const n = diagram.n || 4;
      // Clean isometric n x n x n cube with frosted top and 2 visible side faces
      const s = 110 / n;
      const dx = s * 0.86;
      const dy = s * 0.48;
      const cx = 135;
      const topY = 26;
      const lines = [];
      // Top face polygon
      const pTop = [
        [cx, topY],
        [cx + n * dx, topY + n * dy],
        [cx, topY + 2 * n * dy],
        [cx - n * dx, topY + n * dy],
      ];
      // Left face polygon
      const pLeft = [
        [cx - n * dx, topY + n * dy],
        [cx, topY + 2 * n * dy],
        [cx, topY + 2 * n * dy + n * s],
        [cx - n * dx, topY + n * dy + n * s],
      ];
      // Right face polygon
      const pRight = [
        [cx, topY + 2 * n * dy],
        [cx + n * dx, topY + n * dy],
        [cx + n * dx, topY + n * dy + n * s],
        [cx, topY + 2 * n * dy + n * s],
      ];
      const poly = (pts) => pts.map((p) => p.join(',')).join(' ');
      for (let i = 1; i < n; i++) {
        // Top grid lines
        lines.push(
          <line key={`t1-${i}`} x1={cx - i * dx} y1={topY + i * dy} x2={cx + (n - i) * dx} y2={topY + (n + i) * dy} stroke={INK} strokeOpacity="0.35" strokeWidth="1" />,
          <line key={`t2-${i}`} x1={cx + i * dx} y1={topY + i * dy} x2={cx - (n - i) * dx} y2={topY + (n + i) * dy} stroke={INK} strokeOpacity="0.35" strokeWidth="1" />,
          // Left vertical & horizontal
          <line key={`lv-${i}`} x1={cx - i * dx} y1={topY + (2 * n - i) * dy} x2={cx - i * dx} y2={topY + (2 * n - i) * dy + n * s} stroke={INK} strokeOpacity="0.35" strokeWidth="1" />,
          <line key={`lh-${i}`} x1={cx - n * dx} y1={topY + n * dy + i * s} x2={cx} y2={topY + 2 * n * dy + i * s} stroke={INK} strokeOpacity="0.35" strokeWidth="1" />,
          // Right vertical & horizontal
          <line key={`rv-${i}`} x1={cx + i * dx} y1={topY + (2 * n - i) * dy} x2={cx + i * dx} y2={topY + (2 * n - i) * dy + n * s} stroke={INK} strokeOpacity="0.35" strokeWidth="1" />,
          <line key={`rh-${i}`} x1={cx} y1={topY + 2 * n * dy + i * s} x2={cx + n * dx} y2={topY + n * dy + i * s} stroke={INK} strokeOpacity="0.35" strokeWidth="1" />
        );
      }
      return (
        <figure className="problem-diagram" aria-label={`${n} by ${n} by ${n} iced cake cube`}>
          <svg viewBox="0 0 270 250" width="230" height="212">
            <polygon points={poly(pTop)} fill="#f6e3b4" stroke={INK} strokeWidth="1.8" />
            <polygon points={poly(pLeft)} fill="#e7c680" stroke={INK} strokeWidth="1.8" />
            <polygon points={poly(pRight)} fill="#d8ae5b" stroke={INK} strokeWidth="1.8" />
            {lines}
            <text x={cx} y={244} textAnchor="middle" fontSize="12" fontWeight="600" fill={MUTED}>
              {n} × {n} × {n} cube (no icing on bottom)
            </text>
          </svg>
        </figure>
      );
    }

    case 'coord-triangle': {
      const { ax = 5, bx = 11, y0 = 7, cx = 3, cy = 11 } = diagram;
      const minX = Math.min(0, ax, bx, cx) - 1;
      const maxX = Math.max(ax, bx, cx) + 2;
      const minY = Math.min(0, y0) - 1;
      const maxY = Math.max(y0, cy) + 2;
      const mapX = (x) => 36 + ((x - minX) / (maxX - minX)) * 210;
      const mapY = (y) => 176 - ((y - minY) / (maxY - minY)) * 145;
      const Ax = mapX(ax), Ay = mapY(y0);
      const Bx = mapX(bx), By = mapY(y0);
      const Cx = mapX(cx), Cy = mapY(cy);
      return (
        <figure className="problem-diagram" aria-label="Coordinate triangle ABC">
          <svg viewBox="0 0 275 200" width="260" height="190">
            {/* Axes */}
            <line x1="28" y1={mapY(0)} x2="258" y2={mapY(0)} stroke={MUTED} strokeWidth="1.2" />
            <line x1={mapX(0)} y1="184" x2={mapX(0)} y2="18" stroke={MUTED} strokeWidth="1.2" />
            {/* Height dashed line */}
            <line x1={Cx} y1={Cy} x2={Cx} y2={Ay} stroke={TERRACOTTA} strokeDasharray="4 3" strokeWidth="1.5" />
            <line x1={Math.min(Cx, Ax) - 8} y1={Ay} x2={Bx + 8} y2={Ay} stroke={MUTED} strokeDasharray="3 3" strokeWidth="1" />
            {/* Triangle */}
            <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`} fill={GREEN_SOFT} stroke={GREEN} strokeWidth="2" />
            <circle cx={Ax} cy={Ay} r="3.5" fill={INK} />
            <circle cx={Bx} cy={By} r="3.5" fill={INK} />
            <circle cx={Cx} cy={Cy} r="3.5" fill={TERRACOTTA} />
            <text x={Ax} y={Ay + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>A({ax},{y0})</text>
            <text x={Bx} y={By + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>B({bx},{y0})</text>
            <text x={Cx + 6} y={Cy - 7} fontSize="11.5" fontWeight="700" fill={TERRACOTTA}>C({cx}, y)</text>
          </svg>
        </figure>
      );
    }

    case 'concentric-circles': {
      const [r1, r2, r3] = diagram.radii || [1, 2, 3];
      const angle = diagram.angleDeg || 108;
      const scale = 82 / r3;
      const R1 = r1 * scale;
      const R2 = r2 * scale;
      const R3 = r3 * scale;
      const cx = 120;
      const cy = 105;
      const startRad = (-angle / 2) * (Math.PI / 180) - Math.PI / 2;
      const endRad = (angle / 2) * (Math.PI / 180) - Math.PI / 2;
      const pt = (r, rad) => [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
      const [bx, by] = pt(R3, startRad);
      const [cxp, cyp] = pt(R3, endRad);
      const [b2x, b2y] = pt(R2, startRad);
      const [c2x, c2y] = pt(R2, endRad);
      const largeArc = angle > 180 ? 1 : 0;
      const sectorPath = `M ${b2x} ${b2y} L ${bx} ${by} A ${R3} ${R3} 0 ${largeArc} 1 ${cxp} ${cyp} L ${c2x} ${c2y} A ${R2} ${R2} 0 ${largeArc} 0 ${b2x} ${b2y} Z`;
      return (
        <figure className="problem-diagram" aria-label="Three concentric circles with shaded ring and sector">
          <svg viewBox="0 0 240 212" width="225" height="200">
            <circle cx={cx} cy={cy} r={R3} fill={PAPER} stroke={INK} strokeWidth="1.8" />
            <path d={sectorPath} fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r={R2} fill={GREEN_SOFT} stroke={INK} strokeWidth="1.6" />
            <circle cx={cx} cy={cy} r={R1} fill={PAPER} stroke={INK} strokeWidth="1.6" />
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke={INK} strokeDasharray="3 3" strokeWidth="1.2" />
            <line x1={cx} y1={cy} x2={cxp} y2={cyp} stroke={INK} strokeDasharray="3 3" strokeWidth="1.2" />
            <circle cx={cx} cy={cy} r="3" fill={INK} />
            <text x={cx - 10} y={cy + 4} fontSize="12" fontWeight="700" fill={INK}>O</text>
            <text x={bx - 12} y={by - 4} fontSize="12" fontWeight="700" fill={INK}>B</text>
            <text x={cxp + 6} y={cyp - 4} fontSize="12" fontWeight="700" fill={INK}>C</text>
            <text x={cx} y={204} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>
              Radii: {r1}, {r2}, {r3}
            </text>
          </svg>
        </figure>
      );
    }

    case 'semicircle-rect': {
      const { da = 16, fd = 9 } = diagram;
      const rad = da / 2 + fd;
      const h = Math.sqrt(Math.max(1, rad * rad - (da / 2) * (da / 2)));
      const scale = 105 / rad;
      const cx = 140;
      const baseY = 145;
      const R = rad * scale;
      const halfW = (da / 2) * scale;
      const H = h * scale;
      return (
        <figure className="problem-diagram" aria-label="Rectangle ABCD inscribed in semicircle FE">
          <svg viewBox="0 0 280 175" width="265" height="165">
            {/* Semicircle */}
            <path
              d={`M ${cx - R} ${baseY} A ${R} ${R} 0 0 1 ${cx + R} ${baseY} Z`}
              fill="rgba(43, 103, 81, 0.08)"
              stroke={INK}
              strokeWidth="2"
            />
            {/* Inscribed rectangle */}
            <rect
              x={cx - halfW}
              y={baseY - H}
              width={2 * halfW}
              height={H}
              fill={AMBER_SOFT}
              stroke={AMBER}
              strokeWidth="2"
            />
            {/* Labels */}
            <text x={cx - R - 6} y={baseY + 16} fontSize="12" fontWeight="700" fill={INK}>F</text>
            <text x={cx - halfW - 4} y={baseY + 16} fontSize="12" fontWeight="700" fill={INK}>D</text>
            <text x={cx + halfW - 3} y={baseY + 16} fontSize="12" fontWeight="700" fill={INK}>A</text>
            <text x={cx + R - 2} y={baseY + 16} fontSize="12" fontWeight="700" fill={INK}>E</text>
            <text x={cx - halfW - 14} y={baseY - H - 4} fontSize="12" fontWeight="700" fill={INK}>C</text>
            <text x={cx + halfW + 4} y={baseY - H - 4} fontSize="12" fontWeight="700" fill={INK}>B</text>
            {/* Dimension labels */}
            <text x={cx - halfW - (R - halfW) / 2} y={baseY + 16} textAnchor="middle" fontSize="11" fontWeight="600" fill={TERRACOTTA}>{fd}</text>
            <text x={cx} y={baseY + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={GREEN}>{da}</text>
            <text x={cx + halfW + (R - halfW) / 2} y={baseY + 16} textAnchor="middle" fontSize="11" fontWeight="600" fill={TERRACOTTA}>{fd}</text>
          </svg>
        </figure>
      );
    }

    case 'midpoint-rect': {
      const { base = 5, height = 4 } = diagram;
      return (
        <figure className="problem-diagram" aria-label="Midpoints forming parallelogram inside rectangle">
          <svg viewBox="0 0 260 155" width="245" height="145">
            <polygon
              points="52,120 162,120 208,38 98,38"
              fill={GREEN_SOFT}
              stroke={GREEN}
              strokeWidth="2"
            />
            <line x1="98" y1="38" x2="98" y2="120" stroke={TERRACOTTA} strokeDasharray="4 3" strokeWidth="1.5" />
            <circle cx="52" cy="120" r="3.5" fill={INK} />
            <circle cx="162" cy="120" r="3.5" fill={INK} />
            <circle cx="208" cy="38" r="3.5" fill={INK} />
            <circle cx="98" cy="38" r="3.5" fill={INK} />
            <text x="108" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>base = {base}</text>
            <text x="116" y="84" fontSize="12" fontWeight="700" fill={TERRACOTTA}>h = {height}</text>
            <text x="130" y="22" textAnchor="middle" fontSize="11" fontWeight="600" fill={MUTED}>Parallelogram of the 4 side midpoints</text>
          </svg>
        </figure>
      );
    }

    case 'cube-vertices': {
      // Clean wireframe cube PQRSTUVW
      const front = [
        [68, 72, 'P'],
        [158, 72, 'Q'],
        [158, 162, 'R'],
        [68, 162, 'S'],
      ];
      const back = [
        [108, 36, 'T'],
        [198, 36, 'U'],
        [198, 126, 'V'],
        [108, 126, 'W'],
      ];
      return (
        <figure className="problem-diagram" aria-label="Labeled cube PQRSTUVW">
          <svg viewBox="0 0 260 200" width="235" height="180">
            {/* Hidden back edges */}
            <line x1={back[3][0]} y1={back[3][1]} x2={back[0][0]} y2={back[0][1]} stroke={MUTED} strokeDasharray="4 3" strokeWidth="1.4" />
            <line x1={back[3][0]} y1={back[3][1]} x2={back[2][0]} y2={back[2][1]} stroke={MUTED} strokeDasharray="4 3" strokeWidth="1.4" />
            <line x1={back[3][0]} y1={back[3][1]} x2={front[3][0]} y2={front[3][1]} stroke={MUTED} strokeDasharray="4 3" strokeWidth="1.4" />
            {/* Visible back & connecting edges */}
            <polyline points={`${back[0][0]},${back[0][1]} ${back[1][0]},${back[1][1]} ${back[2][0]},${back[2][1]}`} fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1={front[0][0]} y1={front[0][1]} x2={back[0][0]} y2={back[0][1]} stroke={INK} strokeWidth="1.8" />
            <line x1={front[1][0]} y1={front[1][1]} x2={back[1][0]} y2={back[1][1]} stroke={INK} strokeWidth="1.8" />
            <line x1={front[2][0]} y1={front[2][1]} x2={back[2][0]} y2={back[2][1]} stroke={INK} strokeWidth="1.8" />
            {/* Front face */}
            <polygon points={front.map((p) => `${p[0]},${p[1]}`).join(' ')} fill="rgba(43,103,81,0.06)" stroke={INK} strokeWidth="1.9" />
            {/* Highlight vertex P */}
            <circle cx={front[0][0]} cy={front[0][1]} r="5" fill={TERRACOTTA} />
            {front.map(([x, y, lbl], i) => (
              <text key={lbl} x={i === 0 || i === 3 ? x - 14 : x + 9} y={i < 2 ? y - 6 : y + 14} fontSize="12.5" fontWeight="700" fill={i === 0 ? TERRACOTTA : INK}>
                {lbl}
              </text>
            ))}
            {back.map(([x, y, lbl], i) => (
              <text key={lbl} x={i === 0 ? x - 4 : x + 8} y={i < 2 ? y - 7 : y + 12} fontSize="12" fontWeight="700" fill={i === 3 ? MUTED : INK}>
                {lbl}
              </text>
            ))}
          </svg>
        </figure>
      );
    }

    case 'tape-roll': {
      const { outerD = 4, innerD = 2 } = diagram;
      const R = 74;
      const r = Math.max(22, (innerD / outerD) * R);
      return (
        <figure className="problem-diagram" aria-label="Cross-section of rolled tape">
          <svg viewBox="0 0 240 190" width="220" height="174">
            <circle cx="120" cy="92" r={R} fill={AMBER_SOFT} stroke={AMBER} strokeWidth="2.2" />
            <circle cx="120" cy="92" r={r} fill={PAPER} stroke={INK} strokeWidth="1.8" />
            {/* Outer diameter line */}
            <line x1={120 - R} y1="176" x2={120 + R} y2="176" stroke={INK} strokeWidth="1.3" />
            <text x="120" y="188" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>outer diameter = {outerD} in</text>
            {/* Inner diameter line */}
            <line x1={120 - r} y1="92" x2={120 + r} y2="92" stroke={TERRACOTTA} strokeDasharray="3 2" strokeWidth="1.5" />
            <text x="120" y="87" textAnchor="middle" fontSize="11" fontWeight="700" fill={TERRACOTTA}>{innerD} in</text>
          </svg>
        </figure>
      );
    }

    case 'two-mountains': {
      const { h1 = 8, h2 = 12, hOverlap = 5 } = diagram;
      const scale = 9.2;
      const baseY = 152;
      // Peak 1 at x1, Peak 2 at x2; overlap height hOverlap => x2 - x1 = h1 + h2 - 2*hOverlap
      const p1x = 92;
      const p2x = p1x + (h1 + h2 - 2 * hOverlap) * scale;
      const H1 = h1 * scale;
      const H2 = h2 * scale;
      const HO = hOverlap * scale;
      const meetX = p1x + (h1 - hOverlap) * scale;
      return (
        <figure className="problem-diagram" aria-label="Two overlapping right-triangle mountains">
          <svg viewBox="0 0 320 180" width="300" height="168">
            <line x1="12" y1={baseY} x2="310" y2={baseY} stroke={INK} strokeWidth="2" />
            {/* Mountain 1 */}
            <polygon
              points={`${p1x - H1},${baseY} ${p1x},${baseY - H1} ${p1x + H1},${baseY}`}
              fill={GREEN_SOFT}
              stroke={GREEN}
              strokeWidth="2"
            />
            {/* Mountain 2 */}
            <polygon
              points={`${p2x - H2},${baseY} ${p2x},${baseY - H2} ${p2x + H2},${baseY}`}
              fill={AMBER_SOFT}
              stroke={AMBER}
              strokeWidth="2"
            />
            {/* Height markers */}
            <line x1={p1x} y1={baseY - H1} x2={p1x} y2={baseY} stroke={GREEN} strokeDasharray="3 3" strokeWidth="1.3" />
            <line x1={p2x} y1={baseY - H2} x2={p2x} y2={baseY} stroke={AMBER} strokeDasharray="3 3" strokeWidth="1.3" />
            <line x1={meetX} y1={baseY - HO} x2={meetX} y2={baseY} stroke={TERRACOTTA} strokeDasharray="3 2" strokeWidth="1.8" />
            <circle cx={meetX} cy={baseY - HO} r="3.5" fill={TERRACOTTA} />
            <text x={p1x} y={baseY - H1 - 8} textAnchor="middle" fontSize="12" fontWeight="700" fill={GREEN}>{h1} ft</text>
            <text x={p2x} y={baseY - H2 - 8} textAnchor="middle" fontSize="12" fontWeight="700" fill={AMBER}>{h2} ft</text>
            <text x={meetX + 8} y={baseY - HO / 2 + 4} fontSize="12.5" fontWeight="800" fill={TERRACOTTA}>h</text>
            <text x={p1x - H1 + 18} y={baseY - 5} fontSize="10" fontWeight="600" fill={MUTED}>45°</text>
            <text x={p2x + H2 - 30} y={baseY - 5} fontSize="10" fontWeight="600" fill={MUTED}>45°</text>
          </svg>
        </figure>
      );
    }

    case 'tile-border': {
      const n = 3;
      const tile = 36;
      const border = 12;
      const total = n * tile + (n + 1) * border;
      const ox = 36;
      const oy = 18;
      const tiles = [];
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          tiles.push(
            <rect
              key={`${r}-${c}`}
              x={ox + border + c * (tile + border)}
              y={oy + border + r * (tile + border)}
              width={tile}
              height={tile}
              rx="2"
              fill={GREEN_SOFT}
              stroke={GREEN}
              strokeWidth="1.5"
            />
          );
        }
      }
      return (
        <figure className="problem-diagram" aria-label="Square tiles separated by uniform borders">
          <svg viewBox="0 0 230 198" width="210" height="180">
            <rect x={ox} y={oy} width={total} height={total} fill={PAPER} stroke={INK} strokeWidth="2" />
            {tiles}
            <text x={ox + border + tile / 2} y={oy + border + tile / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={GREEN}>s</text>
            <text x={ox + border / 2} y={oy - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={TERRACOTTA}>d</text>
            <text x={ox + total / 2} y={oy + total + 18} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>
              Example shown for n = 3
            </text>
          </svg>
        </figure>
      );
    }

    case 'grid-segment': {
      // 2x4 grid showing segment from (0,4) to (2,0) with 4 shaded cells
      const cell = 32;
      const ox = 56;
      const oy = 20;
      const shaded = [
        [0, 0],
        [0, 1],
        [1, 2],
        [1, 3],
      ];
      return (
        <figure className="problem-diagram" aria-label="Graph paper segment coloring 4 unit cells">
          <svg viewBox="0 0 180 185" width="165" height="170">
            {shaded.map(([c, r], idx) => (
              <rect key={idx} x={ox + c * cell} y={oy + r * cell} width={cell} height={cell} fill={AMBER_SOFT} />
            ))}
            {[0, 1, 2].map((c) => (
              <line key={`v-${c}`} x1={ox + c * cell} y1={oy} x2={ox + c * cell} y2={oy + 4 * cell} stroke={INK} strokeOpacity="0.35" strokeWidth="1.2" />
            ))}
            {[0, 1, 2, 3, 4].map((r) => (
              <line key={`h-${r}`} x1={ox} y1={oy + r * cell} x2={ox + 2 * cell} y2={oy + r * cell} stroke={INK} strokeOpacity="0.35" strokeWidth="1.2" />
            ))}
            <line x1={ox} y1={oy} x2={ox + 2 * cell} y2={oy + 4 * cell} stroke={TERRACOTTA} strokeWidth="2.4" />
            <circle cx={ox} cy={oy} r="4" fill={TERRACOTTA} />
            <circle cx={ox + 2 * cell} cy={oy + 4 * cell} r="4" fill={TERRACOTTA} />
            <text x={ox - 8} y={oy + 4} textAnchor="end" fontSize="11" fontWeight="700" fill={INK}>(0,4)</text>
            <text x={ox + 2 * cell + 6} y={oy + 4 * cell + 4} fontSize="11" fontWeight="700" fill={INK}>(2,0)</text>
            <text x={ox + cell} y={oy + 4 * cell + 24} textAnchor="middle" fontSize="11" fontWeight="600" fill={MUTED}>
              4 cells colored
            </text>
          </svg>
        </figure>
      );
    }

    case 'king-grid': {
      const size = diagram.size || 3;
      const cell = size === 3 ? 44 : 36;
      const ox = 40;
      const oy = 18;
      const mid = Math.floor(size / 2);
      const cells = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const isCenter = r === mid && c === mid;
          const isAttacked = !isCenter && Math.max(Math.abs(r - mid), Math.abs(c - mid)) === 1;
          cells.push(
            <g key={`${r}-${c}`}>
              <rect
                x={ox + c * cell}
                y={oy + r * cell}
                width={cell}
                height={cell}
                fill={isCenter ? AMBER_SOFT : isAttacked ? TERRACOTTA_SOFT : PAPER}
                stroke={INK}
                strokeWidth="1.5"
              />
              {isCenter && (
                <text x={ox + c * cell + cell / 2} y={oy + r * cell + cell / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="800" fill={INK}>
                  ♔
                </text>
              )}
              {isAttacked && (
                <text x={ox + c * cell + cell / 2} y={oy + r * cell + cell / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={TERRACOTTA}>
                  ×
                </text>
              )}
            </g>
          );
        }
      }
      const total = size * cell;
      return (
        <figure className="problem-diagram" aria-label={`${size} by ${size} chessboard king attack diagram`}>
          <svg viewBox={`0 0 ${total + 80} ${total + 45}`} width={total + 60} height={total + 35}>
            {cells}
            <text x={ox + total / 2} y={oy + total + 20} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>
              {size} × {size} grid (× = attacked)
            </text>
          </svg>
        </figure>
      );
    }

    case 'hex-dots': {
      // Draw 3 centered hexagons: 1 dot, 7 dots, 19 dots
      const renderHex = (cx, cy, rings, step) => {
        const dots = [];
        for (let q = -(rings - 1); q <= rings - 1; q++) {
          for (let r = -(rings - 1); r <= rings - 1; r++) {
            const s = -q - r;
            if (Math.max(Math.abs(q), Math.abs(r), Math.abs(s)) <= rings - 1) {
              const x = cx + step * (q + r / 2);
              const y = cy + step * (r * 0.866);
              dots.push(
                <circle
                  key={`${q}-${r}`}
                  cx={x}
                  cy={y}
                  r="4"
                  fill={Math.max(Math.abs(q), Math.abs(r), Math.abs(s)) === rings - 1 ? AMBER : GREEN}
                />
              );
            }
          }
        }
        return dots;
      };
      return (
        <figure className="problem-diagram" aria-label="Three growing hexagonal dot patterns: 1, 7, and 19 dots">
          <svg viewBox="0 0 320 120" width="305" height="114">
            {renderHex(42, 52, 1, 14)}
            <text x="42" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>1 dot</text>
            {renderHex(130, 52, 2, 15)}
            <text x="130" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>7 dots</text>
            {renderHex(246, 52, 3, 15)}
            <text x="246" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>19 dots</text>
          </svg>
        </figure>
      );
    }

    case 'tiling-grid': {
      const rows = diagram.rows || 3;
      const cols = diagram.cols || 7;
      const cell = cols > 9 ? 20 : 25;
      const ox = 20;
      const oy = 16;
      const w = cols * cell;
      const h = rows * cell;
      return (
        <figure className="problem-diagram" aria-label={`${rows} by ${cols} tiling grid and tile shapes`}>
          <svg viewBox={`0 0 ${Math.max(290, w + 40)} ${h + 88}`} width={Math.max(280, w + 36)} height={h + 82}>
            {Array.from({ length: cols + 1 }).map((_, c) => (
              <line key={`v-${c}`} x1={ox + c * cell} y1={oy} x2={ox + c * cell} y2={oy + h} stroke={INK} strokeWidth="1.2" />
            ))}
            {Array.from({ length: rows + 1 }).map((_, r) => (
              <line key={`h-${r}`} x1={ox} y1={oy + r * cell} x2={ox + w} y2={oy + r * cell} stroke={INK} strokeWidth="1.2" />
            ))}
            <text x={ox + w / 2} y={oy + h + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={MUTED}>
              {rows} × {cols} board
            </text>
            {/* Three tile shapes below */}
            <g transform={`translate(${ox}, ${oy + h + 28})`}>
              <rect x="0" y="0" width="32" height="32" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.6" />
              <line x1="16" y1="0" x2="16" y2="32" stroke={GREEN} strokeOpacity="0.5" />
              <line x1="0" y1="16" x2="32" y2="16" stroke={GREEN} strokeOpacity="0.5" />
              <text x="16" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={INK}>2×2</text>

              <rect x="56" y="8" width="64" height="16" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.6" />
              {[16, 32, 48].map((x) => (
                <line key={x} x1={56 + x} y1="8" x2={56 + x} y2="24" stroke={AMBER} strokeOpacity="0.55" />
              ))}
              <text x="88" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={INK}>1×4</text>

              <rect x="144" y="8" width="16" height="16" fill={TERRACOTTA_SOFT} stroke={TERRACOTTA} strokeWidth="1.6" />
              <text x="152" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={INK}>1×1</text>
            </g>
          </svg>
        </figure>
      );
    }

    case 'three-rectangles': {
      const s = diagram.shortSide || 5;
      // Big rectangle ABCD: 2 stacked horizontal (2s x s) on left, 1 vertical (s x 2s) on right
      const unit = 56;
      const ox = 44;
      const oy = 30;
      const totalW = 3 * unit;
      const totalH = 2 * unit;
      return (
        <figure className="problem-diagram" aria-label="Three identical rectangles forming rectangle ABCD">
          <svg viewBox="0 0 265 182" width="248" height="170">
            {/* Top-left horizontal rectangle */}
            <rect x={ox} y={oy} width={2 * unit} height={unit} fill={GREEN_SOFT} stroke={INK} strokeWidth="2" />
            {/* Bottom-left horizontal rectangle */}
            <rect x={ox} y={oy + unit} width={2 * unit} height={unit} fill={AMBER_SOFT} stroke={INK} strokeWidth="2" />
            {/* Right vertical rectangle */}
            <rect x={ox + 2 * unit} y={oy} width={unit} height={2 * unit} fill={TERRACOTTA_SOFT} stroke={INK} strokeWidth="2" />
            {/* Corner labels A, B, C, D */}
            <text x={ox - 12} y={oy + 4} fontSize="13" fontWeight="800" fill={INK}>A</text>
            <text x={ox + totalW + 7} y={oy + 4} fontSize="13" fontWeight="800" fill={INK}>B</text>
            <text x={ox + totalW + 7} y={oy + totalH + 6} fontSize="13" fontWeight="800" fill={INK}>C</text>
            <text x={ox - 12} y={oy + totalH + 6} fontSize="13" fontWeight="800" fill={INK}>D</text>
            {/* Short side labels */}
            <text x={ox - 14} y={oy + unit / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={GREEN}>{s}</text>
            <text x={ox - 14} y={oy + 1.5 * unit + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={AMBER}>{s}</text>
            <text x={ox + 2.5 * unit} y={oy - 9} textAnchor="middle" fontSize="12" fontWeight="700" fill={TERRACOTTA}>{s} ft</text>
            <text x={ox + totalW / 2} y={oy + totalH + 26} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>
              3 identical rectangles · short side = {s} ft
            </text>
          </svg>
        </figure>
      );
    }

    default:
      return null;
  }
}
