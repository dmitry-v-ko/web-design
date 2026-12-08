// M5: keep header, body, brand on the first axis of six columns; one family, weight contrast.
// A 1.5 modular scale uses 24 and 182.25 (wide:121.5), skipping middle steps; one-module outer margins.
export default function layout(config, wide) {
  return {
    blocks: ['brand','body','header'],
    background: '#d7d1c3', color: '#24251f', font: 'Arial, sans-serif',
    grid: true,
    css: `
      .brand{grid-column:1 / 7;grid-row:1;align-self:start;font-size:calc(24px * var(--scale));font-weight:700;letter-spacing:.04em;line-height:1.5}
      [data-block="body"]{grid-column:1 / 7;grid-row:2;align-self:start;font-size:calc(24px * var(--scale));line-height:1.5}
      [data-block="header"]{grid-column:1 / 7;grid-row:4 / 7;align-self:end;font-size:calc(${wide?121.5:182.25}px * var(--scale));font-weight:700;line-height:calc(${wide?120:180}px * var(--scale));letter-spacing:-.055em;text-wrap:balance}
    `
  };
}
