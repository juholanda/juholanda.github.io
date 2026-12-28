import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as a}from"./createLucideIcon-BKtyJL1x.js";import{n as o,t as s}from"./phone-CG3wrHX_.js";import{n as c,r,t as u}from"./input-LplKB1Nf.js";var d,f;function p(){return(p=e((()=>{n(),(d={name:`mail`,size:24,node:[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]}).node,f=a(d)})))()}var l,h,g,_,i,y,b;function x(){return(x=e((()=>{l=t(),p(),o(),r(),m(),h={title:`Forms/Text field`,component:u,subcomponents:{Textarea:c},parameters:{controls:{disable:!0}}},g={parameters:{controls:{disable:!1}},args:{id:`p`,label:`Full name`,placeholder:`Your name`,hint:``,error:``,required:!1,disabled:!1,hideLabel:!1,fieldClassName:`max-w-sm`}},_={render:function(){let e=v(),m=[[e(`Empty`,`Vazio`),(0,l.jsx)(u,{id:`f-empty`,label:e(`Full name`,`Nome completo`),placeholder:e(`Your name`,`Seu nome`),required:!0},`a`)],[e(`Filled`,`Preenchido`),(0,l.jsx)(u,{id:`f-filled`,label:e(`City`,`Cidade`),defaultValue:`Fortaleza`},`b`)],[e(`With a hint`,`Com dica`),(0,l.jsx)(u,{id:`f-hint`,label:`E-mail`,type:`email`,hint:e(`Only used to answer you.`,`Usamos só para responder ao seu contato.`)},`c`)],[e(`With an error`,`Com erro`),(0,l.jsx)(u,{id:`f-error`,label:e(`Phone`,`Telefone`),defaultValue:`(85) 9`,error:e(`Enter a phone number with area code.`,`Informe um telefone com DDD.`)},`d`)],[e(`Disabled`,`Desabilitado`),(0,l.jsx)(u,{id:`f-off`,label:e(`Listing code`,`Código do imóvel`),defaultValue:`EX0001`,disabled:!0},`e`)]];return(0,l.jsx)(`ul`,{className:`grid max-w-3xl gap-x-6 gap-y-8 md:grid-cols-2`,children:m.map(([e,m])=>(0,l.jsxs)(`li`,{className:`flex flex-col gap-3`,children:[(0,l.jsx)(`p`,{className:`border-b border-sand pb-2 text-xs text-muted`,children:e}),m]},e))})}},i={name:`Icon, prefix and unit`,render:function(){let e=v();return(0,l.jsxs)(`div`,{className:`grid max-w-3xl gap-6 md:grid-cols-2`,children:[(0,l.jsx)(u,{id:`g-mail`,label:`E-mail`,type:`email`,leading:(0,l.jsx)(f,{size:16,"aria-hidden":`true`}),placeholder:`ana@example.com`}),(0,l.jsx)(u,{id:`g-phone`,label:e(`Phone`,`Telefone`),type:`tel`,leading:(0,l.jsx)(s,{size:16,"aria-hidden":`true`}),placeholder:`(00) 00000-0000`}),(0,l.jsx)(u,{id:`g-price`,label:e(`Price`,`Preço`),inputMode:`numeric`,leading:`R$`,defaultValue:`480.000`}),(0,l.jsx)(u,{id:`g-area`,label:e(`Area`,`Área`),inputMode:`numeric`,trailing:`m²`,defaultValue:`72`})]})}},y={name:`Text area`,render:function(){let e=v();return(0,l.jsx)(c,{id:`f-msg`,label:e(`Message`,`Mensagem`),hint:e(`Neighborhood, type and price range help us.`,`Bairro, tipo e faixa de preço ajudam.`),placeholder:e(`What are you looking for?`,`Conte o que você procura`),fieldClassName:`max-w-xl`})}},b=[`Playground`,`States`,`InsideTheField`,`LongText`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  args: { id: "p", label: "Full name", placeholder: "Your name", hint: "", error: "", required: false, disabled: false, hideLabel: false, fieldClassName: "max-w-sm" },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const states: [string, ReactNode][] = [
      [t("Empty", "Vazio"), <Input key="a" id="f-empty" label={t("Full name", "Nome completo")} placeholder={t("Your name", "Seu nome")} required />],
      [t("Filled", "Preenchido"), <Input key="b" id="f-filled" label={t("City", "Cidade")} defaultValue="Fortaleza" />],
      [t("With a hint", "Com dica"), <Input key="c" id="f-hint" label="E-mail" type="email" hint={t("Only used to answer you.", "Usamos só para responder ao seu contato.")} />],
      [t("With an error", "Com erro"), <Input key="d" id="f-error" label={t("Phone", "Telefone")} defaultValue="(85) 9" error={t("Enter a phone number with area code.", "Informe um telefone com DDD.")} />],
      [t("Disabled", "Desabilitado"), <Input key="e" id="f-off" label={t("Listing code", "Código do imóvel")} defaultValue="EX0001" disabled />],
    ];
    return (
      <ul className="grid max-w-3xl gap-x-6 gap-y-8 md:grid-cols-2">
        {states.map(([name, field]) => (
          <li key={name} className="flex flex-col gap-3">
            <p className="border-b border-sand pb-2 text-xs text-muted">{name}</p>
            {field}
          </li>
        ))}
      </ul>
    );
  },
}`,..._.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Text area",
  render: function Render() {
    const t = useT();
    return <Textarea id="f-msg" label={t("Message", "Mensagem")} hint={t("Neighborhood, type and price range help us.", "Bairro, tipo e faixa de preço ajudam.")} placeholder={t("What are you looking for?", "Conte o que você procura")} fieldClassName="max-w-xl" />;
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{i as InsideTheField,y as LongText,g as Playground,_ as States,b as __namedExportsOrder,h as default};