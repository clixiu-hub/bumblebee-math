import { useMemo } from 'react';
import katex from 'katex';

function renderInlineFormatting(text, keyPrefix) {
  // Parse **bold** and *italic* segments outside of math
  const tokens = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      tokens.push(text.slice(lastIdx, match.index));
    }
    const seg = match[0];
    if (seg.startsWith('**')) {
      tokens.push(<strong key={`${keyPrefix}-b-${idx++}`}>{seg.slice(2, -2)}</strong>);
    } else {
      tokens.push(<em key={`${keyPrefix}-i-${idx++}`}>{seg.slice(1, -1)}</em>);
    }
    lastIdx = match.index + seg.length;
  }
  if (lastIdx < text.length) {
    tokens.push(text.slice(lastIdx));
  }
  return tokens;
}

function renderLineWithMath(line, lineKey) {
  // Split on $$...$$ (display) or $...$ (inline)
  const parts = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$)/g;
  let lastIdx = 0;
  let match;
  let idx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(
        <span key={`${lineKey}-t-${idx++}`}>
          {renderInlineFormatting(line.slice(lastIdx, match.index), `${lineKey}-${idx}`)}
        </span>
      );
    }
    const token = match[0];
    const isDisplay = token.startsWith('$$');
    const tex = isDisplay ? token.slice(2, -2).trim() : token.slice(1, -1).trim();
    try {
      const html = katex.renderToString(tex, {
        displayMode: isDisplay,
        throwOnError: false,
        strict: false,
      });
      parts.push(
        <span
          key={`${lineKey}-m-${idx++}`}
          className={isDisplay ? 'math-display-block' : 'math-inline'}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } catch {
      parts.push(<code key={`${lineKey}-e-${idx++}`}>{tex}</code>);
    }
    lastIdx = match.index + token.length;
  }

  if (lastIdx < line.length) {
    parts.push(
      <span key={`${lineKey}-tail`}>
        {renderInlineFormatting(line.slice(lastIdx), `${lineKey}-tail`)}
      </span>
    );
  }

  return parts;
}

export default function MathText({ text, inline = false, className = '' }) {
  const rendered = useMemo(() => {
    if (!text) return null;
    if (inline) {
      return renderLineWithMath(text, 'inline');
    }
    const lines = String(text).split('\n');
    return lines.map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={`sp-${i}`} className="math-paragraph-gap" />;
      const isBullet = trimmed.startsWith('• ');
      if (isBullet) {
        return (
          <div key={`li-${i}`} className="math-bullet-row">
            <span className="math-bullet-dot" aria-hidden="true">•</span>
            <span>{renderLineWithMath(trimmed.slice(2), `l-${i}`)}</span>
          </div>
        );
      }
      return (
        <p key={`p-${i}`} className="math-paragraph">
          {renderLineWithMath(line, `l-${i}`)}
        </p>
      );
    });
  }, [text, inline]);

  if (inline) {
    return <span className={`math-text-inline ${className}`}>{rendered}</span>;
  }
  return <div className={`math-text ${className}`}>{rendered}</div>;
}
