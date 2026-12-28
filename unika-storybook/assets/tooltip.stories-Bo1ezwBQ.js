import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as u,t as a}from"./copy-DIC2OZAA.js";import{n as o,t as s}from"./pencil-BHdI-ZJa.js";import{n as c,t as l}from"./trash-B4Dfvptx.js";import{i,t as d}from"./button-BIOeBXdm.js";import{n as f,r}from"./icon-button-3jcrOO24.js";import{n as p,t as h}from"./tooltip-BpUR7mUu.js";var g,_,e,y,b;function x(){return(x=n((()=>{g=t(),u(),o(),c(),i(),r(),p(),m(),_={title:`Overlays/Tooltip`,component:h,parameters:{controls:{disable:!0}}},e={parameters:{controls:{disable:!1}},argTypes:{side:{control:`inline-radio`,options:[`top`,`bottom`]},children:{control:!1}},args:{content:`Copy listing link`,side:`top`,children:(0,g.jsx)(d,{variant:`outline`,children:`Hover or press Tab`})}},y={render:function(){let n=v();return(0,g.jsxs)(`div`,{className:`flex min-h-40 flex-wrap items-center gap-3 pt-12`,children:[(0,g.jsx)(h,{content:n(`Edit the listing`,`Editar o imóvel`),children:(0,g.jsx)(f,{variant:`outline`,label:n(`Edit`,`Editar`),children:(0,g.jsx)(s,{size:18,"aria-hidden":`true`})})}),(0,g.jsx)(h,{content:n(`Make a copy as a draft`,`Criar uma cópia em rascunho`),children:(0,g.jsx)(f,{variant:`outline`,label:n(`Duplicate`,`Duplicar`),children:(0,g.jsx)(a,{size:18,"aria-hidden":`true`})})}),(0,g.jsx)(h,{side:`bottom`,content:n(`Leaves the site right away`,`Sai do site na hora`),children:(0,g.jsx)(d,{size:`sm`,variant:`outline`,leadingIcon:(0,g.jsx)(l,{size:16,"aria-hidden":`true`}),children:n(`Delete`,`Excluir`)})})]})}},b=[`Playground`,`Examples`],e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  argTypes: { side: { control: "inline-radio", options: ["top", "bottom"] }, children: { control: false } },
  args: { content: "Copy listing link", side: "top", children: <Button variant="outline">Hover or press Tab</Button> },
}`,...e.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex min-h-40 flex-wrap items-center gap-3 pt-12">
        <Tooltip content={t("Edit the listing", "Editar o imóvel")}><IconButton variant="outline" label={t("Edit", "Editar")}><Pencil size={18} aria-hidden="true" /></IconButton></Tooltip>
        <Tooltip content={t("Make a copy as a draft", "Criar uma cópia em rascunho")}><IconButton variant="outline" label={t("Duplicate", "Duplicar")}><Copy size={18} aria-hidden="true" /></IconButton></Tooltip>
        <Tooltip side="bottom" content={t("Leaves the site right away", "Sai do site na hora")}><Button size="sm" variant="outline" leadingIcon={<Trash2 size={16} aria-hidden="true" />}>{t("Delete", "Excluir")}</Button></Tooltip>
      </div>
    );
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Examples,e as Playground,b as __namedExportsOrder,_ as default};