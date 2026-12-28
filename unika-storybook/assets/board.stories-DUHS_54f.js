import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{m,v}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{t as a}from"./cn-BSGHWyr_.js";import{n,t as s}from"./action-menu-0WEFCkqB.js";import{n as c,t as l}from"./status-dot-BY_D0KYd.js";function u({label:e,children:m,className:v}){return(0,p.jsx)(`div`,{tabIndex:0,role:`region`,"aria-label":e,className:a(`md:overflow-x-auto md:pb-4`,v),children:(0,p.jsx)(`div`,{className:`md:grid md:auto-cols-[minmax(180px,1fr)] md:grid-flow-col md:gap-3`,children:m})})}function d({title:e,tone:m,count:v,emptyText:r,over:t,phoneVisible:n=!0,className:s,children:c,...u}){return(0,p.jsxs)(`section`,{"aria-label":e,className:a(`min-w-0 flex-col gap-2 rounded-sm transition-colors md:flex md:min-h-[60vh] md:bg-sand/60 md:p-2`,n?`flex`:`hidden`,t&&`md:bg-sand md:ring-2 md:ring-gold-deep`,s),...u,children:[(0,p.jsxs)(`h2`,{className:`hidden items-center gap-2 px-1.5 py-1 text-sm font-semibold md:flex`,children:[(0,p.jsx)(l,{tone:m}),(0,p.jsx)(`span`,{className:`min-w-0 whitespace-nowrap`,children:e}),(0,p.jsx)(`span`,{className:`tabular ml-auto text-xs text-muted`,children:v})]}),v===0&&(0,p.jsx)(`p`,{className:`rounded-xs bg-white p-4 text-sm text-muted md:bg-transparent md:px-1.5 md:py-1 md:text-xs`,children:r}),c]})}function f({dragging:e,className:m,...v}){return(0,p.jsx)(`article`,{draggable:!0,className:a(`flex min-w-0 cursor-grab flex-col gap-1 rounded-xs border border-sand bg-white p-3 transition-[box-shadow,opacity] hover:shadow-md active:cursor-grabbing`,e&&`opacity-50`,m),...v})}var p;function i(){return(i=e((()=>{p=t(),c()})))()}var h,g,_,o,y;function b(){return(b=e((()=>{h=t(),g=r(),n(),i(),m(),_={title:`Data/Board`,component:u,subcomponents:{BoardColumn:d,BoardCard:f},parameters:{controls:{disable:!0}}},o={render:function(){let e=v(),m=[[`new`,e(`New`,`Novo`),`bg-stage-novo`],[`visit`,e(`Visit booked`,`Visita marcada`),`bg-stage-visita`],[`offer`,e(`Offer`,`Proposta`),`bg-stage-proposta`]],[r,t]=(0,g.useState)([{name:`Ana Lima`,at:`new`},{name:`Bruno Sá`,at:`new`},{name:`Célia Prado`,at:`visit`}]),[a,n]=(0,g.useState)(``),[c,l]=(0,g.useState)(``),p=(e,m)=>t(v=>v.map(v=>v.name===e?{...v,at:m}:v));return(0,h.jsx)(u,{label:e(`Contacts by stage`,`Contatos por etapa`),children:m.map(([v,t,u])=>{let i=r.filter(e=>e.at===v);return(0,h.jsx)(d,{title:t,tone:u,count:i.length,emptyText:e(`Nobody in this stage.`,`Ninguém nesta etapa.`),over:c===v,className:`md:min-h-64!`,onDragOver:e=>{e.preventDefault(),l(v)},onDragLeave:()=>l(``),onDrop:e=>{e.preventDefault(),p(a,v),l(``)},children:i.map(r=>(0,h.jsxs)(f,{dragging:a===r.name,onDragStart:()=>n(r.name),onDragEnd:()=>{n(``),l(``)},children:[(0,h.jsx)(`p`,{className:`text-sm font-semibold`,children:r.name}),(0,h.jsx)(`div`,{className:`flex justify-end`,children:(0,h.jsx)(s,{size:`sm`,label:e(`Move`,`Mudar`),ariaLabel:`${e(`Move`,`Mudar`)} ${r.name}`,items:m.filter(([e])=>e!==v).map(([e,m])=>({label:m,onSelect:()=>p(r.name,e)}))})})]},r.name))},v)})})}},y=[`Example`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const stages = [["new", t("New", "Novo"), "bg-stage-novo"], ["visit", t("Visit booked", "Visita marcada"), "bg-stage-visita"], ["offer", t("Offer", "Proposta"), "bg-stage-proposta"]] as const;
    const [people, setPeople] = useState([{ name: "Ana Lima", at: "new" }, { name: "Bruno Sá", at: "new" }, { name: "Célia Prado", at: "visit" }]);
    const [drag, setDrag] = useState("");
    const [over, setOver] = useState("");
    const move = (name: string, at: string) => setPeople((all) => all.map((p) => (p.name === name ? { ...p, at } : p)));
    return (
      <Board label={t("Contacts by stage", "Contatos por etapa")}>
        {stages.map(([id, label, tone]) => {
          const here = people.filter((p) => p.at === id);
          return (
            <BoardColumn
              key={id}
              title={label}
              tone={tone}
              count={here.length}
              emptyText={t("Nobody in this stage.", "Ninguém nesta etapa.")}
              over={over === id}
              className="md:min-h-64!"
              onDragOver={(e) => { e.preventDefault(); setOver(id); }}
              onDragLeave={() => setOver("")}
              onDrop={(e) => { e.preventDefault(); move(drag, id); setOver(""); }}
            >
              {here.map((p) => (
                <BoardCard key={p.name} dragging={drag === p.name} onDragStart={() => setDrag(p.name)} onDragEnd={() => { setDrag(""); setOver(""); }}>
                  <p className="text-sm font-semibold">{p.name}</p>
                  <div className="flex justify-end">
                    <ActionMenu size="sm" label={t("Move", "Mudar")} ariaLabel={\`\${t("Move", "Mudar")} \${p.name}\`} items={stages.filter(([s]) => s !== id).map(([s, name]) => ({ label: name, onSelect: () => move(p.name, s) }))} />
                  </div>
                </BoardCard>
              ))}
            </BoardColumn>
          );
        })}
      </Board>
    );
  },
}`,...o.parameters?.docs?.source}}}})))()}b();export{o as Example,y as __namedExportsOrder,_ as default};