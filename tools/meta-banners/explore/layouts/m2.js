// M2: keep header, caption, brand; remove repeated labels, disclose details/CTA on the landing page.
// All nine decisions and their source copy are recorded in decisions.md. Only two font sizes survive.
export default function layout(config, wide) {
  return {
    blocks: ['brand','header','caption'],
    background: '#1c3029', color: '#ececde', font: 'Arial, sans-serif',
    css: `
      .brand{top:0;font-size:calc(24px * var(--scale));letter-spacing:.08em}
      [data-block="header"]{bottom:24%;width:${wide?'78%':'95%'};font-size:calc(${wide?108:142}px * var(--scale));font-weight:400;line-height:.98;letter-spacing:-.055em;text-wrap:balance}
      [data-block="caption"]{bottom:6%;width:${wide?'80%':'85%'};font-size:calc(24px * var(--scale));line-height:1.3}
    `
  };
}
