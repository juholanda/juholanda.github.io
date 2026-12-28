import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m as r,v as e}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{t as i}from"./cn-BSGHWyr_.js";function a({items:n,className:r}){return(0,o.jsx)(`ol`,{className:i(`flex flex-col`,r),children:n.map((r,e)=>(0,o.jsxs)(`li`,{className:`relative flex gap-3 pb-5 last:pb-0`,children:[e<n.length-1&&(0,o.jsx)(`span`,{className:`absolute top-3 left-[5px] h-full w-px bg-sand`,"aria-hidden":`true`}),(0,o.jsx)(`span`,{className:i(`relative mt-1.5 size-[11px] shrink-0 rounded-full ring-2 ring-white`,r.tone??`bg-stone`),"aria-hidden":`true`}),(0,o.jsx)(`div`,{className:`min-w-0`,children:r.body})]},r.id))})}var o;function s(){return(s=n((()=>{o=t()})))()}var c,l,u,d;function f(){return(f=n((()=>{c=t(),s(),r(),l={title:`Data/Timeline`,component:a,parameters:{controls:{disable:!0}}},u={render:function(){let n=e(),r=(n,r,e,t)=>({id:n,tone:r,body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`p`,{className:`text-sm`,children:e}),(0,c.jsx)(`p`,{className:`text-xs text-muted`,children:t})]})});return(0,c.jsx)(a,{className:`max-w-md`,items:[r(3,`bg-stage-visita`,n(`Visit booked for Thursday.`,`Visita marcada para quinta.`),n(`Today, 10:20`,`Hoje, 10:20`)),r(2,`bg-ink-soft`,n(`Note: prefers a high floor.`,`Anotação: prefere andar alto.`),n(`Yesterday, 16:05`,`Ontem, 16:05`)),r(1,`bg-info`,n(`Contact received from the site.`,`Contato chegou pelo site.`),n(`Monday, 09:12`,`Segunda, 09:12`))]})}},d=[`Example`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const item = (id: number, tone: string, text: string, when: string) => ({ id, tone, body: <><p className="text-sm">{text}</p><p className="text-xs text-muted">{when}</p></> });
    return (
      <Timeline
        className="max-w-md"
        items={[
          item(3, "bg-stage-visita", t("Visit booked for Thursday.", "Visita marcada para quinta."), t("Today, 10:20", "Hoje, 10:20")),
          item(2, "bg-ink-soft", t("Note: prefers a high floor.", "Anotação: prefere andar alto."), t("Yesterday, 16:05", "Ontem, 16:05")),
          item(1, "bg-info", t("Contact received from the site.", "Contato chegou pelo site."), t("Monday, 09:12", "Segunda, 09:12")),
        ]}
      />
    );
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Example,d as __namedExportsOrder,l as default};