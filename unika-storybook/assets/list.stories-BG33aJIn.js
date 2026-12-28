import{n}from"./rolldown-runtime-ltQkTZr0.js";import{a,f,i,m}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as o,t as s}from"./action-menu-0WEFCkqB.js";import{n as c,t as l}from"./avatar-suxdg0Nz.js";import{n as u,r,t as e}from"./list-yOruucso.js";var p,d,h,g;function _(){return(_=n((()=>{p=t(),o(),c(),r(),a(),f(),d={title:`Data/List`,component:e,subcomponents:{ListItem:u},parameters:{controls:{disable:!0}}},h={render:function(){let n=m(),a=[[`Ana Lima`,n(`Apartment, 3 bedrooms`,`Apartamento, 3 quartos`),n(`Late call`,`Ligação atrasada`),`danger`],[`Bruno Sá`,n(`House with a yard`,`Casa com quintal`),n(`Visit today`,`Visita hoje`),`info`],[`Célia Prado`,n(`Apartment for rent`,`Apartamento para alugar`),n(`On track`,`Em dia`),`success`]];return(0,p.jsx)(e,{label:n(`Contacts`,`Contatos`),className:`max-w-2xl`,children:a.map(([a,f,m,t])=>(0,p.jsx)(u,{href:`#contact`,leading:(0,p.jsx)(l,{name:a,size:36}),title:a,description:f,meta:(0,p.jsx)(i,{tone:t,children:m}),action:(0,p.jsx)(s,{size:`sm`,label:n(`More`,`Mais`),ariaLabel:`${n(`More about`,`Mais sobre`)} ${a}`,items:[{label:n(`Open`,`Abrir`),onSelect:()=>{}},{label:n(`Book a visit`,`Marcar visita`),onSelect:()=>{}}]})},a))})}},g=[`People`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const rows: [string, string, string, PillTone][] = [
      ["Ana Lima", t("Apartment, 3 bedrooms", "Apartamento, 3 quartos"), t("Late call", "Ligação atrasada"), "danger"],
      ["Bruno Sá", t("House with a yard", "Casa com quintal"), t("Visit today", "Visita hoje"), "info"],
      ["Célia Prado", t("Apartment for rent", "Apartamento para alugar"), t("On track", "Em dia"), "success"],
    ];
    return (
      <List label={t("Contacts", "Contatos")} className="max-w-2xl">
        {rows.map(([name, about, state, tone]) => (
          <ListItem key={name} href="#contact" leading={<Avatar name={name} size={36} />} title={name} description={about} meta={<Pill tone={tone}>{state}</Pill>} action={<ActionMenu size="sm" label={t("More", "Mais")} ariaLabel={\`\${t("More about", "Mais sobre")} \${name}\`} items={[{ label: t("Open", "Abrir"), onSelect: () => {} }, { label: t("Book a visit", "Marcar visita"), onSelect: () => {} }]} />} />
        ))}
      </List>
    );
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as People,g as __namedExportsOrder,d as default};