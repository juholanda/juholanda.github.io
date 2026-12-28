import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{d,m as a,v as r}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as o}from"./badge-CsHEH_2C.js";var s,c,l,u,i;function f(){return(f=e((()=>{s=t(),n(),a(),c={title:`Data/Badge`,component:o,argTypes:{variant:{control:`select`,options:[`sale`,`rent`,`launch`,`featured`,`demo`,`sold`,`reserved`,`lastUnits`,`neutral`,`success`,`warning`,`danger`,`info`]}},args:{children:`For sale`,variant:`sale`}},l={},u={render:function(){let e=r(),a=[[e(`Property`,`Imóvel`),[[`sale`,e(`For sale`,`Venda`)],[`rent`,e(`For rent`,`Aluguel`)],[`launch`,e(`New launch`,`Lançamento`)],[`featured`,e(`Featured`,`Destaque`)]]],[e(`Availability`,`Disponibilidade`),[[`reserved`,e(`Reserved`,`Reservado`)],[`lastUnits`,e(`Last units`,`Últimas unidades`)],[`sold`,e(`Sold`,`Vendido`)]]],[e(`Admin panel`,`Painel`),[[`success`,e(`Published`,`Publicado`)],[`warning`,e(`Draft`,`Rascunho`)],[`info`,e(`New lead`,`Novo lead`)],[`danger`,e(`Lost`,`Perdido`)],[`neutral`,e(`You`,`Você`)]]],[e(`Sample data`,`Dado de exemplo`),[[`demo`,e(`Demo`,`Demonstrativo`)]]]];return(0,s.jsx)(`div`,{children:a.map(([e,a])=>(0,s.jsx)(d,{label:e,children:a.map(([e,d])=>(0,s.jsx)(o,{variant:e,children:d},e))},e))})}},i=[`Playground`,`AllVariants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const groups: [string, [BadgeVariant, string][]][] = [
      [t("Property", "Imóvel"), [["sale", t("For sale", "Venda")], ["rent", t("For rent", "Aluguel")], ["launch", t("New launch", "Lançamento")], ["featured", t("Featured", "Destaque")]]],
      [t("Availability", "Disponibilidade"), [["reserved", t("Reserved", "Reservado")], ["lastUnits", t("Last units", "Últimas unidades")], ["sold", t("Sold", "Vendido")]]],
      [t("Admin panel", "Painel"), [["success", t("Published", "Publicado")], ["warning", t("Draft", "Rascunho")], ["info", t("New lead", "Novo lead")], ["danger", t("Lost", "Perdido")], ["neutral", t("You", "Você")]]],
      [t("Sample data", "Dado de exemplo"), [["demo", t("Demo", "Demonstrativo")]]],
    ];
    return (
      <div>
        {groups.map(([label, items]) => (
          <Row key={label} label={label}>
            {items.map(([v, text]) => <Badge key={v} variant={v}>{text}</Badge>)}
          </Row>
        ))}
      </div>
    );
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as AllVariants,l as Playground,i as __namedExportsOrder,c as default};