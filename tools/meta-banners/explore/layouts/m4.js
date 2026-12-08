// M4: Attention=header, Interest+Desire=highlight (else subheader), Action=CTA; brand outside that path.
// Three steps read down vertical formats and across landscape; only the action uses accent colour.
export default function layout(config, wide) {
  return {
    blocks: ['brand','header',config.text.highlight?'highlight':'subheader','cta-text'],
    background: '#f7f4ee', color: '#282124', font: 'Arial, sans-serif',
    css: `
      .brand{top:0;font-size:calc(${wide?20:22}px * var(--scale));letter-spacing:.08em}
      [data-block="header"]{top:${wide?'24%':'18%'};width:${wide?'47%':'94%'};font-size:calc(${wide?92:150}px * var(--scale));font-weight:500;line-height:1.03;letter-spacing:-.045em;text-wrap:balance}
      [data-block="highlight"],[data-block="subheader"]{${wide?'left:51%;top:40%;width:26%':'left:0;top:68%;width:100%'};font-size:calc(${wide?28:42}px * var(--scale));line-height:1.3;text-wrap:balance}
      [data-block="cta-text"]{${wide?'right:0;top:40%;width:18%':'left:0;bottom:5%;width:100%'};font-size:calc(${wide?22:30}px * var(--scale));color:#a33b26;line-height:1.3;text-wrap:balance}
    `
  };
}
