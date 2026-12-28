import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v as e}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as i,t as a}from"./copy-DIC2OZAA.js";import{n as o,t as s}from"./pencil-BHdI-ZJa.js";import{n as c,t as l}from"./trash-B4Dfvptx.js";import{n as u,t as d}from"./action-menu-0WEFCkqB.js";var f,p,r,h;function g(){return(g=n((()=>{f=t(),i(),o(),c(),u(),m(),p={title:`Actions/Action menu`,component:d,parameters:{controls:{disable:!0}}},r={render:function(){let n=e(),m=()=>{},t={label:n(`Edit`,`Editar`),icon:(0,f.jsx)(s,{size:16,"aria-hidden":`true`}),onSelect:m},i={label:n(`Duplicate`,`Duplicar`),icon:(0,f.jsx)(a,{size:16,"aria-hidden":`true`}),onSelect:m},o={label:n(`Delete`,`Excluir`),icon:(0,f.jsx)(l,{size:16,"aria-hidden":`true`}),onSelect:m,danger:!0};return(0,f.jsxs)(`div`,{className:`flex min-h-64 flex-wrap items-start gap-4`,children:[(0,f.jsx)(d,{align:`start`,label:n(`More`,`Mais`),groups:[{items:[t,i]},{items:[o]}]}),(0,f.jsx)(d,{align:`start`,label:n(`Move to`,`Mudar para`),size:`sm`,groups:[{title:n(`Sales stage`,`Etapa da venda`),items:[{label:n(`Visit booked`,`Visita marcada`),onSelect:m},{label:n(`Offer`,`Proposta`),onSelect:m},{label:n(`Closed`,`Fechou negócio`),onSelect:m,disabled:!0}]}]})]})}},h=[`Examples`],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const none = () => {};
    const edit = { label: t("Edit", "Editar"), icon: <Pencil size={16} aria-hidden="true" />, onSelect: none };
    const copy = { label: t("Duplicate", "Duplicar"), icon: <Copy size={16} aria-hidden="true" />, onSelect: none };
    const del = { label: t("Delete", "Excluir"), icon: <Trash2 size={16} aria-hidden="true" />, onSelect: none, danger: true };
    return (
      <div className="flex min-h-64 flex-wrap items-start gap-4">
        <ActionMenu align="start" label={t("More", "Mais")} groups={[{ items: [edit, copy] }, { items: [del] }]} />
        <ActionMenu align="start" label={t("Move to", "Mudar para")} size="sm" groups={[{ title: t("Sales stage", "Etapa da venda"), items: [{ label: t("Visit booked", "Visita marcada"), onSelect: none }, { label: t("Offer", "Proposta"), onSelect: none }, { label: t("Closed", "Fechou negócio"), onSelect: none, disabled: true }] }]} />
      </div>
    );
  },
}`,...r.parameters?.docs?.source}}}})))()}g();export{r as Examples,h as __namedExportsOrder,p as default};