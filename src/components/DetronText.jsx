import React from 'react';

export const DETRON_RED = '#E30613';

/**
 * Formats any string so the letter "e"/"E" in "Detron" renders in Detron crimson (#E30613).
 */
export function formatDetronText(text, redColor = DETRON_RED) {
  if (typeof text !== 'string' || !/detron/i.test(text)) {
    return text;
  }
  const parts = text.split(/(\bdetron\b)/gi);
  return parts.map((part, idx) => {
    const match = part.match(/^([dD])([eE])([tT][rR][oO][nN])$/);
    if (!match) return part;
    const [, dChar, eChar, tronStr] = match;
    return (
      <React.Fragment key={idx}>
        {dChar}
        <span style={{ color: redColor }}>{eChar}</span>
        {tronStr}
      </React.Fragment>
    );
  });
}

/**
 * Declarative component rendering text with red "e" in every occurrence of "Detron".
 */
export default function DetronText({ children, text, color = DETRON_RED }) {
  const value = text !== undefined ? text : children;
  if (typeof value === 'string') {
    return <>{formatDetronText(value, color)}</>;
  }
  if (Array.isArray(value)) {
    return (
      <>
        {value.map((child, idx) =>
          typeof child === 'string' ? (
            <React.Fragment key={idx}>{formatDetronText(child, color)}</React.Fragment>
          ) : (
            child
          )
        )}
      </>
    );
  }
  return <>{value}</>;
}

/**
 * Formats plain text segments inside an HTML string (skipping HTML tags/attributes)
 * so "e"/"E" in "Detron" renders in Detron crimson (#E30613).
 */
export function formatDetronHtml(html, redColor = DETRON_RED) {
  if (typeof html !== 'string') return html;
  return html
    .split(/(<[^>]+>)/g)
    .map((segment) => {
      if (segment.startsWith('<')) return segment;
      return segment.replace(/\b([dD])([eE])([tT][rR][oO][nN])\b/g, (_, d, e, tron) => {
        return `${d}<span style="color:${redColor};">${e}</span>${tron}`;
      });
    })
    .join('');
}
