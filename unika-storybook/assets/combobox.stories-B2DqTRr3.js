import{n}from"./rolldown-runtime-ltQkTZr0.js";import{m as i,v as e}from"./iframe-BsOKL4Jg.js";import{r}from"./react-B8oNrKkd.js";import{t}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./combobox-CoYQL18Z.js";var s,c,l,u,d,f;function p(){return(p=n((()=>{s=t(),c=r(),a(),i(),l={title:`Forms/Combobox`,component:o,parameters:{controls:{disable:!0}}},u=[`Aldeota`,`Benfica`,`Cambeba`,`Cocó`,`Edson Queiroz`,`Fátima`,`Meireles`,`Messejana`,`Mucuripe`,`Papicu`,`Parquelândia`,`Praia de Iracema`,`Varjota`],d={render:function(){let n=e(),[i,r]=(0,c.useState)(``);return(0,s.jsx)(`div`,{className:`min-h-96 max-w-sm`,children:(0,s.jsx)(o,{id:`cb`,label:n(`Neighborhood`,`Bairro`),placeholder:n(`Type to search`,`Digite para buscar`),emptyText:n(`Nothing found.`,`Nada encontrado.`),openLabel:n(`Open list`,`Abrir lista`),options:u.map(n=>({value:n,label:n})),value:i,onValueChange:r})})}},f=[`Example`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const t = useT();
    const [value, setValue] = useState("");
    return (
      <div className="min-h-96 max-w-sm">
        <Combobox
          id="cb"
          label={t("Neighborhood", "Bairro")}
          placeholder={t("Type to search", "Digite para buscar")}
          emptyText={t("Nothing found.", "Nada encontrado.")}
          openLabel={t("Open list", "Abrir lista")}
          options={places.map((p) => ({ value: p, label: p }))}
          value={value}
          onValueChange={setValue}
        />
      </div>
    );
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Example,f as __namedExportsOrder,l as default};