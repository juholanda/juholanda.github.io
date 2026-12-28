import{n}from"./rolldown-runtime-ltQkTZr0.js";import{a,f,i,m}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as o,t as s}from"./createLucideIcon-BKtyJL1x.js";var c,l;function u(){return(u=n((()=>{o(),(c={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]}).node,l=s(c)})))()}var d,e,p,r,h;function g(){return(g=n((()=>{d=t(),u(),a(),f(),e={title:`Data/Pill`,component:i,parameters:{controls:{disable:!0}}},p={parameters:{controls:{disable:!1}},argTypes:{tone:{control:`inline-radio`,options:[`success`,`warning`,`danger`,`info`,`neutral`]}},args:{tone:`success`,children:`Live`}},r={render:function(){let n=m();return(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,d.jsxs)(i,{tone:`success`,children:[(0,d.jsx)(l,{size:12,"aria-hidden":`true`}),` `,n(`Live`,`No site`)]}),(0,d.jsx)(i,{tone:`warning`,children:n(`Missing documents`,`Faltam documentos`)}),(0,d.jsx)(i,{tone:`danger`,children:n(`Late call`,`Ligação atrasada`)}),(0,d.jsx)(i,{tone:`info`,children:n(`No broker yet`,`Sem corretor`)}),(0,d.jsx)(i,{tone:`neutral`,children:n(`For today`,`Para hoje`)})]})}},h=[`Playground`,`Tones`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  argTypes: { tone: { control: "inline-radio", options: ["success", "warning", "danger", "info", "neutral"] } },
  args: { tone: "success", children: "Live" },
}`,...p.parameters?.docs?.source}}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex flex-wrap gap-3">
        <Pill tone="success"><Globe size={12} aria-hidden="true" /> {t("Live", "No site")}</Pill>
        <Pill tone="warning">{t("Missing documents", "Faltam documentos")}</Pill>
        <Pill tone="danger">{t("Late call", "Ligação atrasada")}</Pill>
        <Pill tone="info">{t("No broker yet", "Sem corretor")}</Pill>
        <Pill tone="neutral">{t("For today", "Para hoje")}</Pill>
      </div>
    );
  },
}`,...r.parameters?.docs?.source}}}})))()}g();export{p as Playground,r as Tones,h as __namedExportsOrder,e as default};