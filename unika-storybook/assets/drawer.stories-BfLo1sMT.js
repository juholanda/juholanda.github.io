import{n}from"./rolldown-runtime-ltQkTZr0.js";import{f,m}from"./iframe-uKTAvLB_.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{i,t as o}from"./button-BIOeBXdm.js";import{n as s,t as c}from"./checkbox-Bf6HWmb6.js";import{r as l,t as u}from"./modal-D0H9I9ka.js";import{n as d,t as a}from"./description-list-CmqdmDqa.js";var p,e,h,g,_,v;function y(){return(y=n((()=>{p=t(),e=r(),i(),s(),d(),l(),f(),h={title:`Overlays/Drawer`,component:u,parameters:{controls:{disable:!0}}},g={render:function(){let n=m(),[f,r]=(0,e.useState)(!1),t=()=>r(!1);return(0,p.jsxs)(`div`,{children:[(0,p.jsx)(o,{variant:`outline`,onClick:()=>r(!0),children:n(`See contact`,`Ver contato`)}),(0,p.jsx)(u,{open:f,onClose:t,closeLabel:n(`Close`,`Fechar`),title:`Ana Lima`,description:n(`Arrived today`,`Chegou hoje`),footer:(0,p.jsx)(o,{onClick:t,children:n(`Book a visit`,`Marcar visita`)}),children:(0,p.jsx)(a,{className:`sm:grid-cols-2!`,items:[{label:n(`Looking for`,`Procura`),value:n(`Apartment`,`Apartamento`)},{label:n(`Bedrooms`,`Quartos`),value:`3`},{label:n(`Note`,`Observação`),value:n(`Prefers a high floor.`,`Prefere andar alto.`),wide:!0}]})})]})}},_={render:function(){let n=m(),[f,r]=(0,e.useState)(!1),t=()=>r(!1);return(0,p.jsxs)(`div`,{children:[(0,p.jsx)(o,{variant:`outline`,onClick:()=>r(!0),children:n(`Filters`,`Filtros`)}),(0,p.jsx)(u,{side:`bottom`,open:f,onClose:t,closeLabel:n(`Close`,`Fechar`),title:n(`Filters`,`Filtros`),footer:(0,p.jsx)(o,{onClick:t,children:n(`Show homes`,`Mostrar imóveis`)}),children:(0,p.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,p.jsx)(c,{label:n(`Balcony`,`Varanda`)}),(0,p.jsx)(c,{label:n(`Pool`,`Piscina`)}),(0,p.jsx)(c,{label:n(`Accepts pets`,`Aceita animais`)})]})})]})}},v=[`Side`,`Bottom`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <div>
        <Button variant="outline" onClick={() => setOpen(true)}>{t("See contact", "Ver contato")}</Button>
        <Drawer open={open} onClose={close} closeLabel={t("Close", "Fechar")} title="Ana Lima" description={t("Arrived today", "Chegou hoje")} footer={<Button onClick={close}>{t("Book a visit", "Marcar visita")}</Button>}>
          <DescriptionList className="sm:grid-cols-2!" items={[{ label: t("Looking for", "Procura"), value: t("Apartment", "Apartamento") }, { label: t("Bedrooms", "Quartos"), value: "3" }, { label: t("Note", "Observação"), value: t("Prefers a high floor.", "Prefere andar alto."), wide: true }]} />
        </Drawer>
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <div>
        <Button variant="outline" onClick={() => setOpen(true)}>{t("Filters", "Filtros")}</Button>
        <Drawer side="bottom" open={open} onClose={close} closeLabel={t("Close", "Fechar")} title={t("Filters", "Filtros")} footer={<Button onClick={close}>{t("Show homes", "Mostrar imóveis")}</Button>}>
          <div className="flex flex-col gap-4"><Checkbox label={t("Balcony", "Varanda")} /><Checkbox label={t("Pool", "Piscina")} /><Checkbox label={t("Accepts pets", "Aceita animais")} /></div>
        </Drawer>
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Bottom,g as Side,v as __namedExportsOrder,h as default};