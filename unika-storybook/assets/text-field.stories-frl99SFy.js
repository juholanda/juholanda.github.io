import{n}from"./rolldown-runtime-ltQkTZr0.js";import{f,m}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as i,t as a}from"./createLucideIcon-BKtyJL1x.js";import{n as o,t as s}from"./phone-CG3wrHX_.js";import{n as c,r,t as u}from"./input-LplKB1Nf.js";var d,l;function p(){return(p=n((()=>{i(),(d={name:`mail`,size:24,node:[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]}).node,l=a(d)})))()}var e,h,g,_,v,y,b;function x(){return(x=n((()=>{e=t(),p(),o(),r(),f(),h={title:`Forms/Text field`,component:u,subcomponents:{Textarea:c},parameters:{controls:{disable:!0}}},g={parameters:{controls:{disable:!1}},args:{id:`p`,label:`Full name`,placeholder:`Your name`,hint:``,error:``,required:!1,disabled:!1,hideLabel:!1,fieldClassName:`max-w-sm`}},_={render:function(){let n=m();return(0,e.jsxs)(`div`,{className:`grid max-w-3xl gap-6 md:grid-cols-2`,children:[(0,e.jsx)(u,{id:`f-empty`,label:n(`Full name`,`Nome completo`),placeholder:n(`Your name`,`Seu nome`),required:!0}),(0,e.jsx)(u,{id:`f-filled`,label:n(`City`,`Cidade`),defaultValue:`Fortaleza`}),(0,e.jsx)(u,{id:`f-hint`,label:`E-mail`,type:`email`,hint:n(`Only used to answer you.`,`Usamos só para responder ao seu contato.`)}),(0,e.jsx)(u,{id:`f-error`,label:n(`Phone`,`Telefone`),defaultValue:`(85) 9`,error:n(`Enter a phone number with area code.`,`Informe um telefone com DDD.`)}),(0,e.jsx)(u,{id:`f-off`,label:n(`Listing code`,`Código do imóvel`),defaultValue:`EX0001`,disabled:!0})]})}},v={name:`Icon, prefix and unit`,render:function(){let n=m();return(0,e.jsxs)(`div`,{className:`grid max-w-3xl gap-6 md:grid-cols-2`,children:[(0,e.jsx)(u,{id:`g-mail`,label:`E-mail`,type:`email`,leading:(0,e.jsx)(l,{size:16,"aria-hidden":`true`}),placeholder:`ana@example.com`}),(0,e.jsx)(u,{id:`g-phone`,label:n(`Phone`,`Telefone`),type:`tel`,leading:(0,e.jsx)(s,{size:16,"aria-hidden":`true`}),placeholder:`(00) 00000-0000`}),(0,e.jsx)(u,{id:`g-price`,label:n(`Price`,`Preço`),inputMode:`numeric`,leading:`R$`,defaultValue:`480.000`}),(0,e.jsx)(u,{id:`g-area`,label:n(`Area`,`Área`),inputMode:`numeric`,trailing:`m²`,defaultValue:`72`})]})}},y={name:`Text area`,render:function(){let n=m();return(0,e.jsx)(c,{id:`f-msg`,label:n(`Message`,`Mensagem`),hint:n(`Neighborhood, type and price range help us.`,`Bairro, tipo e faixa de preço ajudam.`),placeholder:n(`What are you looking for?`,`Conte o que você procura`),fieldClassName:`max-w-xl`})}},b=[`Playground`,`States`,`InsideTheField`,`LongText`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  args: { id: "p", label: "Full name", placeholder: "Your name", hint: "", error: "", required: false, disabled: false, hideLabel: false, fieldClassName: "max-w-sm" },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="grid max-w-3xl gap-6 md:grid-cols-2">
        <Input id="f-empty" label={t("Full name", "Nome completo")} placeholder={t("Your name", "Seu nome")} required />
        <Input id="f-filled" label={t("City", "Cidade")} defaultValue="Fortaleza" />
        <Input id="f-hint" label="E-mail" type="email" hint={t("Only used to answer you.", "Usamos só para responder ao seu contato.")} />
        <Input id="f-error" label={t("Phone", "Telefone")} defaultValue="(85) 9" error={t("Enter a phone number with area code.", "Informe um telefone com DDD.")} />
        <Input id="f-off" label={t("Listing code", "Código do imóvel")} defaultValue="EX0001" disabled />
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Icon, prefix and unit",
  render: function Render() {
    const t = useT();
    return (
      <div className="grid max-w-3xl gap-6 md:grid-cols-2">
        <Input id="g-mail" label="E-mail" type="email" leading={<Mail size={16} aria-hidden="true" />} placeholder="ana@example.com" />
        <Input id="g-phone" label={t("Phone", "Telefone")} type="tel" leading={<Phone size={16} aria-hidden="true" />} placeholder="(00) 00000-0000" />
        <Input id="g-price" label={t("Price", "Preço")} inputMode="numeric" leading="R$" defaultValue="480.000" />
        <Input id="g-area" label={t("Area", "Área")} inputMode="numeric" trailing="m²" defaultValue="72" />
      </div>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Text area",
  render: function Render() {
    const t = useT();
    return <Textarea id="f-msg" label={t("Message", "Mensagem")} hint={t("Neighborhood, type and price range help us.", "Bairro, tipo e faixa de preço ajudam.")} placeholder={t("What are you looking for?", "Conte o que você procura")} fieldClassName="max-w-xl" />;
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as InsideTheField,y as LongText,g as Playground,_ as States,b as __namedExportsOrder,h as default};