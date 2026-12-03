import { useMemo } from 'react';
import { PORTFOLIO_HIGHLIGHT_TERMS, splitHighlightedSegments } from '../utils/highlightText';

interface HighlightTextProps {
  text: string;
  terms?: readonly string[];
  className?: string;
}

/**
 * Renders prose with interactive ice-cobalt key-phrase color emphasis.
 * Responds smoothly both on direct hover and when wrapped inside a `.group` card.
 */
export function HighlightText({
  text,
  terms = PORTFOLIO_HIGHLIGHT_TERMS,
  className,
}: HighlightTextProps) {
  const segments = useMemo(() => splitHighlightedSegments(text, terms), [text, terms]);

  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.highlighted ? (
          <span key={idx} className="key-phrase">
            {seg.text}
          </span>
        ) : (
          <span key={idx}>{seg.text}</span>
        )
      )}
    </span>
  );
}
