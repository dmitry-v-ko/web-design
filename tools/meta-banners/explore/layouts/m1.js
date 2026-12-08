// M1: the supplied header is the after-belief (see decisions.md), never truncated.
// Keep header, numeric/counterexample proof (highlight, else body), CTA; drop brand and everything else.
export default function layout(config, wide) {
  return {
    blocks: ['header', config.text.highlight ? 'highlight' : 'body', 'cta-text'],
    background: '#f4efe7', color: '#302c27', font: 'Arial, sans-serif',
    css: `
      [data-block]{width:100%;text-align:center}
      [data-block="header"]{top:15%;font-family:Georgia,serif;font-weight:400;font-size:calc(${wide?112:174}px * var(--scale));line-height:1.04;letter-spacing:-.045em;text-wrap:balance}
      [data-block="highlight"],[data-block="body"]{top:70%;font-size:calc(${wide?24:30}px * var(--scale))}
      [data-block="cta-text"]{bottom:4%;font-size:calc(${wide?22:26}px * var(--scale))}
    `
  };
}
