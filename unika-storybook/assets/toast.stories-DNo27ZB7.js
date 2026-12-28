import{n}from"./rolldown-runtime-ltQkTZr0.js";import{b as a,m as e,v as r,y as o}from"./iframe-BsOKL4Jg.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{i,t as s}from"./button-BIOeBXdm.js";var c,l,u,d;function f(){return(f=n((()=>{c=t(),i(),o(),e(),l={title:`Overlays/Toast`,parameters:{controls:{disable:!0}}},u={render:function(){let n=r(),e=a(),o=[[`success`,n(`Success`,`Sucesso`),n(`Message sent`,`Mensagem enviada`),n(`A broker will answer soon.`,`Um corretor responde em breve.`)],[`error`,n(`Error`,`Erro`),n(`Could not send`,`Não foi possível enviar`),n(`Check your connection and try again.`,`Verifique sua conexão e tente de novo.`)],[`warning`,n(`Warning`,`Atenção`),n(`Listing saved as draft`,`Imóvel em rascunho`),n(`Publish it to show it on the site.`,`Publique para aparecer no site.`)],[`info`,n(`Information`,`Informação`),n(`Filters cleared`,`Filtros limpos`),``]];return(0,c.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:o.map(([n,a,r,o])=>(0,c.jsx)(s,{variant:`outline`,size:`sm`,onClick:()=>e({tone:n,title:r,description:o||void 0}),children:a},n))})}},d=[`Tones`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const toast = useToast();
    const items: [ToastTone, string, string, string][] = [
      ["success", t("Success", "Sucesso"), t("Message sent", "Mensagem enviada"), t("A broker will answer soon.", "Um corretor responde em breve.")],
      ["error", t("Error", "Erro"), t("Could not send", "Não foi possível enviar"), t("Check your connection and try again.", "Verifique sua conexão e tente de novo.")],
      ["warning", t("Warning", "Atenção"), t("Listing saved as draft", "Imóvel em rascunho"), t("Publish it to show it on the site.", "Publique para aparecer no site.")],
      ["info", t("Information", "Informação"), t("Filters cleared", "Filtros limpos"), ""],
    ];
    return (
      <div className="flex flex-wrap gap-3">
        {items.map(([tone, label, title, description]) => <Button key={tone} variant="outline" size="sm" onClick={() => toast({ tone, title, description: description || undefined })}>{label}</Button>)}
      </div>
    );
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Tones,d as __namedExportsOrder,l as default};