import{n}from"./rolldown-runtime-ltQkTZr0.js";import{f,m}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as i,t as a}from"./copy-DIC2OZAA.js";import{n as o,t as s}from"./pencil-BHdI-ZJa.js";import{n as c,t as l}from"./trash-B4Dfvptx.js";import{n as u,t as d}from"./action-menu-0WEFCkqB.js";var r,p,e,h;function g(){return(g=n((()=>{r=t(),i(),o(),c(),u(),f(),p={title:`Actions/Action menu`,component:d,parameters:{controls:{disable:!0}}},e={render:function(){let n=m(),f=()=>{},t={label:n(`Edit`,`Editar`),icon:(0,r.jsx)(s,{size:16,"aria-hidden":`true`}),onSelect:f},i={label:n(`Duplicate`,`Duplicar`),icon:(0,r.jsx)(a,{size:16,"aria-hidden":`true`}),onSelect:f},o={label:n(`Delete`,`Excluir`),icon:(0,r.jsx)(l,{size:16,"aria-hidden":`true`}),onSelect:f,danger:!0};return(0,r.jsxs)(`div`,{className:`flex min-h-64 flex-wrap items-start gap-4`,children:[(0,r.jsx)(d,{align:`start`,label:n(`More`,`Mais`),groups:[{items:[t,i]},{items:[o]}]}),(0,r.jsx)(d,{align:`start`,label:n(`Move to`,`Mudar para`),size:`sm`,groups:[{title:n(`Sales stage`,`Etapa da venda`),items:[{label:n(`Visit booked`,`Visita marcada`),onSelect:f},{label:n(`Offer`,`Proposta`),onSelect:f},{label:n(`Closed`,`Fechou negócio`),onSelect:f,disabled:!0}]}]})]})}},h=[`Examples`],e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}}})))()}g();export{e as Examples,h as __namedExportsOrder,p as default};