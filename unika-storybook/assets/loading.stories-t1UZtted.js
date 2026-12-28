import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as c,r,t as u}from"./spinner-n-FYAw6P.js";import{a,i,n as l,o,r as d,t as f}from"./skeleton-JI7asFWB.js";var p,s,h,g,_,e;function y(){return(y=n((()=>{p=t(),o(),r(),m(),s={title:`Feedback/Loading`,component:c,subcomponents:{LoadingState:u,Skeleton:l,SkeletonText:a,SkeletonList:d,SkeletonStats:i},parameters:{controls:{disable:!0}}},h={parameters:{controls:{disable:!1}},args:{size:28,label:`Loading`}},g={render:function(){let n=v();return(0,p.jsxs)(`div`,{className:`grid gap-6 md:grid-cols-3`,children:[(0,p.jsx)(`div`,{className:`flex items-center justify-center rounded-sm border border-sand p-6`,children:(0,p.jsx)(c,{label:n(`Loading`,`Carregando`)})}),(0,p.jsx)(`div`,{className:`rounded-sm border border-sand`,children:(0,p.jsx)(u,{label:n(`Loading homes`,`Carregando imóveis`)})}),(0,p.jsxs)(`div`,{className:`flex flex-col gap-3 rounded-sm border border-sand p-6`,children:[(0,p.jsx)(l,{className:`h-32 rounded-sm`}),(0,p.jsx)(l,{className:`h-4 w-1/3`}),(0,p.jsx)(l,{className:`h-6 w-4/5`})]})]})}},_={name:`Outlines of the panel`,render:function(){let n=v();return(0,p.jsxs)(f,{label:n(`Loading the panel`,`Carregando o painel`),className:`flex max-w-4xl flex-col gap-6`,children:[(0,p.jsx)(i,{}),(0,p.jsx)(d,{rows:3}),(0,p.jsx)(a,{className:`max-w-md`})]})}},e=[`Playground`,`Examples`,`Outlines`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  args: { size: 28, label: "Loading" },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="grid gap-6 md:grid-cols-3">
        <div className="flex items-center justify-center rounded-sm border border-sand p-6"><Spinner label={t("Loading", "Carregando")} /></div>
        <div className="rounded-sm border border-sand"><LoadingState label={t("Loading homes", "Carregando imóveis")} /></div>
        <div className="flex flex-col gap-3 rounded-sm border border-sand p-6"><Skeleton className="h-32 rounded-sm" /><Skeleton className="h-4 w-1/3" /><Skeleton className="h-6 w-4/5" /></div>
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Outlines of the panel",
  render: function Render() {
    const t = useT();
    return (
      <LoadingArea label={t("Loading the panel", "Carregando o painel")} className="flex max-w-4xl flex-col gap-6">
        <SkeletonStats />
        <SkeletonList rows={3} />
        <SkeletonText className="max-w-md" />
      </LoadingArea>
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{g as Examples,_ as Outlines,h as Playground,e as __namedExportsOrder,s as default};