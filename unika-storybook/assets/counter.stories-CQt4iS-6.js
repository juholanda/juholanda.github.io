import{n}from"./rolldown-runtime-ltQkTZr0.js";import{d,m as e,v as r}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./counter-BpC7cuLk.js";import{n as s,t as c}from"./status-dot-BY_D0KYd.js";var l,u,i,f;function p(){return(p=n((()=>{l=t(),a(),s(),e(),u={title:`Data/Counter`,component:o,subcomponents:{StatusDot:c},parameters:{controls:{disable:!0}}},i={render:function(){let n=r();return(0,l.jsxs)(`div`,{children:[(0,l.jsxs)(d,{label:n(`Quantity`,`Quantidade`),children:[(0,l.jsx)(o,{value:3}),(0,l.jsx)(o,{value:48}),(0,l.jsx)(o,{value:128})]}),(0,l.jsx)(d,{label:n(`Needs attention`,`Pede atenção`),children:(0,l.jsx)(o,{tone:`alert`,value:2,label:n(`late`,`atrasados`)})}),(0,l.jsx)(d,{label:n(`Brand`,`Marca`),children:(0,l.jsx)(o,{tone:`brand`,value:5})}),(0,l.jsx)(d,{label:n(`Part of a total`,`Parte de um total`),children:(0,l.jsx)(o,{value:n(`3 of 5`,`3 de 5`)})}),(0,l.jsxs)(d,{label:n(`Dot with a name`,`Bolinha com nome`),children:[(0,l.jsxs)(`span`,{className:`inline-flex items-center gap-2 text-sm`,children:[(0,l.jsx)(c,{tone:`bg-stage-visita`}),` `,n(`Visit booked`,`Visita marcada`)]}),(0,l.jsxs)(`span`,{className:`inline-flex items-center gap-2 text-sm`,children:[(0,l.jsx)(c,{live:!0,tone:`bg-success`}),` `,n(`Happening now`,`Acontecendo agora`)]})]})]})}},f=[`Examples`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div>
        <Row label={t("Quantity", "Quantidade")}><Counter value={3} /><Counter value={48} /><Counter value={128} /></Row>
        <Row label={t("Needs attention", "Pede atenção")}><Counter tone="alert" value={2} label={t("late", "atrasados")} /></Row>
        <Row label={t("Brand", "Marca")}><Counter tone="brand" value={5} /></Row>
        <Row label={t("Part of a total", "Parte de um total")}><Counter value={t("3 of 5", "3 de 5")} /></Row>
        <Row label={t("Dot with a name", "Bolinha com nome")}>
          <span className="inline-flex items-center gap-2 text-sm"><StatusDot tone="bg-stage-visita" /> {t("Visit booked", "Visita marcada")}</span>
          <span className="inline-flex items-center gap-2 text-sm"><StatusDot live tone="bg-success" /> {t("Happening now", "Acontecendo agora")}</span>
        </Row>
      </div>
    );
  },
}`,...i.parameters?.docs?.source}}}})))()}p();export{i as Examples,f as __namedExportsOrder,u as default};