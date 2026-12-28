import{n}from"./rolldown-runtime-ltQkTZr0.js";import{f,m as e}from"./iframe-uKTAvLB_.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./tabs-CLhntvzx.js";var s,c,l,u,d;function i(){return(i=n((()=>{s=t(),c=r(),a(),f(),l={title:`Navigation/Tabs`,component:o,parameters:{controls:{disable:!0}}},u={render:function(){let n=e(),[f,r]=(0,c.useState)(`summary`),t={summary:n(`Name, phone and what the person is looking for.`,`Nome, telefone e o que a pessoa procura.`),documents:n(`Three documents saved, two missing.`,`Três documentos guardados, dois faltando.`),history:n(`Everything that happened, from the newest.`,`Tudo o que aconteceu, do mais novo para o mais antigo.`)};return(0,s.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,s.jsx)(o,{label:n(`Contact`,`Contato`),value:f,onChange:r,tabs:[{value:`summary`,label:n(`Summary`,`Resumo`)},{value:`documents`,label:n(`Documents`,`Documentos`),count:`3/5`},{value:`history`,label:n(`History`,`Histórico`)}]}),(0,s.jsx)(`div`,{id:`painel-da-aba`,role:`tabpanel`,"aria-labelledby":`aba-${f}`,tabIndex:0,className:`py-5 text-sm text-ink-soft`,children:t[f]})]})}},d=[`Example`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [tab, setTab] = useState("summary");
    const text: Record<string, string> = {
      summary: t("Name, phone and what the person is looking for.", "Nome, telefone e o que a pessoa procura."),
      documents: t("Three documents saved, two missing.", "Três documentos guardados, dois faltando."),
      history: t("Everything that happened, from the newest.", "Tudo o que aconteceu, do mais novo para o mais antigo."),
    };
    return (
      <div className="max-w-2xl">
        <Tabs label={t("Contact", "Contato")} value={tab} onChange={setTab} tabs={[{ value: "summary", label: t("Summary", "Resumo") }, { value: "documents", label: t("Documents", "Documentos"), count: "3/5" }, { value: "history", label: t("History", "Histórico") }]} />
        <div id="painel-da-aba" role="tabpanel" aria-labelledby={\`aba-\${tab}\`} tabIndex={0} className="py-5 text-sm text-ink-soft">{text[tab]}</div>
      </div>
    );
  },
}`,...u.parameters?.docs?.source}}}})))()}i();export{u as Example,d as __namedExportsOrder,l as default};