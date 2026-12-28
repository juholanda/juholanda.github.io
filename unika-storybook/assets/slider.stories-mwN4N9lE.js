import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v as e}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{t as a}from"./cn-BSGHWyr_.js";function o({label:n,hideLabel:m,value:e,onChange:r,min:t=0,max:o=100,step:l=1,format:u,className:d}){let f=(0,c.useId)(),p=u?.(e);return(0,s.jsxs)(`div`,{className:a(`flex min-w-0 flex-col`,d),children:[(0,s.jsxs)(`div`,{className:a(`flex items-baseline justify-between gap-3`,m&&`sr-only`),children:[(0,s.jsx)(`label`,{htmlFor:f,className:`text-xs font-semibold text-ink-soft`,children:n}),(0,s.jsx)(`output`,{htmlFor:f,className:`tabular text-sm font-semibold`,children:p??e})]}),(0,s.jsx)(`input`,{id:f,type:`range`,min:t,max:o,step:l,value:e,"aria-valuetext":p,onChange:n=>r(Number(n.target.value)),className:`h-9 w-full cursor-pointer accent-gold-deep`})]})}var s,c;function l(){return(l=n((()=>{s=t(),c=r()})))()}var u,d,f,p,i,h;function g(){return(g=n((()=>{u=t(),d=r(),l(),m(),f={title:`Forms/Slider`,component:o,parameters:{controls:{disable:!0}}},p={parameters:{controls:{disable:!1}},args:{label:`Loan term, in years`,min:5,max:35,step:1,hideLabel:!1,className:`max-w-sm`},render:function(n){let[m,e]=(0,d.useState)(30);return(0,u.jsx)(o,{...n,value:m,onChange:e})}},i={render:function(){let n=e(),[m,r]=(0,d.useState)(30),[t,a]=(0,d.useState)(1.4);return(0,u.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-6`,children:[(0,u.jsx)(o,{label:n(`Loan term`,`Prazo do financiamento`),min:5,max:35,value:m,onChange:r,format:m=>`${m} ${n(`years`,`anos`)}`}),(0,u.jsx)(o,{label:n(`Photo zoom`,`Aproximar a foto`),min:1,max:3,step:.05,value:t,onChange:a,format:n=>`${Math.round(n*100)}%`})]})}},h=[`Playground`,`Example`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  args: { label: "Loan term, in years", min: 5, max: 35, step: 1, hideLabel: false, className: "max-w-sm" },
  render: function Render(args) {
    const [value, setValue] = useState(30);
    return <Slider {...args} value={value} onChange={setValue} />;
  },
}`,...p.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [years, setYears] = useState(30);
    const [zoom, setZoom] = useState(1.4);
    return (
      <div className="flex max-w-sm flex-col gap-6">
        <Slider label={t("Loan term", "Prazo do financiamento")} min={5} max={35} value={years} onChange={setYears} format={(v) => \`\${v} \${t("years", "anos")}\`} />
        <Slider label={t("Photo zoom", "Aproximar a foto")} min={1} max={3} step={0.05} value={zoom} onChange={setZoom} format={(v) => \`\${Math.round(v * 100)}%\`} />
      </div>
    );
  },
}`,...i.parameters?.docs?.source}}}})))()}g();export{i as Example,p as Playground,h as __namedExportsOrder,f as default};