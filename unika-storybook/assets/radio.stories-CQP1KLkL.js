import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m,v as a}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as o}from"./radio-group-B3gkTdhd.js";var s,c,l,u,d,f,p,i,h;function g(){return(g=e((()=>{s=t(),c=r(),n(),m(),l={title:`Forms/Radio`,component:o,parameters:{controls:{disable:!0}}},u={parameters:{controls:{disable:!1}},argTypes:{layout:{control:`inline-radio`,options:[`list`,`inline`,`cards`]}},args:{label:`Purpose`,layout:`list`,error:``,options:[{value:`sale`,label:`Sale`},{value:`rent`,label:`Rent`}]},render:function(e){let[m,a]=(0,c.useState)(`sale`);return(0,s.jsx)(o,{...e,value:m,onChange:a})}},d={render:function(){let e=a(),[m,r]=(0,c.useState)(`whatsapp`);return(0,s.jsx)(o,{label:e(`How should we contact you?`,`Como prefere que a gente fale com você?`),value:m,onChange:r,options:[{value:`whatsapp`,label:`WhatsApp`},{value:`call`,label:e(`Phone call`,`Ligação`)},{value:`email`,label:`E-mail`},{value:`visit`,label:e(`In person (closed today)`,`Pessoalmente (fechado hoje)`),disabled:!0}]})}},f={render:function(){let e=a(),[m,r]=(0,c.useState)(`sale`);return(0,s.jsx)(o,{layout:`inline`,label:e(`Purpose`,`Finalidade`),value:m,onChange:r,options:[{value:`sale`,label:e(`Sale`,`Venda`)},{value:`rent`,label:e(`Rent`,`Aluguel`)}]})}},p={render:function(){let e=a(),[m,r]=(0,c.useState)(`ready`);return(0,s.jsx)(o,{className:`max-w-2xl`,layout:`cards`,label:e(`Financing`,`Financiamento`),description:e(`It depends on when the building will be ready.`,`Depende de quando o imóvel fica pronto.`),value:m,onChange:r,options:[{value:`ready`,label:e(`After delivery`,`Com o imóvel pronto`),hint:e(`The bank finances the finished home`,`O banco financia o imóvel pronto`),meta:e(`35 years`,`35 anos`)},{value:`building`,label:e(`During construction`,`Ainda na obra`),hint:e(`You sign with the bank before it is built`,`Você assina com o banco antes de ficar pronto`),meta:e(`35 years`,`35 anos`)}]})}},i={name:`Error`,render:function(){let e=a(),[m,r]=(0,c.useState)(null);return(0,s.jsx)(o,{label:e(`Do you already have a home to sell?`,`Você já tem um imóvel para vender?`),value:m,onChange:r,error:m?void 0:e(`Choose one option.`,`Escolha uma opção.`),options:[{value:`yes`,label:e(`Yes`,`Sim`)},{value:`no`,label:e(`No`,`Não`)}]})}},h=[`Playground`,`List`,`Inline`,`Cards`,`WithError`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  argTypes: { layout: { control: "inline-radio", options: ["list", "inline", "cards"] } },
  args: { label: "Purpose", layout: "list", error: "", options: [{ value: "sale", label: "Sale" }, { value: "rent", label: "Rent" }] },
  render: function Render(args) {
    const [value, setValue] = useState("sale");
    return <RadioGroup {...args} value={value} onChange={setValue} />;
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [value, setValue] = useState<string | null>("whatsapp");
    return (
      <RadioGroup
        label={t("How should we contact you?", "Como prefere que a gente fale com você?")}
        value={value}
        onChange={setValue}
        options={[
          { value: "whatsapp", label: "WhatsApp" },
          { value: "call", label: t("Phone call", "Ligação") },
          { value: "email", label: "E-mail" },
          { value: "visit", label: t("In person (closed today)", "Pessoalmente (fechado hoje)"), disabled: true },
        ]}
      />
    );
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [value, setValue] = useState<string | null>("sale");
    return <RadioGroup layout="inline" label={t("Purpose", "Finalidade")} value={value} onChange={setValue} options={[{ value: "sale", label: t("Sale", "Venda") }, { value: "rent", label: t("Rent", "Aluguel") }]} />;
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [value, setValue] = useState<string | null>("ready");
    return (
      <RadioGroup
        className="max-w-2xl"
        layout="cards"
        label={t("Financing", "Financiamento")}
        description={t("It depends on when the building will be ready.", "Depende de quando o imóvel fica pronto.")}
        value={value}
        onChange={setValue}
        options={[
          { value: "ready", label: t("After delivery", "Com o imóvel pronto"), hint: t("The bank finances the finished home", "O banco financia o imóvel pronto"), meta: t("35 years", "35 anos") },
          { value: "building", label: t("During construction", "Ainda na obra"), hint: t("You sign with the bank before it is built", "Você assina com o banco antes de ficar pronto"), meta: t("35 years", "35 anos") },
        ]}
      />
    );
  },
}`,...p.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Error",
  render: function Render() {
    const t = useT();
    const [value, setValue] = useState<string | null>(null);
    return (
      <RadioGroup
        label={t("Do you already have a home to sell?", "Você já tem um imóvel para vender?")}
        value={value}
        onChange={setValue}
        error={value ? undefined : t("Choose one option.", "Escolha uma opção.")}
        options={[{ value: "yes", label: t("Yes", "Sim") }, { value: "no", label: t("No", "Não") }]}
      />
    );
  },
}`,...i.parameters?.docs?.source}}}})))()}g();export{p as Cards,f as Inline,d as List,u as Playground,i as WithError,h as __namedExportsOrder,l as default};