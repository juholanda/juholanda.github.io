import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-Cz_BHxH0.js";import{r}from"./react-B8oNrKkd.js";import{t as u}from"./jsx-runtime-DafhyjC7.js";import{n as a,t as o}from"./popover-BEJ9sCpI.js";import{n as s,t as c}from"./dropdown-ES9XbZu_.js";import{n as l,t as ee}from"./action-menu-0WEFCkqB.js";import{i,t as d}from"./button-BIOeBXdm.js";import{n as f,t as p}from"./tooltip-BpUR7mUu.js";import{r as m,t as h}from"./accordion-CXjMwHUW.js";import{n as g,t as _}from"./checkbox-Bf6HWmb6.js";import{n as v,t as y}from"./combobox-CoYQL18Z.js";import{n as b,t as x}from"./command-palette-CW4Jk31h.js";import{r as S,t as C}from"./input-LplKB1Nf.js";import{n as w,r as T,t as E}from"./modal-D0H9I9ka.js";import{n as D,t as te}from"./radio-group-B3gkTdhd.js";import{n as O,t as ne}from"./switch-Bjrdnrzi.js";import{n as k,t as A}from"./tabs-UPxOwtJB.js";var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),j=u(),M=r(),m(),l(),i(),g(),v(),b(),s(),S(),T(),a(),D(),O(),k(),f(),t(),{expect:N,screen:P,userEvent:F,waitFor:I,within:L}=__STORYBOOK_MODULE_TEST__,R={title:`Checks/Keyboard`,tags:[`!autodocs`],parameters:{docs:{description:{component:`Conferências de teclado e foco. Rodam sozinhas ao abrir cada exemplo, e o passo a passo aparece no painel Interactions.
Os textos ficam só em inglês, porque são usados para achar os elementos.`}},controls:{disable:!0}}},z=[{value:`a`,label:`Aldeota`},{value:`c`,label:`Cocó`},{value:`m`,label:`Meireles`}],B={render:function(){let[e,t]=(0,M.useState)(!1);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(d,{onClick:()=>t(!0),children:`Edit name`}),(0,j.jsx)(w,{open:e,onClose:()=>t(!1),closeLabel:`Close`,title:`Edit name`,footer:(0,j.jsx)(d,{onClick:()=>t(!1),children:`Save`}),children:(0,j.jsx)(C,{id:`k-name`,label:`Name`})})]})},play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`,{name:`Edit name`});await t(`Enter opens and the focus goes inside`,async()=>{n.focus(),await F.keyboard(`{Enter}`);let e=await P.findByRole(`dialog`,{name:`Edit name`});await I(()=>N(e).toContainElement(document.activeElement))}),await t(`The dialog is announced as modal`,async()=>{await N(document.querySelector(`dialog:modal`)).not.toBeNull()}),await t(`Save closes and the focus returns to the button`,async()=>{L(P.getByRole(`dialog`)).getByRole(`button`,{name:`Save`}).focus(),await F.keyboard(`{Enter}`),await I(()=>N(P.queryByRole(`dialog`)).toBeNull()),await N(n).toHaveFocus()})}},V={name:`Drawer`,render:function(){let[e,t]=(0,M.useState)(!1);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(d,{onClick:()=>t(!0),children:`Open filters`}),(0,j.jsx)(E,{open:e,onClose:()=>t(!1),closeLabel:`Close`,title:`Filters`,children:(0,j.jsx)(_,{label:`Balcony`})})]})},play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`,{name:`Open filters`});await t(`Opens with the focus inside`,async()=>{n.focus(),await F.keyboard(`{Enter}`);let e=await P.findByRole(`dialog`,{name:`Filters`});await I(()=>N(e).toContainElement(document.activeElement))}),await t(`Close returns the focus to the button`,async()=>{P.getByRole(`button`,{name:`Close`}).focus(),await F.keyboard(`{Enter}`),await I(()=>N(n).toHaveFocus())})}},H={render:function(){let[e,t]=(0,M.useState)(`nothing`);return(0,j.jsxs)(`div`,{className:`flex min-h-48 flex-col items-start gap-3`,children:[(0,j.jsx)(ee,{label:`Actions`,items:[`Edit`,`Duplicate`,`Hide`].map(e=>({label:e,onSelect:()=>t(e)}))}),(0,j.jsxs)(`p`,{children:[`Chosen: `,e]})]})},play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`,{name:`Actions`});await t(`Arrow down opens on the first action`,async()=>{n.focus(),await F.keyboard(`{ArrowDown}`),await I(()=>N(P.getByRole(`menu`)).toBeVisible())}),await t(`Esc closes and returns the focus`,async()=>{await F.keyboard(`{Escape}`),await I(()=>N(P.queryByRole(`menu`)).toBeNull()),await N(n).toHaveFocus()}),await t(`Typing a letter finds the action, and Enter runs it`,async()=>{await F.keyboard(`{Enter}`),await P.findByRole(`menu`),await F.keyboard(`h{Enter}`),await I(()=>N(e.getByText(`Chosen: Hide`)).toBeVisible())})}},U={name:`Popover`,render:()=>(0,j.jsx)(`div`,{className:`min-h-48`,children:(0,j.jsx)(o,{label:`Price`,children:(0,j.jsx)(C,{id:`k-price`,label:`Up to`})})}),play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`,{name:`Price`});await t(`Enter opens and the button says so`,async()=>{n.focus(),await F.keyboard(`{Enter}`),await I(()=>N(P.getByLabelText(`Up to`)).toBeVisible()),await N(n).toHaveAttribute(`aria-expanded`,`true`)}),await t(`Esc closes and returns the focus`,async()=>{await F.keyboard(`{Escape}`),await I(()=>N(P.queryByLabelText(`Up to`)).toBeNull()),await N(n).toHaveFocus()})}},W={name:`Tooltip`,render:()=>(0,j.jsx)(`div`,{className:`p-16`,children:(0,j.jsx)(p,{content:`Copies the listing link`,children:(0,j.jsx)(d,{variant:`outline`,children:`Copy`})})}),play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`,{name:`Copy`});await t(`Shows on focus and describes the button`,async()=>{await F.tab(),await N(n).toHaveFocus(),await I(()=>N(P.getByRole(`tooltip`)).toBeVisible()),await N(n).toHaveAccessibleDescription(`Copies the listing link`)}),await t(`Esc hides it without moving the focus`,async()=>{await F.keyboard(`{Escape}`),await I(()=>N(P.queryByRole(`tooltip`)).toBeNull()),await N(n).toHaveFocus()})}},G={name:`Tabs`,render:function(){let[e,t]=(0,M.useState)(`data`);return(0,j.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,j.jsx)(A,{label:`Contact`,value:e,onChange:t,tabs:[{value:`data`,label:`Data`},{value:`visits`,label:`Visits`},{value:`history`,label:`History`}]}),(0,j.jsxs)(`div`,{id:`painel-da-aba`,role:`tabpanel`,"aria-labelledby":`aba-${e}`,tabIndex:0,children:[`Now: `,e]})]})},play:async({canvas:e,step:t})=>{await t(`Only the current tab is reached with Tab`,async()=>{await F.tab(),await N(e.getByRole(`tab`,{name:`Data`})).toHaveFocus()}),await t(`Arrows change the tab and its content`,async()=>{await F.keyboard(`{ArrowRight}`),await N(e.getByRole(`tab`,{name:`Visits`})).toHaveAttribute(`aria-selected`,`true`),await N(e.getByText(`Now: visits`)).toBeVisible()}),await t(`The next Tab goes to the content`,async()=>{await F.tab(),await N(e.getByRole(`tabpanel`)).toHaveFocus()})}},K={name:`Radio`,render:function(){let[e,t]=(0,M.useState)(`sale`);return(0,j.jsx)(te,{label:`Purpose`,value:e,onChange:t,options:[{value:`sale`,label:`Sale`},{value:`rent`,label:`Rent`}]})},play:async({canvas:e,step:t})=>{await t(`The group has a name and starts on the chosen option`,async()=>{await N(e.getByRole(`group`,{name:`Purpose`})).toBeVisible(),await F.tab(),await N(e.getByRole(`radio`,{name:`Sale`})).toHaveFocus()}),await t(`Arrow down chooses the next one`,async()=>{await F.keyboard(`{ArrowDown}`),await N(e.getByRole(`radio`,{name:`Rent`})).toBeChecked()})}},q={name:`Checkbox and switch`,render:()=>(0,j.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,j.jsx)(_,{label:`Balcony`}),(0,j.jsx)(ne,{label:`New contact alerts`})]}),play:async({canvas:e,step:t})=>{await t(`Space checks the box`,async()=>{await F.tab(),await F.keyboard(` `),await N(e.getByRole(`checkbox`,{name:`Balcony`})).toBeChecked()}),await t(`Space turns the switch on`,async()=>{await F.tab(),await F.keyboard(` `),await N(e.getByRole(`switch`,{name:`New contact alerts`})).toBeChecked()})}},J={name:`Select`,render:function(){let[e,t]=(0,M.useState)(``);return(0,j.jsx)(`div`,{className:`min-h-64 max-w-xs`,children:(0,j.jsx)(c,{id:`k-area`,label:`Neighborhood`,placeholder:`Any`,value:e,onValueChange:t,options:z})})},play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`);await t(`Opens with the arrow and chooses with Enter`,async()=>{n.focus(),await F.keyboard(`{ArrowDown}`),await P.findByRole(`listbox`),await F.keyboard(`m{Enter}`),await I(()=>N(n).toHaveTextContent(`Meireles`)),await N(n).toHaveFocus()})}},Y={name:`Combobox`,render:function(){let[e,t]=(0,M.useState)(``);return(0,j.jsx)(`div`,{className:`min-h-64 max-w-xs`,children:(0,j.jsx)(y,{id:`k-combo`,label:`Neighborhood`,value:e,onValueChange:t,options:z,emptyText:`Nothing found.`,openLabel:`Show options`})})},play:async({canvas:e,step:t})=>{let n=e.getByRole(`combobox`,{name:`Neighborhood`});await t(`Finds Cocó without typing the accent`,async()=>{await F.click(n),await F.keyboard(`coco`),await I(()=>N(P.getByRole(`option`,{name:`Cocó`})).toBeVisible()),await N(P.getAllByRole(`option`)).toHaveLength(1),await F.keyboard(`{Enter}`),await I(()=>N(n).toHaveValue(`Cocó`))}),await t(`Says when nothing is found`,async()=>{await F.clear(n),await F.keyboard(`xyz`),await I(()=>N(P.getByText(`Nothing found.`)).toBeVisible()),await F.keyboard(`{Escape}`)})}},X={name:`Accordion`,render:()=>(0,j.jsx)(h,{name:`k`,items:[{title:`First question`,content:`First answer.`},{title:`Second question`,content:`Second answer.`}]}),play:async({canvas:e,step:t})=>{let[n,r]=e.getAllByRole(`group`);await t(`The title receives the focus`,async()=>{await F.tab(),await N(n.querySelector(`summary`)).toHaveFocus()}),await t(`Opening one closes the other`,async()=>{await F.click(n.querySelector(`summary`)),await N(n.open).toBe(!0),await F.click(r.querySelector(`summary`)),await I(()=>N(n.open).toBe(!1)),await N(r.open).toBe(!0)})}},Z={name:`Command palette`,render:function(){let[e,t]=(0,M.useState)(!1),[n,r]=(0,M.useState)(`nothing`);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(d,{onClick:()=>t(!0),children:`Quick search`}),(0,j.jsxs)(`p`,{children:[`Chosen: `,n]}),(0,j.jsx)(x,{open:e,onClose:()=>t(!1),label:`Quick search`,placeholder:`Go to`,emptyText:`Nothing found.`,groups:[{title:`Pages`,items:[`Contacts`,`Calendar`,`Homes`].map(e=>({id:e,label:e,onSelect:()=>r(e)}))}]})]})},play:async({canvas:e,step:t})=>{let n=e.getByRole(`button`,{name:`Quick search`});await t(`Opens ready to type`,async()=>{n.focus(),await F.keyboard(`{Enter}`),await I(()=>N(P.getByRole(`combobox`)).toHaveFocus())}),await t(`Esc closes and returns the focus`,async()=>{await F.keyboard(`{Escape}`),await I(()=>N(n).toHaveFocus()),await F.keyboard(`{Enter}`),await I(()=>N(P.getByRole(`combobox`)).toHaveFocus())}),await t(`Filters, chooses with Enter and returns the focus`,async()=>{await F.keyboard(`cal{Enter}`),await I(()=>N(e.getByText(`Chosen: Calendar`)).toBeVisible()),await I(()=>N(n).toHaveFocus())})}},Q=[`Dialog`,`DrawerFocus`,`Menu`,`PopoverFocus`,`TooltipFocus`,`TabsArrows`,`RadioArrows`,`CheckboxAndSwitch`,`SelectArrows`,`ComboboxSearch`,`AccordionToggle`,`CommandPaletteSearch`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Edit name</Button>
        <Modal open={open} onClose={() => setOpen(false)} closeLabel="Close" title="Edit name" footer={<Button onClick={() => setOpen(false)}>Save</Button>}>
          <Input id="k-name" label="Name" />
        </Modal>
      </>
    );
  },
  play: async ({ canvas, step }) => {
    const opener = canvas.getByRole("button", { name: "Edit name" });
    await step("Enter opens and the focus goes inside", async () => {
      opener.focus();
      await userEvent.keyboard("{Enter}");
      const dialog = await screen.findByRole("dialog", { name: "Edit name" });
      await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    });
    await step("The dialog is announced as modal", async () => {
      await expect(document.querySelector("dialog:modal")).not.toBeNull();
    });
    await step("Save closes and the focus returns to the button", async () => {
      within(screen.getByRole("dialog")).getByRole("button", { name: "Save" }).focus();
      await userEvent.keyboard("{Enter}");
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      await expect(opener).toHaveFocus();
    });
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "Drawer",
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open filters</Button>
        <Drawer open={open} onClose={() => setOpen(false)} closeLabel="Close" title="Filters">
          <Checkbox label="Balcony" />
        </Drawer>
      </>
    );
  },
  play: async ({ canvas, step }) => {
    const opener = canvas.getByRole("button", { name: "Open filters" });
    await step("Opens with the focus inside", async () => {
      opener.focus();
      await userEvent.keyboard("{Enter}");
      const drawer = await screen.findByRole("dialog", { name: "Filters" });
      await waitFor(() => expect(drawer).toContainElement(document.activeElement as HTMLElement));
    });
    await step("Close returns the focus to the button", async () => {
      screen.getByRole("button", { name: "Close" }).focus();
      await userEvent.keyboard("{Enter}");
      await waitFor(() => expect(opener).toHaveFocus());
    });
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [last, setLast] = useState("nothing");
    return (
      <div className="flex min-h-48 flex-col items-start gap-3">
        <ActionMenu label="Actions" items={["Edit", "Duplicate", "Hide"].map((label) => ({ label, onSelect: () => setLast(label) }))} />
        <p>Chosen: {last}</p>
      </div>
    );
  },
  play: async ({ canvas, step }) => {
    const button = canvas.getByRole("button", { name: "Actions" });
    await step("Arrow down opens on the first action", async () => {
      button.focus();
      await userEvent.keyboard("{ArrowDown}");
      await waitFor(() => expect(screen.getByRole("menu")).toBeVisible());
    });
    await step("Esc closes and returns the focus", async () => {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
      await expect(button).toHaveFocus();
    });
    await step("Typing a letter finds the action, and Enter runs it", async () => {
      await userEvent.keyboard("{Enter}");
      await screen.findByRole("menu");
      await userEvent.keyboard("h{Enter}");
      await waitFor(() => expect(canvas.getByText("Chosen: Hide")).toBeVisible());
    });
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "Popover",
  render: () => (
    <div className="min-h-48">
      <Popover label="Price"><Input id="k-price" label="Up to" /></Popover>
    </div>
  ),
  play: async ({ canvas, step }) => {
    const button = canvas.getByRole("button", { name: "Price" });
    await step("Enter opens and the button says so", async () => {
      button.focus();
      await userEvent.keyboard("{Enter}");
      await waitFor(() => expect(screen.getByLabelText("Up to")).toBeVisible());
      await expect(button).toHaveAttribute("aria-expanded", "true");
    });
    await step("Esc closes and returns the focus", async () => {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByLabelText("Up to")).toBeNull());
      await expect(button).toHaveFocus();
    });
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "Tooltip",
  render: () => (
    <div className="p-16">
      <Tooltip content="Copies the listing link"><Button variant="outline">Copy</Button></Tooltip>
    </div>
  ),
  play: async ({ canvas, step }) => {
    const button = canvas.getByRole("button", { name: "Copy" });
    await step("Shows on focus and describes the button", async () => {
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await waitFor(() => expect(screen.getByRole("tooltip")).toBeVisible());
      await expect(button).toHaveAccessibleDescription("Copies the listing link");
    });
    await step("Esc hides it without moving the focus", async () => {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
      await expect(button).toHaveFocus();
    });
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "Tabs",
  render: function Render() {
    const [tab, setTab] = useState("data");
    return (
      <div className="flex flex-col gap-4">
        <Tabs label="Contact" value={tab} onChange={setTab} tabs={[{ value: "data", label: "Data" }, { value: "visits", label: "Visits" }, { value: "history", label: "History" }]} />
        <div id="painel-da-aba" role="tabpanel" aria-labelledby={\`aba-\${tab}\`} tabIndex={0}>Now: {tab}</div>
      </div>
    );
  },
  play: async ({ canvas, step }) => {
    await step("Only the current tab is reached with Tab", async () => {
      await userEvent.tab();
      await expect(canvas.getByRole("tab", { name: "Data" })).toHaveFocus();
    });
    await step("Arrows change the tab and its content", async () => {
      await userEvent.keyboard("{ArrowRight}");
      await expect(canvas.getByRole("tab", { name: "Visits" })).toHaveAttribute("aria-selected", "true");
      await expect(canvas.getByText("Now: visits")).toBeVisible();
    });
    await step("The next Tab goes to the content", async () => {
      await userEvent.tab();
      await expect(canvas.getByRole("tabpanel")).toHaveFocus();
    });
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: "Radio",
  render: function Render() {
    const [value, setValue] = useState<string | null>("sale");
    return <RadioGroup label="Purpose" value={value} onChange={setValue} options={[{ value: "sale", label: "Sale" }, { value: "rent", label: "Rent" }]} />;
  },
  play: async ({ canvas, step }) => {
    await step("The group has a name and starts on the chosen option", async () => {
      await expect(canvas.getByRole("group", { name: "Purpose" })).toBeVisible();
      await userEvent.tab();
      await expect(canvas.getByRole("radio", { name: "Sale" })).toHaveFocus();
    });
    await step("Arrow down chooses the next one", async () => {
      await userEvent.keyboard("{ArrowDown}");
      await expect(canvas.getByRole("radio", { name: "Rent" })).toBeChecked();
    });
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "Checkbox and switch",
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox label="Balcony" />
      <Switch label="New contact alerts" />
    </div>
  ),
  play: async ({ canvas, step }) => {
    await step("Space checks the box", async () => {
      await userEvent.tab();
      await userEvent.keyboard(" ");
      await expect(canvas.getByRole("checkbox", { name: "Balcony" })).toBeChecked();
    });
    await step("Space turns the switch on", async () => {
      await userEvent.tab();
      await userEvent.keyboard(" ");
      await expect(canvas.getByRole("switch", { name: "New contact alerts" })).toBeChecked();
    });
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "Select",
  render: function Render() {
    const [value, setValue] = useState("");
    return <div className="min-h-64 max-w-xs"><Dropdown id="k-area" label="Neighborhood" placeholder="Any" value={value} onValueChange={setValue} options={areas} /></div>;
  },
  play: async ({ canvas, step }) => {
    const button = canvas.getByRole("button");
    await step("Opens with the arrow and chooses with Enter", async () => {
      button.focus();
      await userEvent.keyboard("{ArrowDown}");
      await screen.findByRole("listbox");
      await userEvent.keyboard("m{Enter}");
      await waitFor(() => expect(button).toHaveTextContent("Meireles"));
      await expect(button).toHaveFocus();
    });
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "Combobox",
  render: function Render() {
    const [value, setValue] = useState("");
    return <div className="min-h-64 max-w-xs"><Combobox id="k-combo" label="Neighborhood" value={value} onValueChange={setValue} options={areas} emptyText="Nothing found." openLabel="Show options" /></div>;
  },
  play: async ({ canvas, step }) => {
    const field = canvas.getByRole("combobox", { name: "Neighborhood" });
    await step("Finds Cocó without typing the accent", async () => {
      await userEvent.click(field);
      await userEvent.keyboard("coco");
      await waitFor(() => expect(screen.getByRole("option", { name: "Cocó" })).toBeVisible());
      await expect(screen.getAllByRole("option")).toHaveLength(1);
      await userEvent.keyboard("{Enter}");
      await waitFor(() => expect(field).toHaveValue("Cocó"));
    });
    await step("Says when nothing is found", async () => {
      await userEvent.clear(field);
      await userEvent.keyboard("xyz");
      await waitFor(() => expect(screen.getByText("Nothing found.")).toBeVisible());
      await userEvent.keyboard("{Escape}");
    });
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: "Accordion",
  render: () => <Accordion name="k" items={[{ title: "First question", content: "First answer." }, { title: "Second question", content: "Second answer." }]} />,
  play: async ({ canvas, step }) => {
    // O clique do teclado em <summary> é do navegador, e o teste simulado não o repete. Aqui se confere foco, abertura e exclusividade.
    const [first, second] = canvas.getAllByRole("group") as HTMLDetailsElement[];
    await step("The title receives the focus", async () => {
      await userEvent.tab();
      await expect(first.querySelector("summary")).toHaveFocus();
    });
    await step("Opening one closes the other", async () => {
      await userEvent.click(first.querySelector("summary")!);
      await expect(first.open).toBe(true);
      await userEvent.click(second.querySelector("summary")!);
      await waitFor(() => expect(first.open).toBe(false));
      await expect(second.open).toBe(true);
    });
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: "Command palette",
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [last, setLast] = useState("nothing");
    return (
      <>
        <Button onClick={() => setOpen(true)}>Quick search</Button>
        <p>Chosen: {last}</p>
        <CommandPalette open={open} onClose={() => setOpen(false)} label="Quick search" placeholder="Go to" emptyText="Nothing found." groups={[{ title: "Pages", items: ["Contacts", "Calendar", "Homes"].map((label) => ({ id: label, label, onSelect: () => setLast(label) })) }]} />
      </>
    );
  },
  play: async ({ canvas, step }) => {
    const opener = canvas.getByRole("button", { name: "Quick search" });
    await step("Opens ready to type", async () => {
      opener.focus();
      await userEvent.keyboard("{Enter}");
      await waitFor(() => expect(screen.getByRole("combobox")).toHaveFocus());
    });
    await step("Esc closes and returns the focus", async () => {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(opener).toHaveFocus());
      await userEvent.keyboard("{Enter}");
      await waitFor(() => expect(screen.getByRole("combobox")).toHaveFocus());
    });
    await step("Filters, chooses with Enter and returns the focus", async () => {
      await userEvent.keyboard("cal{Enter}");
      await waitFor(() => expect(canvas.getByText("Chosen: Calendar")).toBeVisible());
      await waitFor(() => expect(opener).toHaveFocus());
    });
  },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{X as AccordionToggle,q as CheckboxAndSwitch,Y as ComboboxSearch,Z as CommandPaletteSearch,B as Dialog,V as DrawerFocus,H as Menu,U as PopoverFocus,K as RadioArrows,J as SelectArrows,G as TabsArrows,W as TooltipFocus,Q as __namedExportsOrder,R as default};