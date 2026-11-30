// =====================================================================
// Shows the Markdown blocks from parseMission.js as React elements.
// Only inline code, bold and links are understood inside a line.
// resolveLink turns a link in the file into a real address.
// =====================================================================

const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

export function Inline({ text, resolveLink }) {
  const parts = text.split(INLINE).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <b key={i}>{part.slice(2, -2)}</b>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = resolveLink(link[2]);
      return (
        <a key={i} href={href} target="_blank" rel="noreferrer">
          <Inline text={link[1]} resolveLink={resolveLink} />
          <span className="sr-only"> (öppnas i en ny flik)</span>
        </a>
      );
    }
    return part;
  });
}

export function Blocks({ blocks = [], resolveLink }) {
  return blocks.map((block, i) => {
    switch (block.type) {
      case 'list':
        return (
          <ul key={i}>
            {block.items.map((item, j) => (
              <li key={j}><Inline text={item} resolveLink={resolveLink} /></li>
            ))}
          </ul>
        );
      case 'ordered':
        return (
          <ol key={i}>
            {block.items.map((item, j) => (
              <li key={j}><Inline text={item} resolveLink={resolveLink} /></li>
            ))}
          </ol>
        );
      case 'code':
        return <pre key={i}><code>{block.text}</code></pre>;
      case 'quote':
        return <blockquote key={i}><Inline text={block.text} resolveLink={resolveLink} /></blockquote>;
      default:
        return <p key={i}><Inline text={block.text} resolveLink={resolveLink} /></p>;
    }
  });
}
