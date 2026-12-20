import { useRef, useState, useEffect } from 'react';
import { Eraser, PenTool, Trash2 } from 'lucide-react';

const INK_COLORS = [
  { id: 'ink', color: '#1f2a24', label: 'Charcoal' },
  { id: 'green', color: '#2b6751', label: 'Sage' },
  { id: 'amber', color: '#b87a1e', label: 'Honey' },
  { id: 'terra', color: '#be4f38', label: 'Terracotta' },
];

export default function Scratchpad({ problemId }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef(null);
  const [tool, setTool] = useState('pen');
  const [ink, setInk] = useState(INK_COLORS[0].color);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    clearCanvas();
  }, [problemId]);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture?.(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    lastPtRef.current = pt;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, tool === 'eraser' ? 10 : 1.5, 0, Math.PI * 2);
    ctx.fillStyle = tool === 'eraser' ? '#fffdf8' : ink;
    ctx.fill();
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pt = getPoint(e);
    const prev = lastPtRef.current || pt;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 22;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
    }
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    lastPtRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPtRef.current = null;
  };

  return (
    <div className="scratchpad-box">
      <div className="scratchpad-toolbar">
        <span className="scratchpad-label">Scratchpad · Work it out here</span>
        <div className="scratchpad-controls">
          <div className="ink-swatches" role="group" aria-label="Pen color">
            {INK_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`ink-swatch ${tool === 'pen' && ink === c.color ? 'active' : ''}`}
                style={{ backgroundColor: c.color }}
                title={c.label}
                aria-label={c.label}
                onClick={() => {
                  setTool('pen');
                  setInk(c.color);
                }}
              />
            ))}
          </div>
          <button
            type="button"
            className={`mini-btn ${tool === 'pen' ? 'active' : ''}`}
            onClick={() => setTool('pen')}
          >
            <PenTool size={14} /> Pen
          </button>
          <button
            type="button"
            className={`mini-btn ${tool === 'eraser' ? 'active' : ''}`}
            onClick={() => setTool('eraser')}
          >
            <Eraser size={14} /> Eraser
          </button>
          <button type="button" className="mini-btn" onClick={clearCanvas}>
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={900}
        height={320}
        className="scratchpad-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      />
    </div>
  );
}
