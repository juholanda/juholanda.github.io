import{n}from"./rolldown-runtime-ltQkTZr0.js";import{f,l,m}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./copy-DIC2OZAA.js";import{n as s,t as c}from"./heart-BrruhLsY.js";import{n as e,t as u}from"./pencil-BHdI-ZJa.js";import{n as d,t as i}from"./trash-B4Dfvptx.js";import{n as p,r}from"./icon-button-3jcrOO24.js";import{n as h,t as g}from"./tooltip-BpUR7mUu.js";var _,v,y,b,x;function S(){return(S=n((()=>{_=t(),a(),s(),e(),d(),r(),h(),f(),v={title:`Actions/Icon button`,component:p,parameters:{controls:{disable:!0}}},y={parameters:{controls:{disable:!1}},argTypes:{size:{control:`inline-radio`,options:[`xs`,`sm`,`md`,`lg`]},variant:{control:`inline-radio`,options:[`ghost`,`outline`]},children:{control:!1}},args:{label:`Edit`,size:`md`,variant:`outline`,round:!1,disabled:!1,children:(0,_.jsx)(u,{size:18,"aria-hidden":`true`})}},b={render:function(){let n=m(),f=(0,_.jsx)(u,{size:18,"aria-hidden":`true`});return(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(l,{label:n(`Quiet`,`Discreto`),children:[(0,_.jsx)(p,{label:n(`Edit, small`,`Editar, pequeno`),size:`sm`,children:f}),(0,_.jsx)(p,{label:n(`Edit, medium`,`Editar, médio`),children:f}),(0,_.jsx)(p,{label:n(`Edit, large`,`Editar, grande`),size:`lg`,children:f})]}),(0,_.jsxs)(l,{label:n(`Outline`,`Contorno`),children:[(0,_.jsx)(p,{variant:`outline`,label:n(`Copy`,`Copiar`),children:(0,_.jsx)(o,{size:18,"aria-hidden":`true`})}),(0,_.jsx)(p,{variant:`outline`,round:!0,label:n(`Save to favorites`,`Salvar nos favoritos`),children:(0,_.jsx)(c,{size:18,"aria-hidden":`true`})}),(0,_.jsx)(p,{variant:`outline`,disabled:!0,label:n(`Delete, unavailable`,`Excluir, indisponível`),children:(0,_.jsx)(i,{size:18,"aria-hidden":`true`})})]}),(0,_.jsx)(l,{label:n(`With tooltip`,`Com dica`),children:(0,_.jsx)(g,{content:n(`Copy listing link`,`Copiar link do imóvel`),children:(0,_.jsx)(p,{variant:`outline`,label:n(`Copy link`,`Copiar link`),children:(0,_.jsx)(o,{size:18,"aria-hidden":`true`})})})})]})}},x=[`Playground`,`Variants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  argTypes: { size: { control: "inline-radio", options: ["xs", "sm", "md", "lg"] }, variant: { control: "inline-radio", options: ["ghost", "outline"] }, children: { control: false } },
  args: { label: "Edit", size: "md", variant: "outline", round: false, disabled: false, children: <Pencil size={18} aria-hidden="true" /> },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const edit = <Pencil size={18} aria-hidden="true" />;
    return (
      <div>
        <Row label={t("Quiet", "Discreto")}>
          <IconButton label={t("Edit, small", "Editar, pequeno")} size="sm">{edit}</IconButton>
          <IconButton label={t("Edit, medium", "Editar, médio")}>{edit}</IconButton>
          <IconButton label={t("Edit, large", "Editar, grande")} size="lg">{edit}</IconButton>
        </Row>
        <Row label={t("Outline", "Contorno")}>
          <IconButton variant="outline" label={t("Copy", "Copiar")}><Copy size={18} aria-hidden="true" /></IconButton>
          <IconButton variant="outline" round label={t("Save to favorites", "Salvar nos favoritos")}><Heart size={18} aria-hidden="true" /></IconButton>
          <IconButton variant="outline" disabled label={t("Delete, unavailable", "Excluir, indisponível")}><Trash2 size={18} aria-hidden="true" /></IconButton>
        </Row>
        <Row label={t("With tooltip", "Com dica")}>
          <Tooltip content={t("Copy listing link", "Copiar link do imóvel")}><IconButton variant="outline" label={t("Copy link", "Copiar link")}><Copy size={18} aria-hidden="true" /></IconButton></Tooltip>
        </Row>
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{y as Playground,b as Variants,x as __namedExportsOrder,v as default};