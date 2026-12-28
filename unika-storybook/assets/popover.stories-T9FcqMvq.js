import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./createLucideIcon-BKtyJL1x.js";import{n as s,t as c}from"./popover-BEJ9sCpI.js";import{i,t as u}from"./button-BIOeBXdm.js";import{n as d,t as f}from"./checkbox-Bf6HWmb6.js";var p,l;function h(){return(h=n((()=>{a(),(p={name:`sliders-horizontal`,size:24,node:[[`path`,{d:`M10 5H3`,key:`1qgfaw`}],[`path`,{d:`M12 19H3`,key:`yhmn1j`}],[`path`,{d:`M14 3v4`,key:`1sua03`}],[`path`,{d:`M16 17v4`,key:`1q0r14`}],[`path`,{d:`M21 12h-9`,key:`1o4lsq`}],[`path`,{d:`M21 19h-5`,key:`1rlt1p`}],[`path`,{d:`M21 5h-7`,key:`1oszz2`}],[`path`,{d:`M8 10v4`,key:`tgpxqk`}],[`path`,{d:`M8 12H3`,key:`a7s4jb`}]]}).node,l=o(p)})))()}var g,_,e,y,b,x;function S(){return(S=n((()=>{g=t(),_=r(),h(),i(),d(),s(),m(),e={title:`Overlays/Popover`,component:c,parameters:{controls:{disable:!0}}},y={name:`With fields`,render:function(){let n=v(),[m,r]=(0,_.useState)([`area`]),t=n=>r(m=>m.includes(n)?m.filter(m=>m!==n):[...m,n]);return(0,g.jsx)(`div`,{className:`min-h-80`,children:(0,g.jsx)(c,{icon:(0,g.jsx)(l,{size:16,"aria-hidden":`true`}),label:n(`Columns`,`Colunas`),title:n(`Show in the table`,`Mostrar na tabela`),children:v=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,g.jsx)(f,{label:n(`Area`,`Área`),checked:m.includes(`area`),onChange:()=>t(`area`)}),(0,g.jsx)(f,{label:n(`Neighborhood`,`Bairro`),checked:m.includes(`place`),onChange:()=>t(`place`)}),(0,g.jsx)(u,{size:`xs`,className:`self-end`,onClick:v,children:n(`Done`,`Pronto`)})]})})})}},b={render:function(){let n=v();return(0,g.jsx)(`div`,{className:`min-h-60`,children:(0,g.jsx)(c,{label:n(`What is included`,`O que está incluído`),children:(0,g.jsx)(`p`,{className:`text-ink-soft`,children:n(`The estimate includes insurance and the bank fee. The real amount comes from the bank.`,`A estimativa inclui o seguro e a taxa do banco. O valor real quem informa é o banco.`)})})})}},x=[`WithFields`,`Information`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "With fields",
  render: function Render() {
    const t = useT();
    const [cols, setCols] = useState(["area"]);
    const flip = (k: string) => setCols((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]));
    return (
      <div className="min-h-80">
        <Popover icon={<SlidersHorizontal size={16} aria-hidden="true" />} label={t("Columns", "Colunas")} title={t("Show in the table", "Mostrar na tabela")}>
          {(close) => (
            <div className="flex flex-col gap-4">
              <Checkbox label={t("Area", "Área")} checked={cols.includes("area")} onChange={() => flip("area")} />
              <Checkbox label={t("Neighborhood", "Bairro")} checked={cols.includes("place")} onChange={() => flip("place")} />
              <Button size="xs" className="self-end" onClick={close}>{t("Done", "Pronto")}</Button>
            </div>
          )}
        </Popover>
      </div>
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="min-h-60">
        <Popover label={t("What is included", "O que está incluído")}>
          <p className="text-ink-soft">{t("The estimate includes insurance and the bank fee. The real amount comes from the bank.", "A estimativa inclui o seguro e a taxa do banco. O valor real quem informa é o banco.")}</p>
        </Popover>
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as Information,y as WithFields,x as __namedExportsOrder,e as default};