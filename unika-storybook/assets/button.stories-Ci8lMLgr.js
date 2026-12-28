import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{f,l,m}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as o}from"./arrow-right-qxzQgILR.js";import{n as s,t as c}from"./plus-BuEum3TD.js";import{i,n as u,t as d}from"./button-BIOeBXdm.js";var a,p,r,h,g,_,v;function y(){return(y=e((()=>{a=t(),n(),s(),i(),f(),p={title:`Actions/Button`,component:d,subcomponents:{ButtonLink:u},argTypes:{variant:{control:`select`,options:[`primary`,`secondary`,`outline`,`gold`,`ghost`,`inverse`,`danger`]},size:{control:`inline-radio`,options:[`xs`,`sm`,`md`,`lg`]},leadingIcon:{control:!1},trailingIcon:{control:!1}},args:{children:`Search homes`,variant:`primary`,size:`md`,loading:!1,disabled:!1,fullWidth:!1}},r={},h={render:function(){let e=m(),f=[[`primary`,e(`Search homes`,`Buscar imóveis`)],[`secondary`,e(`See details`,`Ver detalhes`)],[`outline`,e(`Clear filters`,`Limpar filtros`)],[`ghost`,e(`See all`,`Ver todos`)],[`danger`,e(`Delete`,`Excluir`)]],t=[[`gold`,e(`Talk to a broker`,`Falar com um corretor`)],[`inverse`,e(`See homes`,`Ver imóveis`)]];return(0,a.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,a.jsx)(`div`,{children:f.map(([e,f])=>(0,a.jsxs)(l,{label:e,children:[(0,a.jsx)(d,{variant:e,children:f}),(0,a.jsx)(d,{variant:e,disabled:!0,children:f}),(0,a.jsx)(d,{variant:e,loading:!0,children:f})]},e))}),(0,a.jsx)(`div`,{className:`flex flex-wrap gap-3 rounded-sm bg-onyx p-6`,children:t.map(([e,f])=>(0,a.jsx)(d,{variant:e,children:f},e))})]})}},g={render:function(){let e=m(),f={xs:36,sm:40,md:48,lg:56};return(0,a.jsx)(`div`,{children:Object.keys(f).map(m=>(0,a.jsxs)(l,{label:`${m} · ${f[m]}px`,children:[(0,a.jsx)(d,{size:m,children:e(`Book a visit`,`Agendar visita`)}),(0,a.jsx)(d,{size:m,variant:`outline`,children:e(`Cancel`,`Cancelar`)})]},m))})}},_={render:function(){let e=m();return(0,a.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,a.jsx)(d,{leadingIcon:(0,a.jsx)(c,{size:16,"aria-hidden":`true`}),children:e(`New listing`,`Novo imóvel`)}),(0,a.jsx)(d,{variant:`ghost`,trailingIcon:(0,a.jsx)(o,{size:16,"aria-hidden":`true`}),children:e(`See all`,`Ver todos`)})]})}},v=[`Playground`,`Variants`,`Sizes`,`WithIcon`],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{}`,...r.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const light: [ButtonVariant, string][] = [
      ["primary", t("Search homes", "Buscar imóveis")],
      ["secondary", t("See details", "Ver detalhes")],
      ["outline", t("Clear filters", "Limpar filtros")],
      ["ghost", t("See all", "Ver todos")],
      ["danger", t("Delete", "Excluir")],
    ];
    const dark: [ButtonVariant, string][] = [
      ["gold", t("Talk to a broker", "Falar com um corretor")],
      ["inverse", t("See homes", "Ver imóveis")],
    ];
    return (
      <div className="flex flex-col gap-6">
        <div>
          {light.map(([v, label]) => (
            <Row key={v} label={v}>
              <Button variant={v}>{label}</Button>
              <Button variant={v} disabled>{label}</Button>
              <Button variant={v} loading>{label}</Button>
            </Row>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 rounded-sm bg-onyx p-6">
          {dark.map(([v, label]) => <Button key={v} variant={v}>{label}</Button>)}
        </div>
      </div>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const heights: Record<ButtonSize, number> = { xs: 36, sm: 40, md: 48, lg: 56 };
    return (
      <div>
        {(Object.keys(heights) as ButtonSize[]).map((s) => (
          <Row key={s} label={\`\${s} · \${heights[s]}px\`}>
            <Button size={s}>{t("Book a visit", "Agendar visita")}</Button>
            <Button size={s} variant="outline">{t("Cancel", "Cancelar")}</Button>
          </Row>
        ))}
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex flex-wrap gap-3">
        <Button leadingIcon={<Plus size={16} aria-hidden="true" />}>{t("New listing", "Novo imóvel")}</Button>
        <Button variant="ghost" trailingIcon={<ArrowRight size={16} aria-hidden="true" />}>{t("See all", "Ver todos")}</Button>
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{r as Playground,g as Sizes,h as Variants,_ as WithIcon,v as __namedExportsOrder,p as default};