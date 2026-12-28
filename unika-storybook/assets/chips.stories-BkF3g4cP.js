import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m,v as n}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{t as a}from"./cn-BSGHWyr_.js";function o({selected:e,className:m,children:n,...r}){return(0,c.jsx)(`button`,{type:`button`,"aria-pressed":e,className:a(`inline-flex h-10 min-w-11 items-center justify-center rounded-full border px-4 text-sm`,e?`border-gold-deep bg-gold-deep text-white transition-colors hover:bg-ink`:`border-stone bg-white text-ink control-hover`,m),...r,children:n})}function s({label:e,options:m,value:n,onChange:r,allowEmpty:t=!0}){return(0,c.jsxs)(`fieldset`,{className:`flex flex-col gap-2`,children:[(0,c.jsx)(`legend`,{className:`mb-2 text-xs font-semibold text-ink-soft`,children:e}),(0,c.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:m.map(e=>(0,c.jsx)(o,{selected:n===e.value,onClick:()=>r(n===e.value&&t?null:e.value),children:e.label},e.value))})]})}var c;function l(){return(l=e((()=>{c=t()})))()}var u,d,f,p,i;function h(){return(h=e((()=>{u=t(),d=r(),l(),m(),f={title:`Forms/Chips`,component:s,subcomponents:{FilterChip:o},parameters:{controls:{disable:!0}}},p={render:function(){let e=n(),[m,r]=(0,d.useState)(`2`),[t,a]=(0,d.useState)(null),[c,l]=(0,d.useState)(!1);return(0,u.jsxs)(`div`,{className:`flex flex-col items-start gap-8`,children:[(0,u.jsx)(s,{label:e(`Bedrooms`,`Quartos`),value:m,onChange:r,options:[`1`,`2`,`3`,`4`].map(e=>({value:e,label:`${e}+`}))}),(0,u.jsx)(s,{label:e(`Parking spots`,`Vagas`),value:t,onChange:a,options:[`1`,`2`,`3`].map(e=>({value:e,label:`${e}+`}))}),(0,u.jsx)(o,{selected:c,onClick:()=>l(e=>!e),children:e(`New launches only`,`Só lançamentos`)})]})}},i=[`Examples`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [beds, setBeds] = useState<string | null>("2");
    const [parking, setParking] = useState<string | null>(null);
    const [launch, setLaunch] = useState(false);
    return (
      <div className="flex flex-col items-start gap-8">
        <ChipGroup label={t("Bedrooms", "Quartos")} value={beds} onChange={setBeds} options={["1", "2", "3", "4"].map((v) => ({ value: v, label: \`\${v}+\` }))} />
        <ChipGroup label={t("Parking spots", "Vagas")} value={parking} onChange={setParking} options={["1", "2", "3"].map((v) => ({ value: v, label: \`\${v}+\` }))} />
        <FilterChip selected={launch} onClick={() => setLaunch((v) => !v)}>{t("New launches only", "Só lançamentos")}</FilterChip>
      </div>
    );
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Examples,i as __namedExportsOrder,f as default};