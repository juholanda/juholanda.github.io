import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v as e}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as i,r,t as o}from"./progress-UMzWlHO8.js";var s,c,l,u,d,f,p;function a(){return(a=n((()=>{s=t(),r(),m(),c={title:`Data/Progress and bars`,component:i,subcomponents:{BarList:o},parameters:{controls:{disable:!0}}},l={parameters:{controls:{disable:!1}},args:{label:`Documents`,value:3,max:5,valueText:`3 of 5`,className:`max-w-md`}},u={render:function(){let n=e();return(0,s.jsxs)(`div`,{className:`flex max-w-md flex-col gap-6`,children:[(0,s.jsx)(i,{label:n(`Documents`,`Documentos`),value:3,max:5,valueText:n(`3 of 5`,`3 de 5`)}),(0,s.jsx)(i,{label:n(`Sending photos`,`Enviando fotos`),value:72}),(0,s.jsx)(i,{label:n(`Complete`,`Completo`),value:100,tone:`bg-success`})]})}},d={render:function(){let n=e();return(0,s.jsx)(`div`,{className:`max-w-xl`,children:(0,s.jsx)(o,{label:n(`Contacts by stage`,`Contatos por etapa`),rows:[{name:n(`New`,`Novo`),value:12,tone:`bg-stage-novo`},{name:n(`Visit booked`,`Visita marcada`),value:7,tone:`bg-stage-visita`},{name:n(`Offer`,`Proposta`),value:4,tone:`bg-stage-proposta`},{name:n(`Closed`,`Fechou negócio`),value:2,tone:`bg-stage-fechado`}]})})}},f={name:`Without a known end`,render:function(){let n=e();return(0,s.jsx)(i,{className:`max-w-md`,label:n(`Preparing the photos`,`Preparando as fotos`)})}},p=[`Playground`,`Progress`,`Bars`,`Unknown`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  args: { label: "Documents", value: 3, max: 5, valueText: "3 of 5", className: "max-w-md" },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex max-w-md flex-col gap-6">
        <ProgressBar label={t("Documents", "Documentos")} value={3} max={5} valueText={t("3 of 5", "3 de 5")} />
        <ProgressBar label={t("Sending photos", "Enviando fotos")} value={72} />
        <ProgressBar label={t("Complete", "Completo")} value={100} tone="bg-success" />
      </div>
    );
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="max-w-xl">
        <BarList label={t("Contacts by stage", "Contatos por etapa")} rows={[{ name: t("New", "Novo"), value: 12, tone: "bg-stage-novo" }, { name: t("Visit booked", "Visita marcada"), value: 7, tone: "bg-stage-visita" }, { name: t("Offer", "Proposta"), value: 4, tone: "bg-stage-proposta" }, { name: t("Closed", "Fechou negócio"), value: 2, tone: "bg-stage-fechado" }]} />
      </div>
    );
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Without a known end",
  render: function Render() {
    const t = useT();
    return <ProgressBar className="max-w-md" label={t("Preparing the photos", "Preparando as fotos")} />;
  },
}`,...f.parameters?.docs?.source}}}})))()}a();export{d as Bars,l as Playground,u as Progress,f as Unknown,p as __namedExportsOrder,c as default};