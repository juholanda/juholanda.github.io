import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m as r,v as e}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as i,t as a}from"./switch-Bjrdnrzi.js";var o,s,c,l,u,d;function f(){return(f=n((()=>{o=t(),i(),r(),s={title:`Forms/Switch`,component:a,parameters:{controls:{disable:!0}}},c={parameters:{controls:{disable:!1}},args:{label:`New contact alerts`,hint:``,boxed:!1,disabled:!1}},l={render:function(){let n=e();return(0,o.jsxs)(`div`,{className:`flex max-w-md flex-col gap-5`,children:[(0,o.jsx)(a,{label:n(`New contact alerts`,`Avisos de contato novo`),defaultChecked:!0}),(0,o.jsx)(a,{label:n(`Weekly summary`,`Resumo da semana`),hint:n(`Every Monday morning`,`Toda segunda de manhã`)}),(0,o.jsx)(a,{label:n(`Text message`,`Mensagem de texto`),hint:n(`Add a phone number first`,`Coloque um telefone antes`),disabled:!0})]})}},u={render:function(){let n=e();return(0,o.jsxs)(`div`,{className:`flex max-w-md flex-col gap-3`,children:[(0,o.jsx)(a,{boxed:!0,defaultChecked:!0,label:n(`Published`,`No site`),hint:n(`Clients can see this listing`,`Os clientes veem este imóvel`)}),(0,o.jsx)(a,{boxed:!0,label:n(`Highlight`,`Destaque`),hint:n(`Comes first in its category`,`Aparece primeiro na categoria`)})]})}},d=[`Playground`,`States`,`Boxed`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  args: { label: "New contact alerts", hint: "", boxed: false, disabled: false },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex max-w-md flex-col gap-5">
        <Switch label={t("New contact alerts", "Avisos de contato novo")} defaultChecked />
        <Switch label={t("Weekly summary", "Resumo da semana")} hint={t("Every Monday morning", "Toda segunda de manhã")} />
        <Switch label={t("Text message", "Mensagem de texto")} hint={t("Add a phone number first", "Coloque um telefone antes")} disabled />
      </div>
    );
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex max-w-md flex-col gap-3">
        <Switch boxed defaultChecked label={t("Published", "No site")} hint={t("Clients can see this listing", "Os clientes veem este imóvel")} />
        <Switch boxed label={t("Highlight", "Destaque")} hint={t("Comes first in its category", "Aparece primeiro na categoria")} />
      </div>
    );
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Boxed,c as Playground,l as States,d as __namedExportsOrder,s as default};