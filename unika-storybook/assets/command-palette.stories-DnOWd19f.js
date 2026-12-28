import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{i,n as o,r as s,t as c}from"./inbox-CXTlXK9_.js";import{n as l,t as u}from"./calendar-days-zG7jtmxp.js";import{n as d,t as f}from"./user-plus-DVN7L6S9.js";import{i as p,t as a}from"./button-BIOeBXdm.js";import{n as h,t as g}from"./command-palette-CW4Jk31h.js";var _,e,y,b,x;function S(){return(S=n((()=>{_=t(),i(),l(),o(),d(),e=r(),p(),h(),m(),y={title:`Navigation/Command palette`,component:g,parameters:{controls:{disable:!0}}},b={render:function(){let n=v(),[m,r]=(0,e.useState)(!1),[t,i]=(0,e.useState)(``),o=n=>({id:n,label:n,onSelect:()=>i(n)});return(0,_.jsxs)(`div`,{className:`flex flex-col items-start gap-3`,children:[(0,_.jsx)(a,{variant:`outline`,onClick:()=>r(!0),children:n(`Quick search`,`Busca rápida`)}),(0,_.jsx)(`p`,{"aria-live":`polite`,className:`text-sm text-muted`,children:t}),(0,_.jsx)(g,{open:m,onClose:()=>r(!1),label:n(`Quick search`,`Busca rápida`),placeholder:n(`Go to a page or start something`,`Ir para uma página ou começar algo`),emptyText:n(`Nothing found.`,`Nada encontrado.`),groups:[{title:n(`Pages`,`Páginas`),items:[{...o(n(`Contacts`,`Contatos`)),icon:c},{...o(n(`Calendar`,`Agenda`)),icon:u},{...o(n(`Homes`,`Imóveis`)),icon:s}]},{title:n(`Actions`,`Ações`),items:[{...o(n(`New contact`,`Novo contato`)),icon:f}]}]})]})}},x=[`Example`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [open, setOpen] = useState(false);
    const [last, setLast] = useState("");
    const go = (label: string) => ({ id: label, label, onSelect: () => setLast(label) });
    return (
      <div className="flex flex-col items-start gap-3">
        <Button variant="outline" onClick={() => setOpen(true)}>{t("Quick search", "Busca rápida")}</Button>
        <p aria-live="polite" className="text-sm text-muted">{last}</p>
        <CommandPalette
          open={open}
          onClose={() => setOpen(false)}
          label={t("Quick search", "Busca rápida")}
          placeholder={t("Go to a page or start something", "Ir para uma página ou começar algo")}
          emptyText={t("Nothing found.", "Nada encontrado.")}
          groups={[
            { title: t("Pages", "Páginas"), items: [{ ...go(t("Contacts", "Contatos")), icon: Inbox }, { ...go(t("Calendar", "Agenda")), icon: CalendarDays }, { ...go(t("Homes", "Imóveis")), icon: Building2 }] },
            { title: t("Actions", "Ações"), items: [{ ...go(t("New contact", "Novo contato")), icon: UserPlus }] },
          ]}
        />
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as Example,x as __namedExportsOrder,y as default};