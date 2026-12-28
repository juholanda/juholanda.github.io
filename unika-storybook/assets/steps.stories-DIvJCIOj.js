import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{f,m}from"./iframe-uKTAvLB_.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as o}from"./check-RGuN63pM.js";import{n as s,t as c}from"./minus-CM5O4UmH.js";import{t as l}from"./cn-BSGHWyr_.js";function u({label:e,steps:f,onPick:m,disabled:r,className:t}){return(0,d.jsx)(`ol`,{"aria-label":e,style:{"--etapas":`repeat(${f.length}, minmax(0, 1fr))`},className:l(`grid grid-cols-3 gap-y-3 rounded-sm border border-sand bg-white p-3 sm:grid-cols-(--etapas) sm:p-4`,t),children:f.map((e,t)=>{let n=e.current||e.state===`current`,s=f.slice(t+1).some(e=>e.state!==`next`)||e.state===`done`||e.state===`skipped`,u=m?`button`:`div`;return(0,d.jsxs)(`li`,{className:`relative`,children:[t<f.length-1&&(0,d.jsx)(`span`,{"aria-hidden":`true`,className:l(`absolute top-[1.4375rem] right-0 left-10 h-0.5 rounded-full`,s?`bg-success`:`bg-sand`,t%3==2&&`max-sm:hidden`)}),(0,d.jsxs)(u,{...m&&{type:`button`,disabled:r||n,onClick:()=>m(e.id)},"aria-current":n?`step`:void 0,className:`group relative flex w-full flex-col items-start gap-2 rounded-xs p-2 text-left transition-colors enabled:hover:bg-cream`,children:[(0,d.jsx)(`span`,{"aria-hidden":`true`,className:l(`tabular grid size-8 place-items-center rounded-full border-2 text-sm font-semibold`,e.state===`done`&&`border-success bg-success text-white`,e.state===`current`&&l(`border-white text-white ring-2 ring-ink`,e.tone??`bg-gold-deep`),e.state===`skipped`&&`border-dashed border-stone-strong bg-white text-muted`,e.state===`next`&&`border-stone bg-white text-muted`),children:e.state===`done`?(0,d.jsx)(o,{size:16,strokeWidth:3}):e.state===`skipped`?(0,d.jsx)(c,{size:16}):t+1}),(0,d.jsxs)(`span`,{className:`min-w-0`,children:[(0,d.jsx)(`span`,{className:l(`block text-xs sm:text-sm`,n?`font-bold text-ink`:s?`font-semibold text-ink`:`font-medium text-muted group-enabled:group-hover:text-ink`),children:e.label}),(0,d.jsx)(`span`,{className:l(`block text-xs`,n?`font-semibold text-ink`:e.state===`done`?`text-success`:`text-muted`),children:e.caption})]})]})]},e.id)})})}var d;function i(){return(i=e((()=>{d=t(),n(),s()})))()}var p,a,h,g,_,v;function y(){return(y=e((()=>{p=t(),a=r(),i(),f(),h={title:`Navigation/Steps`,component:u,parameters:{controls:{disable:!0}}},g={name:`Sales stages`,render:function(){let e=m(),[f,r]=(0,a.useState)(2),t=[[`novo`,e(`New`,`Novo`)],[`atendimento`,e(`In contact`,`Em atendimento`)],[`visita`,e(`Visit booked`,`Visita marcada`)],[`proposta`,e(`Offer`,`Proposta`)],[`credito`,e(`Credit check`,`Análise de crédito`)],[`fechado`,e(`Closed`,`Fechou negócio`)]],n={novo:`bg-stage-novo`,atendimento:`bg-stage-atendimento`,visita:`bg-stage-visita`,proposta:`bg-stage-proposta`,credito:`bg-stage-credito`,fechado:`bg-stage-fechado`},o={done:e(`Done`,`Concluída`),current:e(`Current stage`,`Etapa atual`),next:e(`Next`,`A seguir`),skipped:e(`Skipped`,`Pulada`)},s=t.map(([e,m],r)=>{let t=r<f?`done`:r===f?`current`:`next`;return{id:e,label:m,state:t,caption:o[t],tone:n[e]}});return(0,p.jsx)(u,{label:e(`Sales stage`,`Etapa da venda`),steps:s,onPick:e=>r(t.findIndex(([f])=>f===e))})}},_={name:`Read only, with a skipped step`,render:function(){let e=m();return(0,p.jsx)(u,{label:e(`Document delivery`,`Entrega de documentos`),steps:[{id:`a`,label:e(`Request`,`Pedido`),state:`done`,caption:e(`Done`,`Concluída`)},{id:`b`,label:e(`Draft`,`Rascunho`),state:`skipped`,caption:e(`Skipped`,`Pulada`)},{id:`c`,label:e(`Review`,`Revisão`),state:`current`,caption:e(`Current step`,`Etapa atual`)},{id:`d`,label:e(`Signature`,`Assinatura`),state:`next`,caption:e(`Next`,`A seguir`)}]})}},v=[`SalesStages`,`ReadOnly`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Sales stages",
  render: function Render() {
    const t = useT();
    const [at, setAt] = useState(2);
    const list = [["novo", t("New", "Novo")], ["atendimento", t("In contact", "Em atendimento")], ["visita", t("Visit booked", "Visita marcada")], ["proposta", t("Offer", "Proposta")], ["credito", t("Credit check", "Análise de crédito")], ["fechado", t("Closed", "Fechou negócio")]];
    const tones: Record<string, string> = { novo: "bg-stage-novo", atendimento: "bg-stage-atendimento", visita: "bg-stage-visita", proposta: "bg-stage-proposta", credito: "bg-stage-credito", fechado: "bg-stage-fechado" };
    const words = { done: t("Done", "Concluída"), current: t("Current stage", "Etapa atual"), next: t("Next", "A seguir"), skipped: t("Skipped", "Pulada") };
    const steps: StepItem[] = list.map(([id, label], i) => {
      const state = i < at ? "done" : i === at ? "current" : "next";
      return { id, label, state, caption: words[state], tone: tones[id] };
    });
    return <Stepper label={t("Sales stage", "Etapa da venda")} steps={steps} onPick={(id) => setAt(list.findIndex(([x]) => x === id))} />;
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Read only, with a skipped step",
  render: function Render() {
    const t = useT();
    return (
      <Stepper
        label={t("Document delivery", "Entrega de documentos")}
        steps={[
          { id: "a", label: t("Request", "Pedido"), state: "done", caption: t("Done", "Concluída") },
          { id: "b", label: t("Draft", "Rascunho"), state: "skipped", caption: t("Skipped", "Pulada") },
          { id: "c", label: t("Review", "Revisão"), state: "current", caption: t("Current step", "Etapa atual") },
          { id: "d", label: t("Signature", "Assinatura"), state: "next", caption: t("Next", "A seguir") },
        ]}
      />
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ReadOnly,g as SalesStages,v as __namedExportsOrder,h as default};