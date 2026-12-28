import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{a,f,i,m}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as s}from"./createLucideIcon-BKtyJL1x.js";import{n as c,t as l}from"./arrow-right-qxzQgILR.js";import{n as u,t as d}from"./map-pin-CuW_WCNH.js";import{n as o,t as p}from"./user-plus-DVN7L6S9.js";import{n as r,t as h}from"./link-bx8fClSh.js";import{n as g,t as _}from"./trend-hmQV83r8.js";var v,y;function b(){return(b=e((()=>{n(),(v={name:`phone-call`,size:24,node:[[`path`,{d:`M13 2a9 9 0 0 1 9 9`,key:`1itnx2`}],[`path`,{d:`M13 6a5 5 0 0 1 5 5`,key:`11nki7`}],[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]}).node,y=s(v)})))()}function x({label:e,value:a,icon:f,note:m,tone:t=`neutral`,link:n}){return n?(0,S.jsxs)(r,{href:n.href,className:`group flex h-full flex-col rounded-sm border border-sand bg-white transition-shadow hover:shadow-sm`,children:[(0,S.jsxs)(`span`,{className:`flex flex-1 items-start gap-3.5 p-4 sm:p-5`,children:[f&&(0,S.jsx)(`span`,{className:`hidden size-11 shrink-0 place-items-center rounded-xs border border-sand text-gold-deep sm:grid`,children:(0,S.jsx)(f,{size:20,"aria-hidden":`true`})}),(0,S.jsxs)(`span`,{className:`min-w-0`,children:[(0,S.jsx)(`span`,{className:`block text-sm font-medium text-ink-soft`,children:e}),(0,S.jsxs)(`span`,{className:`mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5`,children:[(0,S.jsx)(`span`,{className:`tabular text-xl font-semibold`,children:a}),m&&(0,S.jsx)(i,{tone:t,children:m})]})]})]}),(0,S.jsxs)(`span`,{className:`flex items-center justify-between gap-2 border-t border-sand px-4 py-2.5 text-xs font-medium text-muted group-hover:text-ink sm:px-5`,children:[n.label,` `,(0,S.jsx)(l,{size:14,"aria-hidden":`true`,className:`shrink-0`})]})]}):(0,S.jsxs)(`div`,{className:`flex h-full flex-col gap-2 rounded-sm border border-sand bg-white p-5`,children:[(0,S.jsx)(`span`,{className:`text-sm text-ink-soft`,children:e}),(0,S.jsxs)(`span`,{className:`flex flex-wrap items-center gap-x-2.5 gap-y-1.5`,children:[(0,S.jsx)(`span`,{className:`tabular text-xl font-semibold 2xl:text-2xl`,children:a}),m&&(0,S.jsx)(i,{tone:t,children:m})]})]})}var S;function C(){return(C=e((()=>{S=t(),c(),h(),a()})))()}var w,T,E,D,O,k,A;function j(){return(j=e((()=>{w=t(),u(),b(),o(),C(),g(),f(),T={title:`Data/Stat card`,component:x,subcomponents:{Trend:_},parameters:{controls:{disable:!0}}},E={parameters:{controls:{disable:!1}},argTypes:{tone:{control:`inline-radio`,options:[`success`,`warning`,`danger`,`info`,`neutral`]}},args:{label:`New contacts`,value:8,note:`On track`,tone:`success`}},D={name:`With link`,render:function(){let e=m();return(0,w.jsxs)(`div`,{className:`grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3`,children:[(0,w.jsx)(x,{icon:y,label:e(`Call back`,`Ligar de volta`),value:5,note:e(`2 late`,`2 atrasadas`),tone:`danger`,link:{href:`#calls`,label:e(`See calendar`,`Ver a agenda`)}}),(0,w.jsx)(x,{icon:p,label:e(`New contacts`,`Contatos novos`),value:8,note:e(`On track`,`Em dia`),tone:`success`,link:{href:`#contacts`,label:e(`See contacts`,`Ver os contatos`)}}),(0,w.jsx)(x,{icon:d,label:e(`Visits today`,`Visitas hoje`),value:3,note:e(`Next at 2 pm`,`Próxima 14:00`),tone:`info`,link:{href:`#visits`,label:e(`See visits`,`Ver as visitas`)}})]})}},O={render:function(){let e=m();return(0,w.jsxs)(`div`,{className:`grid max-w-2xl gap-4 sm:grid-cols-2`,children:[(0,w.jsx)(x,{label:e(`Contacts in 6 months`,`Contatos em 6 meses`),value:128}),(0,w.jsx)(x,{label:e(`Closed deals`,`Negócios fechados`),value:9})]})}},k={name:`Comparison with the previous period`,render:function(){let e=m();return(0,w.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,w.jsx)(_,{change:4,text:e(`4 more than last month`,`4 a mais que no mês passado`)}),(0,w.jsx)(_,{change:-2,text:e(`2 fewer than last month`,`2 a menos que no mês passado`)}),(0,w.jsx)(_,{change:3,upIsGood:!1,text:e(`3 more late calls`,`3 ligações atrasadas a mais`)}),(0,w.jsx)(_,{change:0,text:e(`Same as last month`,`Igual ao mês passado`)})]})}},A=[`Playground`,`WithLink`,`Plain`,`Comparison`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  argTypes: { tone: { control: "inline-radio", options: ["success", "warning", "danger", "info", "neutral"] } },
  args: { label: "New contacts", value: 8, note: "On track", tone: "success" },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "With link",
  render: function Render() {
    const t = useT();
    return (
      <div className="grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard icon={PhoneCall} label={t("Call back", "Ligar de volta")} value={5} note={t("2 late", "2 atrasadas")} tone="danger" link={{ href: "#calls", label: t("See calendar", "Ver a agenda") }} />
        <StatCard icon={UserPlus} label={t("New contacts", "Contatos novos")} value={8} note={t("On track", "Em dia")} tone="success" link={{ href: "#contacts", label: t("See contacts", "Ver os contatos") }} />
        <StatCard icon={MapPin} label={t("Visits today", "Visitas hoje")} value={3} note={t("Next at 2 pm", "Próxima 14:00")} tone="info" link={{ href: "#visits", label: t("See visits", "Ver as visitas") }} />
      </div>
    );
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
        <StatCard label={t("Contacts in 6 months", "Contatos em 6 meses")} value={128} />
        <StatCard label={t("Closed deals", "Negócios fechados")} value={9} />
      </div>
    );
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Comparison with the previous period",
  render: function Render() {
    const t = useT();
    return (
      <div className="flex flex-wrap gap-3">
        <Trend change={4} text={t("4 more than last month", "4 a mais que no mês passado")} />
        <Trend change={-2} text={t("2 fewer than last month", "2 a menos que no mês passado")} />
        <Trend change={3} upIsGood={false} text={t("3 more late calls", "3 ligações atrasadas a mais")} />
        <Trend change={0} text={t("Same as last month", "Igual ao mês passado")} />
      </div>
    );
  },
}`,...k.parameters?.docs?.source}}}})))()}j();export{k as Comparison,O as Plain,E as Playground,D as WithLink,A as __namedExportsOrder,T as default};