import { useRef, useState, useEffect } from 'react';
import {
  Eraser,
  PenTool,
  Trash2,
  MoveVertical,
  Undo2,
  Maximize2,
  Minimize2,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

const INK_COLORS = [
  { id: 'ink', color: '#1f2a24', label: 'Charcoal' },
  { id: 'green', color: '#2b6751', label: 'Sage' },
  { id: 'amber', color: '#b87a1e', label: 'Honey' },
  { id: 'terra', color: '#be4f38', label: 'Terracotta' },
];

const CANVAS_W = 1000;
const CANVAS_H = 1600; // Tall vertical math sheet — scroll up & down, never left/right
const MIN_VIEW_H = 260;
const MAX_VIEW_H = 820;
const DEFAULT_VIEW_H = 380;

export default function Scratchpad({ problemId }) {
  const canvasRef = useRef(null);
  const scrollRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef(null);
  const historyRef = useRef([]);
  const resizingRef = useRef(null);

  const [tool, setTool] = useState('pen'); // 'pen' | 'eraser' | 'scroll'
  const [ink, setInk] = useState(INK_COLORS[0].color);
  const [viewHeight, setViewHeight] = useState(DEFAULT_VIEW_H);
  const [canUndo, setCanUndo] = useState(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    historyRef.current = [];
    setCanUndo(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    clearCanvas();
  }, [problemId]);

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    try {
      const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      historyRef.current.push(snap);
      if (historyRef.current.length > 20) historyRef.current.shift();
      setCanUndo(true);
    } catch {
      // Ignore snapshot errors
    }
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || historyRef.current.length === 0) return;
    const prev = historyRef.current.pop();
    const ctx = canvas.getContext('2d');
    ctx.putImageData(prev, 0, 0);
    setCanUndo(historyRef.current.length > 0);
  };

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
    if (tool === 'scroll') return;
    // Allow stylus/pen to draw even if finger scrolling is desired
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    pushSnapshot();
    canvas.setPointerCapture?.(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    lastPtRef.current = pt;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.arc(pt.x, pt.y, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    } else {
      ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
    }
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current || tool === 'scroll') return;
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
      ctx.lineWidth = 26;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.4;
    }
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    lastPtRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPtRef.current = null;
  };

  // Vertical-only resize drag handle along bottom edge
  const handleResizeStart = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    resizingRef.current = { startY: e.clientY, startH: viewHeight };
  };

  const handleResizeMove = (e) => {
    if (!resizingRef.current) return;
    const dy = e.clientY - resizingRef.current.startY;
    const nextH = Math.max(MIN_VIEW_H, Math.min(MAX_VIEW_H, resizingRef.current.startH + dy));
    setViewHeight(Math.round(nextH));
  };

  const handleResizeEnd = () => {
    resizingRef.current = null;
  };

  const scrollByAmount = (delta) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ top: delta, behavior: 'smooth' });
  };

  const isExpanded = viewHeight >= 560;
  const toggleExpand = () => {
    setViewHeight(isExpanded ? DEFAULT_VIEW_H : 620);
  };

  return (
    <div className="scratchpad-box">
      <div className="scratchpad-toolbar">
        <span className="scratchpad-label">Scratchpad · Scroll ↑↓ for more room</span>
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
          <button
            type="button"
            className={`mini-btn ${tool === 'scroll' ? 'active' : ''}`}
            onClick={() => setTool((t) => (t === 'scroll' ? 'pen' : 'scroll'))}
            title="Switch to touch scroll mode (up & down)"
          >
            <MoveVertical size={14} /> Scroll
          </button>
          <button
            type="button"
            className="mini-btn"
            disabled={!canUndo}
            onClick={handleUndo}
            title="Undo last stroke"
          >
            <Undo2 size={14} /> Undo
          </button>
          <button
            type="button"
            className={`mini-btn ${isExpanded ? 'active' : ''}`}
            onClick={toggleExpand}
            title={isExpanded ? 'Make scratchpad compact' : 'Expand scratchpad taller'}
          >
            {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {isExpanded ? 'Compact' : 'Taller'}
          </button>
          <button type="button" className="mini-btn" onClick={clearCanvas}>
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      {/* Vertically scrollable container (never scrolls left/right) */}
      <div
        ref={scrollRef}
        className={`scratchpad-scroll-wrap ${tool === 'scroll' ? 'is-scroll-mode' : ''}`}
        style={{ height: `${viewHeight}px` }}
      >
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className={`scratchpad-canvas ${tool === 'scroll' ? 'is-scroll-mode' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        />
      </div>

      {/* Bottom vertical resize grip + quick Up/Down scroll controls */}
      <div className="scratchpad-footer">
        <div className="scratchpad-scroll-btns">
          <button
            type="button"
            className="mini-btn"
            onClick={() => scrollByAmount(-240)}
            aria-label="Scroll scratchpad up"
          >
            <ChevronUp size={14} /> Up
          </button>
          <button
            type="button"
            className="mini-btn"
            onClick={() => scrollByAmount(240)}
            aria-label="Scroll scratchpad down"
          >
            <ChevronDown size={14} /> Down
          </button>
        </div>

        <div
          className="scratchpad-resize-handle"
          role="separator"
          aria-orientation="horizontal"
          aria-label="Drag up or down to resize scratchpad height"
          onPointerDown={handleResizeStart}
          onPointerMove={handleResizeMove}
          onPointerUp={handleResizeEnd}
          onPointerCancel={handleResizeEnd}
        >
          <span className="resize-grip-bar" />
          <span>Drag up/down to resize</span>
        </div>
      </div>
    </div>
  );
}
