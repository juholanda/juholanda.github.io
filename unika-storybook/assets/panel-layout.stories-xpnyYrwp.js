import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{i,n as u,r,t as s}from"./inbox-CXTlXK9_.js";import{n as c,t as l}from"./calendar-days-zG7jtmxp.js";import{a,i as d,n as f,r as p}from"./nav-list-CIPRr9WU.js";import{i as g,n as h,o,r as _}from"./skeleton-JI7asFWB.js";var e,y,b,x;function S(){return(S=n((()=>{e=t(),i(),c(),u(),a(),p(),o(),m(),y={title:`Patterns/Panel layout`,parameters:{controls:{disable:!0}}},b={render:function(){let n=v();return(0,e.jsxs)(`div`,{className:`flex min-h-[36rem] overflow-hidden rounded-md border border-sand bg-cream`,children:[(0,e.jsx)(`nav`,{"aria-label":n(`Panel`,`Painel`),className:`hidden w-56 shrink-0 border-r border-sand bg-white p-4 md:block`,children:(0,e.jsx)(f,{groups:[{items:[{href:`#1`,label:n(`Today`,`Hoje`),icon:d,current:!0},{href:`#2`,label:n(`Contacts`,`Contatos`),icon:s},{href:`#3`,label:n(`Calendar`,`Agenda`),icon:l},{href:`#4`,label:n(`Homes`,`Imóveis`),icon:r}]}]})}),(0,e.jsxs)(`div`,{className:`flex min-w-0 flex-1 flex-col gap-6 p-5 md:p-8`,children:[(0,e.jsxs)(`div`,{className:`flex items-center justify-between gap-4`,children:[(0,e.jsx)(`p`,{className:`font-display text-2xl font-semibold`,children:n(`Page title`,`Título da página`)}),(0,e.jsx)(h,{className:`h-10 w-32`})]}),(0,e.jsx)(g,{}),(0,e.jsx)(_,{rows:4})]})]})}},x=[`Example`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="flex min-h-[36rem] overflow-hidden rounded-md border border-sand bg-cream">
        <nav aria-label={t("Panel", "Painel")} className="hidden w-56 shrink-0 border-r border-sand bg-white p-4 md:block">
          <SideNav groups={[{ items: [{ href: "#1", label: t("Today", "Hoje"), icon: Sun, current: true }, { href: "#2", label: t("Contacts", "Contatos"), icon: Inbox }, { href: "#3", label: t("Calendar", "Agenda"), icon: CalendarDays }, { href: "#4", label: t("Homes", "Imóveis"), icon: Building2 }] }]} />
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-6 p-5 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-2xl font-semibold">{t("Page title", "Título da página")}</p>
            <Skeleton className="h-10 w-32" />
          </div>
          <SkeletonStats />
          <SkeletonList rows={4} />
        </div>
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as Example,x as __namedExportsOrder,y as default};