import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v as e}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as i,t as a}from"./circle-question-mark-gO99j7So.js";import{n as o,r,t as c}from"./accordion-CXjMwHUW.js";var l,u,d,f,p,s;function h(){return(h=n((()=>{l=t(),i(),r(),m(),u={title:`Layout/Accordion`,component:c,subcomponents:{Disclosure:o},parameters:{controls:{disable:!0}}},d={render:function(){let n=e();return(0,l.jsx)(c,{className:`max-w-2xl`,size:`lg`,name:`faq`,items:[{title:n(`Can I use my savings fund?`,`Posso usar o FGTS?`),content:n(`Yes, for the down payment or to lower the monthly payment.`,`Sim, na entrada ou para diminuir a parcela.`),defaultOpen:!0},{title:n(`How long does the approval take?`,`Quanto tempo leva a aprovação?`),content:n(`It depends on the bank and on the documents.`,`Depende do banco e dos documentos.`)},{title:n(`Can I visit on Saturday?`,`Posso visitar no sábado?`),content:n(`Yes, in the morning.`,`Sim, pela manhã.`)}]})}},f={render:function(){let n=e();return(0,l.jsx)(c,{className:`max-w-md`,items:[{title:n(`Address`,`Endereço`),content:n(`Street, number and neighborhood.`,`Rua, número e bairro.`)},{title:n(`Photos`,`Fotos`),content:n(`The first photo is the cover.`,`A primeira foto é a capa.`)}]})}},p={name:`Optional detail`,render:function(){let n=e();return(0,l.jsx)(o,{className:`max-w-xl`,icon:(0,l.jsx)(a,{size:16,"aria-hidden":`true`}),label:n(`How it works`,`Como funciona`),children:(0,l.jsx)(`p`,{className:`mt-3 text-sm text-ink-soft`,children:n(`Choose the homes, name the list and send the link to the client.`,`Escolha os imóveis, dê um nome à lista e mande o link para o cliente.`)})})}},s=[`Questions`,`Compact`,`OptionalDetail`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <Accordion
        className="max-w-2xl"
        size="lg"
        name="faq"
        items={[
          { title: t("Can I use my savings fund?", "Posso usar o FGTS?"), content: t("Yes, for the down payment or to lower the monthly payment.", "Sim, na entrada ou para diminuir a parcela."), defaultOpen: true },
          { title: t("How long does the approval take?", "Quanto tempo leva a aprovação?"), content: t("It depends on the bank and on the documents.", "Depende do banco e dos documentos.") },
          { title: t("Can I visit on Saturday?", "Posso visitar no sábado?"), content: t("Yes, in the morning.", "Sim, pela manhã.") },
        ]}
      />
    );
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <Accordion
        className="max-w-md"
        items={[
          { title: t("Address", "Endereço"), content: t("Street, number and neighborhood.", "Rua, número e bairro.") },
          { title: t("Photos", "Fotos"), content: t("The first photo is the cover.", "A primeira foto é a capa.") },
        ]}
      />
    );
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Optional detail",
  render: function Render() {
    const t = useT();
    return (
      <Disclosure className="max-w-xl" icon={<CircleHelp size={16} aria-hidden="true" />} label={t("How it works", "Como funciona")}>
        <p className="mt-3 text-sm text-ink-soft">{t("Choose the homes, name the list and send the link to the client.", "Escolha os imóveis, dê um nome à lista e mande o link para o cliente.")}</p>
      </Disclosure>
    );
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Compact,p as OptionalDetail,d as Questions,s as __namedExportsOrder,u as default};