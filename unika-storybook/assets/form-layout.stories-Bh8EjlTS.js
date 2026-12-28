import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./dropdown-ES9XbZu_.js";import{i,t as c}from"./button-BIOeBXdm.js";import{n as l,t as u}from"./checkbox-Bf6HWmb6.js";import{n as d,r as f,t as p}from"./input-LplKB1Nf.js";import{n as s,t as h}from"./radio-group-B3gkTdhd.js";import{r as g,t as _}from"./card-DAgIgzM5.js";var e,y,b,x,S;function C(){return(C=n((()=>{e=t(),y=r(),i(),g(),l(),a(),f(),s(),m(),b={title:`Patterns/Form layout`,parameters:{controls:{disable:!0}}},x={render:function(){let n=v(),[m,r]=(0,y.useState)(`sale`),[t,a]=(0,y.useState)(``);return(0,e.jsxs)(`form`,{className:`flex max-w-3xl flex-col gap-4`,onSubmit:n=>n.preventDefault(),children:[(0,e.jsx)(_,{title:n(`The home`,`O imóvel`),description:n(`What the client reads first.`,`O que o cliente lê primeiro.`),children:(0,e.jsxs)(`div`,{className:`grid gap-5 sm:grid-cols-2`,children:[(0,e.jsx)(p,{id:`fl-title`,label:n(`Title`,`Título`),required:!0,fieldClassName:`sm:col-span-2`}),(0,e.jsx)(o,{id:`fl-kind`,label:n(`Type`,`Tipo`),placeholder:n(`Choose`,`Escolha`),value:t,onValueChange:a,options:[{value:`a`,label:n(`Apartment`,`Apartamento`)},{value:`h`,label:n(`House`,`Casa`)}]}),(0,e.jsx)(p,{id:`fl-price`,label:n(`Price`,`Preço`),leading:`R$`,inputMode:`numeric`}),(0,e.jsx)(h,{layout:`inline`,label:n(`Purpose`,`Finalidade`),value:m,onChange:r,options:[{value:`sale`,label:n(`Sale`,`Venda`)},{value:`rent`,label:n(`Rent`,`Aluguel`)}]})]})}),(0,e.jsx)(_,{title:n(`Details`,`Detalhes`),children:(0,e.jsxs)(`div`,{className:`flex flex-col gap-5`,children:[(0,e.jsx)(d,{id:`fl-text`,label:n(`Description`,`Descrição`)}),(0,e.jsx)(u,{boxed:!0,label:n(`New launch`,`É lançamento`),hint:n(`Appears on the New launches page`,`Aparece na página Lançamentos`)})]})}),(0,e.jsxs)(`div`,{className:`flex flex-wrap justify-end gap-3`,children:[(0,e.jsx)(c,{variant:`outline`,children:n(`Save as draft`,`Salvar rascunho`)}),(0,e.jsx)(c,{type:`submit`,children:n(`Publish`,`Publicar`)})]})]})}},S=[`Example`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [purpose, setPurpose] = useState<string | null>("sale");
    const [kind, setKind] = useState("");
    return (
      <form className="flex max-w-3xl flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <Card title={t("The home", "O imóvel")} description={t("What the client reads first.", "O que o cliente lê primeiro.")}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="fl-title" label={t("Title", "Título")} required fieldClassName="sm:col-span-2" />
            <Dropdown id="fl-kind" label={t("Type", "Tipo")} placeholder={t("Choose", "Escolha")} value={kind} onValueChange={setKind} options={[{ value: "a", label: t("Apartment", "Apartamento") }, { value: "h", label: t("House", "Casa") }]} />
            <Input id="fl-price" label={t("Price", "Preço")} leading="R$" inputMode="numeric" />
            <RadioGroup layout="inline" label={t("Purpose", "Finalidade")} value={purpose} onChange={setPurpose} options={[{ value: "sale", label: t("Sale", "Venda") }, { value: "rent", label: t("Rent", "Aluguel") }]} />
          </div>
        </Card>
        <Card title={t("Details", "Detalhes")}>
          <div className="flex flex-col gap-5">
            <Textarea id="fl-text" label={t("Description", "Descrição")} />
            <Checkbox boxed label={t("New launch", "É lançamento")} hint={t("Appears on the New launches page", "Aparece na página Lançamentos")} />
          </div>
        </Card>
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="outline">{t("Save as draft", "Salvar rascunho")}</Button>
          <Button type="submit">{t("Publish", "Publicar")}</Button>
        </div>
      </form>
    );
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Example,S as __namedExportsOrder,b as default};