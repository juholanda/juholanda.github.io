import{n}from"./rolldown-runtime-ltQkTZr0.js";import{f,g as e,h as r,m as o}from"./iframe-uKTAvLB_.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{i,t as s}from"./button-BIOeBXdm.js";var c,l,u,d;function a(){return(a=n((()=>{c=t(),i(),r(),f(),l={title:`Overlays/Toast`,parameters:{controls:{disable:!0}}},u={render:function(){let n=o(),f=e(),r=[[`success`,n(`Success`,`Sucesso`),n(`Message sent`,`Mensagem enviada`),n(`A broker will answer soon.`,`Um corretor responde em breve.`)],[`error`,n(`Error`,`Erro`),n(`Could not send`,`Não foi possível enviar`),n(`Check your connection and try again.`,`Verifique sua conexão e tente de novo.`)],[`warning`,n(`Warning`,`Atenção`),n(`Listing saved as draft`,`Imóvel em rascunho`),n(`Publish it to show it on the site.`,`Publique para aparecer no site.`)],[`info`,n(`Information`,`Informação`),n(`Filters cleared`,`Filtros limpos`),``]];return(0,c.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:r.map(([n,e,r,o])=>(0,c.jsx)(s,{variant:`outline`,size:`sm`,onClick:()=>f({tone:n,title:r,description:o||void 0}),children:e},n))})}},d=[`Tones`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}}})))()}a();export{u as Tones,d as __namedExportsOrder,l as default};