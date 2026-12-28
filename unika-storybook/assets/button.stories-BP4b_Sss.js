import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{d,m,v}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as o}from"./arrow-right-qxzQgILR.js";import{n as s,t as c}from"./plus-BuEum3TD.js";import{i,n as u,t as l}from"./button-BIOeBXdm.js";function f({code:e,name:d,use:m,dark:v}){return(0,p.jsxs)(`span`,{className:`flex flex-col gap-0.5`,children:[(0,p.jsx)(`span`,{className:`text-sm ${v?`text-cream`:`text-ink`}`,children:d}),(0,p.jsx)(`code`,{className:`font-normal`,children:e}),(0,p.jsx)(`span`,{className:`font-normal`,children:m})]})}var p,a,h,g,_,r,y;function b(){return(b=e((()=>{p=t(),n(),s(),i(),m(),a={title:`Actions/Button`,component:l,subcomponents:{ButtonLink:u},argTypes:{variant:{control:`select`,options:[`primary`,`secondary`,`outline`,`gold`,`ghost`,`inverse`,`danger`]},size:{control:`inline-radio`,options:[`xs`,`sm`,`md`,`lg`]},leadingIcon:{control:!1},trailingIcon:{control:!1}},args:{children:`Search homes`,variant:`primary`,size:`md`,loading:!1,disabled:!1,fullWidth:!1}},h={},g={render:function(){let e=v(),m=[[`primary`,e(`Primary`,`Principal`),e(`The main action of the area`,`A ação principal da área`),e(`Search homes`,`Buscar imóveis`)],[`secondary`,e(`Secondary`,`Secundário`),e(`Another path, next to the main one`,`Outro caminho, ao lado do principal`),e(`See details`,`Ver detalhes`)],[`outline`,e(`Outline`,`Contorno`),e(`Supporting actions`,`Ações de apoio`),e(`Clear filters`,`Limpar filtros`)],[`ghost`,e(`Ghost`,`Só texto`),e(`The quietest one`,`A mais discreta`),e(`See all`,`Ver todos`)],[`danger`,e(`Danger`,`Exclusão`),e(`Deletes, after a confirmation`,`Exclui, depois de confirmar`),e(`Delete`,`Excluir`)]],t=[[`gold`,e(`Gold`,`Ouro`),e(`Main action on dark`,`Ação principal no escuro`),e(`Talk to a broker`,`Falar com um corretor`)],[`inverse`,e(`Inverse`,`Invertido`),e(`Another path on dark`,`Outro caminho no escuro`),e(`See homes`,`Ver imóveis`)]];return(0,p.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,p.jsx)(`div`,{children:m.map(([e,m,v,t])=>(0,p.jsxs)(d,{label:(0,p.jsx)(f,{code:e,name:m,use:v}),children:[(0,p.jsx)(l,{variant:e,children:t}),(0,p.jsx)(l,{variant:e,disabled:!0,children:t}),(0,p.jsx)(l,{variant:e,loading:!0,children:t})]},e))}),(0,p.jsx)(`div`,{className:`rounded-sm bg-onyx p-6`,children:t.map(([e,m,v,t])=>(0,p.jsxs)(d,{dark:!0,label:(0,p.jsx)(f,{dark:!0,code:e,name:m,use:v}),children:[(0,p.jsx)(l,{variant:e,children:t}),(0,p.jsx)(l,{variant:e,disabled:!0,children:t}),(0,p.jsx)(l,{variant:e,loading:!0,children:t})]},e))}),(0,p.jsx)(`p`,{className:`text-sm text-muted`,children:e(`In this order: default, disabled and loading. Put the mouse over a button, or use Tab, to see hover and focus.`,`Nesta ordem: normal, desabilitado e carregando. Passe o mouse ou use Tab para ver os outros dois estados.`)})]})}},_={render:function(){let e=v(),m={xs:36,sm:40,md:48,lg:56};return(0,p.jsx)(`div`,{children:Object.keys(m).map(v=>(0,p.jsxs)(d,{label:`${v} · ${m[v]}px`,children:[(0,p.jsx)(l,{size:v,children:e(`Book a visit`,`Agendar visita`)}),(0,p.jsx)(l,{size:v,variant:`outline`,children:e(`Cancel`,`Cancelar`)})]},v))})}},r={render:function(){let e=v();return(0,p.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,p.jsx)(l,{leadingIcon:(0,p.jsx)(c,{size:16,"aria-hidden":`true`}),children:e(`New listing`,`Novo imóvel`)}),(0,p.jsx)(l,{variant:`ghost`,trailingIcon:(0,p.jsx)(o,{size:16,"aria-hidden":`true`}),children:e(`See all`,`Ver todos`)})]})}},y=[`Playground`,`Variants`,`Sizes`,`WithIcon`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const light: Line[] = [
      ["primary", t("Primary", "Principal"), t("The main action of the area", "A ação principal da área"), t("Search homes", "Buscar imóveis")],
      ["secondary", t("Secondary", "Secundário"), t("Another path, next to the main one", "Outro caminho, ao lado do principal"), t("See details", "Ver detalhes")],
      ["outline", t("Outline", "Contorno"), t("Supporting actions", "Ações de apoio"), t("Clear filters", "Limpar filtros")],
      ["ghost", t("Ghost", "Só texto"), t("The quietest one", "A mais discreta"), t("See all", "Ver todos")],
      ["danger", t("Danger", "Exclusão"), t("Deletes, after a confirmation", "Exclui, depois de confirmar"), t("Delete", "Excluir")],
    ];
    const dark: Line[] = [
      ["gold", t("Gold", "Ouro"), t("Main action on dark", "Ação principal no escuro"), t("Talk to a broker", "Falar com um corretor")],
      ["inverse", t("Inverse", "Invertido"), t("Another path on dark", "Outro caminho no escuro"), t("See homes", "Ver imóveis")],
    ];
    return (
      <div className="flex flex-col gap-6">
        <div>
          {light.map(([v, name, use, label]) => (
            <Row key={v} label={<VariantName code={v} name={name} use={use} />}>
              <Button variant={v}>{label}</Button>
              <Button variant={v} disabled>{label}</Button>
              <Button variant={v} loading>{label}</Button>
            </Row>
          ))}
        </div>
        <div className="rounded-sm bg-onyx p-6">
          {dark.map(([v, name, use, label]) => (
            <Row key={v} dark label={<VariantName dark code={v} name={name} use={use} />}>
              <Button variant={v}>{label}</Button>
              <Button variant={v} disabled>{label}</Button>
              <Button variant={v} loading>{label}</Button>
            </Row>
          ))}
        </div>
        <p className="text-sm text-muted">{t("In this order: default, disabled and loading. Put the mouse over a button, or use Tab, to see hover and focus.", "Nesta ordem: normal, desabilitado e carregando. Passe o mouse ou use Tab para ver os outros dois estados.")}</p>
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex flex-wrap gap-3">
        <Button leadingIcon={<Plus size={16} aria-hidden="true" />}>{t("New listing", "Novo imóvel")}</Button>
        <Button variant="ghost" trailingIcon={<ArrowRight size={16} aria-hidden="true" />}>{t("See all", "Ver todos")}</Button>
      </div>
    );
  },
}`,...r.parameters?.docs?.source}}}})))()}b();export{h as Playground,_ as Sizes,g as Variants,r as WithIcon,y as __namedExportsOrder,a as default};