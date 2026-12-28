import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,o,s,v as i}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as e,t as r}from"./createLucideIcon-BKtyJL1x.js";var c,l;function u(){return(u=n((()=>{e(),(c={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]}).node,l=r(c)})))()}var d,f,p,a,h;function g(){return(g=n((()=>{d=t(),u(),s(),m(),f={title:`Data/Pill`,component:o,parameters:{controls:{disable:!0}}},p={parameters:{controls:{disable:!1}},argTypes:{tone:{control:`inline-radio`,options:[`success`,`warning`,`danger`,`info`,`neutral`]}},args:{tone:`success`,children:`Live`}},a={render:function(){let n=i();return(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,d.jsxs)(o,{tone:`success`,children:[(0,d.jsx)(l,{size:12,"aria-hidden":`true`}),` `,n(`Live`,`No site`)]}),(0,d.jsx)(o,{tone:`warning`,children:n(`Missing documents`,`Faltam documentos`)}),(0,d.jsx)(o,{tone:`danger`,children:n(`Late call`,`Ligação atrasada`)}),(0,d.jsx)(o,{tone:`info`,children:n(`No broker yet`,`Sem corretor`)}),(0,d.jsx)(o,{tone:`neutral`,children:n(`For today`,`Para hoje`)})]})}},h=[`Playground`,`Tones`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  argTypes: { tone: { control: "inline-radio", options: ["success", "warning", "danger", "info", "neutral"] } },
  args: { tone: "success", children: "Live" },
}`,...p.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}}})))()}g();export{p as Playground,a as Tones,h as __namedExportsOrder,f as default};