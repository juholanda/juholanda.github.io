import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{i,t as o}from"./button-BIOeBXdm.js";import{r as s,t as c}from"./input-LplKB1Nf.js";import{n as l,r as u}from"./modal-D0H9I9ka.js";function d({open:n,onClose:m,onConfirm:v,title:r,description:t,confirmLabel:i,cancelLabel:s=`Cancelar`,tone:c=`danger`,pending:u}){return(0,f.jsx)(l,{open:n,onClose:m,title:r,description:t,size:`sm`,footer:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{variant:`outline`,onClick:m,children:s}),(0,f.jsx)(o,{variant:c,loading:u,onClick:v,children:i})]})})}var f;function p(){return(p=n((()=>{f=t(),i(),u()})))()}var a,h,g,_,e,y;function b(){return(b=n((()=>{a=t(),h=r(),i(),p(),s(),u(),m(),g={title:`Overlays/Dialog`,component:l,subcomponents:{ConfirmDialog:d},parameters:{controls:{disable:!0}}},_={render:function(){let n=v(),[m,r]=(0,h.useState)(!1),t=()=>r(!1);return(0,a.jsxs)(`div`,{children:[(0,a.jsx)(o,{onClick:()=>r(!0),children:n(`Register offer`,`Registrar proposta`)}),(0,a.jsx)(l,{open:m,onClose:t,closeLabel:n(`Close`,`Fechar`),title:n(`Register offer`,`Registrar proposta`),description:n(`The contact moves to the Offer stage.`,`O contato passa para a etapa Proposta.`),footer:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(o,{variant:`outline`,onClick:t,children:n(`Cancel`,`Cancelar`)}),(0,a.jsx)(o,{onClick:t,children:n(`Save offer`,`Salvar proposta`)})]}),children:(0,a.jsxs)(`div`,{className:`grid gap-5 sm:grid-cols-2`,children:[(0,a.jsx)(c,{id:`m-value`,label:n(`Offer amount`,`Valor da proposta`),defaultValue:`R$ 240.000`}),(0,a.jsx)(c,{id:`m-down`,label:n(`Down payment`,`Entrada`),defaultValue:`R$ 48.000`})]})})]})}},e={render:function(){let n=v(),[m,r]=(0,h.useState)(!1),t=()=>r(!1);return(0,a.jsxs)(`div`,{children:[(0,a.jsx)(o,{variant:`danger`,onClick:()=>r(!0),children:n(`Delete listing`,`Excluir imóvel`)}),(0,a.jsx)(d,{open:m,onClose:t,onConfirm:t,title:n(`Delete this listing?`,`Excluir este imóvel?`),description:n(`It leaves the site right away. This cannot be undone.`,`Ele sai do site na hora. Não dá para desfazer.`),confirmLabel:n(`Delete listing`,`Excluir imóvel`),cancelLabel:n(`Keep it`,`Manter`)})]})}},y=[`Form`,`Confirmation`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>{t("Register offer", "Registrar proposta")}</Button>
        <Modal
          open={open}
          onClose={close}
          closeLabel={t("Close", "Fechar")}
          title={t("Register offer", "Registrar proposta")}
          description={t("The contact moves to the Offer stage.", "O contato passa para a etapa Proposta.")}
          footer={<><Button variant="outline" onClick={close}>{t("Cancel", "Cancelar")}</Button><Button onClick={close}>{t("Save offer", "Salvar proposta")}</Button></>}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="m-value" label={t("Offer amount", "Valor da proposta")} defaultValue="R$ 240.000" />
            <Input id="m-down" label={t("Down payment", "Entrada")} defaultValue="R$ 48.000" />
          </div>
        </Modal>
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}},e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <div>
        <Button variant="danger" onClick={() => setOpen(true)}>{t("Delete listing", "Excluir imóvel")}</Button>
        <ConfirmDialog
          open={open}
          onClose={close}
          onConfirm={close}
          title={t("Delete this listing?", "Excluir este imóvel?")}
          description={t("It leaves the site right away. This cannot be undone.", "Ele sai do site na hora. Não dá para desfazer.")}
          confirmLabel={t("Delete listing", "Excluir imóvel")}
          cancelLabel={t("Keep it", "Manter")}
        />
      </div>
    );
  },
}`,...e.parameters?.docs?.source}}}})))()}b();export{e as Confirmation,_ as Form,y as __namedExportsOrder,g as default};