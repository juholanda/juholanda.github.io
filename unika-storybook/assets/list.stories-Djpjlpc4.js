import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,o,s,v as i}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as e,t as d}from"./action-menu-0WEFCkqB.js";import{n as c,t as l}from"./avatar-suxdg0Nz.js";import{n as u,r,t as f}from"./list-yOruucso.js";var p,a,h,g;function _(){return(_=n((()=>{p=t(),e(),c(),r(),s(),m(),a={title:`Data/List`,component:f,subcomponents:{ListItem:u},parameters:{controls:{disable:!0}}},h={render:function(){let n=i(),m=[[`Ana Lima`,n(`Apartment, 3 bedrooms`,`Apartamento, 3 quartos`),n(`Late call`,`Ligação atrasada`),`danger`],[`Bruno Sá`,n(`House with a yard`,`Casa com quintal`),n(`Visit today`,`Visita hoje`),`info`],[`Célia Prado`,n(`Apartment for rent`,`Apartamento para alugar`),n(`On track`,`Em dia`),`success`]];return(0,p.jsx)(f,{label:n(`Contacts`,`Contatos`),className:`max-w-2xl`,children:m.map(([m,s,i,t])=>(0,p.jsx)(u,{href:`#contact`,leading:(0,p.jsx)(l,{name:m,size:36}),title:m,description:s,meta:(0,p.jsx)(o,{tone:t,children:i}),action:(0,p.jsx)(d,{size:`sm`,label:n(`More`,`Mais`),ariaLabel:`${n(`More about`,`Mais sobre`)} ${m}`,items:[{label:n(`Open`,`Abrir`),onSelect:()=>{}},{label:n(`Book a visit`,`Marcar visita`),onSelect:()=>{}}]})},m))})}},g=[`People`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as People,g as __namedExportsOrder,a as default};