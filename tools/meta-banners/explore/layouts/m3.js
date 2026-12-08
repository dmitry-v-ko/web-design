// M3: awareness read for design-conscious consumers; DENSITY 2, VARIANCE 6, MOTION 1.
// Keep header, subheader, brand. No conversion CTA. Anchor the display to the right edge, away from brand.
export default function layout(config, wide) {
  return {
    blocks: ['brand','header','subheader'],
    background: '#e4e9ee', color: '#25384a', font: 'Arial, sans-serif',
    css: `
      .brand{top:0;left:0;width:100%;font-size:calc(22px * var(--scale));letter-spacing:.08em}
      [data-block="header"]{right:0;top:${wide?'20%':'24%'};width:78%;text-align:right;font-family:Georgia,serif;font-style:italic;font-weight:400;font-size:calc(${wide?110:154}px * var(--scale));line-height:1.06;letter-spacing:-.045em;text-wrap:balance}
      [data-block="subheader"]{right:0;bottom:6%;width:72%;text-align:right;font-size:calc(${wide?24:28}px * var(--scale));line-height:1.35}
    `
  };
}
