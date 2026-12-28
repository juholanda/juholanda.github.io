import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{f,l,m}from"./iframe-uKTAvLB_.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n,t as s}from"./text-link-mX8nuyR4.js";import{n as c,t as o}from"./checkbox-Bf6HWmb6.js";var u,d,a,p,i,h,g,_;function v(){return(v=e((()=>{u=t(),d=r(),c(),n(),f(),a={title:`Forms/Checkbox`,component:o,parameters:{controls:{disable:!0}}},p={parameters:{controls:{disable:!1}},args:{label:`Balcony`,hint:``,error:``,boxed:!1,disabled:!1}},i={render:function(){let e=m();return(0,u.jsxs)(`div`,{children:[(0,u.jsx)(l,{label:e(`Default`,`Normal`),children:(0,u.jsx)(o,{label:e(`Balcony`,`Varanda`)})}),(0,u.jsx)(l,{label:e(`Checked`,`Marcada`),children:(0,u.jsx)(o,{defaultChecked:!0,label:e(`Balcony`,`Varanda`)})}),(0,u.jsx)(l,{label:e(`Partly checked`,`Marcada em parte`),children:(0,u.jsx)(o,{indeterminate:!0,label:e(`All neighborhoods`,`Todos os bairros`)})}),(0,u.jsxs)(l,{label:e(`Disabled`,`Desabilitada`),children:[(0,u.jsx)(o,{disabled:!0,label:e(`Pool`,`Piscina`)}),(0,u.jsx)(o,{disabled:!0,defaultChecked:!0,label:e(`Elevator`,`Elevador`)})]}),(0,u.jsx)(l,{label:e(`Error`,`Erro`),children:(0,u.jsx)(o,{error:e(`You need to accept the policy to continue.`,`É preciso aceitar a política para continuar.`),label:(0,u.jsxs)(u.Fragment,{children:[e(`I agree with the`,`Concordo com a`),` `,(0,u.jsx)(s,{href:`#privacy`,children:e(`privacy policy`,`política de privacidade`)})]})})})]})}},h={render:function(){let e=m(),f=[`elevator`,`pool`,`gym`],[l,r]=(0,d.useState)([`pool`]),t={elevator:e(`Elevator`,`Elevador`),pool:e(`Pool`,`Piscina`),gym:e(`Gym`,`Academia`)};return(0,u.jsxs)(`fieldset`,{className:`flex flex-col gap-3`,children:[(0,u.jsx)(`legend`,{className:`mb-3 text-xs font-semibold text-ink-soft`,children:e(`What the building has`,`O que o prédio tem`)}),(0,u.jsx)(o,{className:`font-medium`,label:e(`Select all`,`Marcar tudo`),checked:l.length===f.length,indeterminate:l.length>0&&l.length<f.length,onChange:e=>r(e.target.checked?f:[])}),(0,u.jsx)(`div`,{className:`flex flex-col gap-3 pl-8`,children:f.map(e=>(0,u.jsx)(o,{label:t[e],checked:l.includes(e),onChange:()=>r(f=>f.includes(e)?f.filter(f=>f!==e):[...f,e])},e))})]})}},g={render:function(){let e=m();return(0,u.jsxs)(`div`,{className:`grid max-w-2xl gap-3 sm:grid-cols-2`,children:[(0,u.jsx)(o,{boxed:!0,defaultChecked:!0,label:e(`New launch`,`É lançamento`),hint:e(`Appears on the New launches page`,`Aparece na página Lançamentos`)}),(0,u.jsx)(o,{boxed:!0,label:e(`Show first on the home page`,`Mostrar primeiro na página inicial`),hint:e(`Comes before the others in the same area`,`Fica na frente dos outros da mesma área`)}),(0,u.jsx)(o,{boxed:!0,disabled:!0,label:e(`Show on the site`,`Aparecer no site`),hint:e(`Add a photo first`,`Coloque uma foto antes`)})]})}},_=[`Playground`,`States`,`Group`,`Boxed`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: false } },
  args: { label: "Balcony", hint: "", error: "", boxed: false, disabled: false },
}`,...p.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div>
        <Row label={t("Default", "Normal")}><Checkbox label={t("Balcony", "Varanda")} /></Row>
        <Row label={t("Checked", "Marcada")}><Checkbox defaultChecked label={t("Balcony", "Varanda")} /></Row>
        <Row label={t("Partly checked", "Marcada em parte")}><Checkbox indeterminate label={t("All neighborhoods", "Todos os bairros")} /></Row>
        <Row label={t("Disabled", "Desabilitada")}><Checkbox disabled label={t("Pool", "Piscina")} /><Checkbox disabled defaultChecked label={t("Elevator", "Elevador")} /></Row>
        <Row label={t("Error", "Erro")}>
          <Checkbox
            error={t("You need to accept the policy to continue.", "É preciso aceitar a política para continuar.")}
            label={<>{t("I agree with the", "Concordo com a")} <TextLink href="#privacy">{t("privacy policy", "política de privacidade")}</TextLink></>}
          />
        </Row>
      </div>
    );
  },
}`,...i.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const all = ["elevator", "pool", "gym"];
    const [on, setOn] = useState(["pool"]);
    const names: Record<string, string> = { elevator: t("Elevator", "Elevador"), pool: t("Pool", "Piscina"), gym: t("Gym", "Academia") };
    return (
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-xs font-semibold text-ink-soft">{t("What the building has", "O que o prédio tem")}</legend>
        <Checkbox className="font-medium" label={t("Select all", "Marcar tudo")} checked={on.length === all.length} indeterminate={on.length > 0 && on.length < all.length} onChange={(e) => setOn(e.target.checked ? all : [])} />
        <div className="flex flex-col gap-3 pl-8">
          {all.map((k) => <Checkbox key={k} label={names[k]} checked={on.includes(k)} onChange={() => setOn((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]))} />)}
        </div>
      </fieldset>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    return (
      <div className="grid max-w-2xl gap-3 sm:grid-cols-2">
        <Checkbox boxed defaultChecked label={t("New launch", "É lançamento")} hint={t("Appears on the New launches page", "Aparece na página Lançamentos")} />
        <Checkbox boxed label={t("Show first on the home page", "Mostrar primeiro na página inicial")} hint={t("Comes before the others in the same area", "Fica na frente dos outros da mesma área")} />
        <Checkbox boxed disabled label={t("Show on the site", "Aparecer no site")} hint={t("Add a photo first", "Coloque uma foto antes")} />
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Boxed,h as Group,p as Playground,i as States,_ as __namedExportsOrder,a as default};