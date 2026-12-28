import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m as i,v as e}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./dropdown-ES9XbZu_.js";var s,c,l,u,d,f;function p(){return(p=n((()=>{s=t(),c=r(),a(),i(),l={title:`Forms/Select`,component:o,parameters:{controls:{disable:!0}}},u={parameters:{controls:{disable:!1}},argTypes:{size:{control:`inline-radio`,options:[`md`,`sm`]}},args:{id:`p`,label:`Property type`,placeholder:`All types`,hint:``,error:``,size:`md`,disabled:!1,fieldClassName:`max-w-sm`,options:[{value:`a`,label:`Apartment`},{value:`h`,label:`House`}]},render:function(n){let[i,e]=(0,c.useState)(``);return(0,s.jsx)(o,{...n,value:i,onValueChange:e})}},d={render:function(){let n=e(),[i,r]=(0,c.useState)(``),[t,a]=(0,c.useState)(`visita`);return(0,s.jsxs)(`div`,{className:`grid min-h-80 max-w-3xl items-start gap-6 md:grid-cols-2`,children:[(0,s.jsx)(o,{id:`d-type`,label:n(`Property type`,`Tipo de imóvel`),placeholder:n(`All types`,`Todos os tipos`),value:i,onValueChange:r,options:[{value:`apartamento`,label:n(`Apartment`,`Apartamento`)},{value:`casa`,label:n(`House`,`Casa`)},{value:`cobertura`,label:n(`Penthouse`,`Cobertura`)}]}),(0,s.jsx)(o,{id:`d-stage`,label:n(`Sales stage`,`Etapa da venda`),value:t,onValueChange:a,options:[{value:`novo`,label:n(`New`,`Novo`),dot:`bg-stage-novo`},{value:`visita`,label:n(`Visit booked`,`Visita marcada`),dot:`bg-stage-visita`},{value:`proposta`,label:n(`Offer`,`Proposta`),dot:`bg-stage-proposta`},{value:`fechado`,label:n(`Closed`,`Fechou negócio`),dot:`bg-stage-fechado`}]})]})}},f=[`Playground`,`Examples`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  argTypes: { size: { control: "inline-radio", options: ["md", "sm"] } },
  args: { id: "p", label: "Property type", placeholder: "All types", hint: "", error: "", size: "md", disabled: false, fieldClassName: "max-w-sm", options: [{ value: "a", label: "Apartment" }, { value: "h", label: "House" }] },
  render: function Render(args) {
    const [value, setValue] = useState("");
    return <Dropdown {...args} value={value} onValueChange={setValue} />;
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [type, setType] = useState("");
    const [stage, setStage] = useState("visita");
    return (
      <div className="grid min-h-80 max-w-3xl items-start gap-6 md:grid-cols-2">
        <Dropdown
          id="d-type"
          label={t("Property type", "Tipo de imóvel")}
          placeholder={t("All types", "Todos os tipos")}
          value={type}
          onValueChange={setType}
          options={[{ value: "apartamento", label: t("Apartment", "Apartamento") }, { value: "casa", label: t("House", "Casa") }, { value: "cobertura", label: t("Penthouse", "Cobertura") }]}
        />
        <Dropdown
          id="d-stage"
          label={t("Sales stage", "Etapa da venda")}
          value={stage}
          onValueChange={setStage}
          options={[
            { value: "novo", label: t("New", "Novo"), dot: "bg-stage-novo" },
            { value: "visita", label: t("Visit booked", "Visita marcada"), dot: "bg-stage-visita" },
            { value: "proposta", label: t("Offer", "Proposta"), dot: "bg-stage-proposta" },
            { value: "fechado", label: t("Closed", "Fechou negócio"), dot: "bg-stage-fechado" },
          ]}
        />
      </div>
    );
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Examples,u as Playground,f as __namedExportsOrder,l as default};