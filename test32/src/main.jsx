const { useEffect, useRef, useState } = React;

const underDevelopment = () => window.alert('This feature is under development.');

function Icon({ name, size = 18 }) {
  const paths = {
    box: <><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/></>,
    chevron: <path d="m7 10 5 5 5-5"/>,
    arrow: <path d="M5 12h13m-5-5 5 5-5 5"/>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>,
    check: <path d="m5 12 4.2 4.2L19 6.5"/>,
    download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const regions = [
  { name: 'Bengaluru hub', note: 'Fastest dispatch · 2 days', value: 84, tone: 'lime' },
  { name: 'Pune hub', note: 'Reliable coverage · 3 days', value: 67, tone: 'orange' },
  { name: 'Kochi hub', note: 'Coastal delivery · 4 days', value: 48, tone: 'blue' },
  { name: 'Jaipur hub', note: 'Growing range · 5 days', value: 32, tone: 'violet' }
];

function Menu({ label, items, onAction }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  useEffect(() => {
    const close = e => { if (!menuRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const onKeyDown = e => {
    if (e.key === 'Escape') { setOpen(false); e.currentTarget.querySelector('button')?.focus(); }
    if (e.key === 'ArrowDown' && !open) { e.preventDefault(); setOpen(true); }
  };
  return <div className="nav-menu" ref={menuRef} onKeyDown={onKeyDown}>
    <button ref={triggerRef} className="menu-trigger" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>{label}<Icon name="chevron" size={15}/></button>
    {open && <div className="menu-popover" role="menu" aria-label={`${label} menu`}>
      {items.map(item => <button role="menuitem" key={item} onClick={() => { setOpen(false); onAction(item); requestAnimationFrame(() => triggerRef.current?.focus()); }}>{item}</button>)}
    </div>}
  </div>;
}

function App() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(64);
  const [notice, setNotice] = useState('Bengaluru hub is selected.');
  const listRef = useRef(null);
  const triggerRef = useRef(null);
  const choose = index => { setSelected(index); setOpen(false); setNotice(`${regions[index].name} is selected.`); requestAnimationFrame(() => triggerRef.current?.focus()); };
  const listKeyDown = e => {
    const next = e.key === 'ArrowDown' ? Math.min(selected + 1, regions.length - 1) : e.key === 'ArrowUp' ? Math.max(selected - 1, 0) : null;
    if (next !== null) { e.preventDefault(); setSelected(next); setNotice(`${regions[next].name} is selected.`); }
    if (e.key === 'Home') { e.preventDefault(); setSelected(0); }
    if (e.key === 'End') { e.preventDefault(); setSelected(regions.length - 1); }
    if (e.key === 'Escape') { setOpen(false); requestAnimationFrame(() => triggerRef.current?.focus()); }
  };
  const action = item => setNotice(`${item} menu item selected.`);
  const region = regions[selected];
  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className="site-head">
      <a className="brand" href="#top" aria-label="Northline Market home"><span className="brand-mark"><Icon name="box" size={19}/></span><span>northline</span><b>market</b></a>
      <span className="edition">MERCHANT TOOLS / 32</span>
      <button className="head-action" onClick={underDevelopment}>Help centre <Icon name="arrow" size={16}/></button>
    </header>
    <div className="utility" id="top"><span>OPERATIONS PLAYGROUND</span><span>INVENTORY / SHIPPING / AVAILABILITY</span></div>
    <main id="main">
      <section className="intro" aria-labelledby="page-title">
        <div><p className="eyebrow">COMPONENT FIELD NOTES</p><h1 id="page-title">Fulfilment controls,<br/><em>made tangible.</em></h1></div>
        <p>Use this working inventory surface to compare menu patterns, a custom listbox, and a clear capacity meter in a marketplace context.</p>
      </section>
      <section className="control-stage" aria-label="Fulfilment controls demonstration">
        <aside className="stage-aside"><p className="eyebrow">TODAY’S POSTURE</p><strong>Ready for<br/>a busy afternoon.</strong><div className="side-stat"><span>Orders packed</span><b>126</b><small>+18% from yesterday</small></div><button className="quiet-link" onClick={underDevelopment}>View order board <Icon name="arrow" size={16}/></button></aside>
        <div className="stage-main">
          <div className="menubar" role="menubar" aria-label="Inventory actions">
            <Menu label="Inventory" items={['Add incoming stock', 'Adjust counts', 'Run stocktake']} onAction={action}/>
            <Menu label="Shipping" items={['Print pick list', 'Schedule pickup', 'Delivery settings']} onAction={action}/>
            <Menu label="Insights" items={['View hub health', 'Export weekly report', 'Open demand notes']} onAction={action}/>
            <span className="menu-divider" aria-hidden="true"/>
            <button className="text-menu" role="menuitem" onClick={() => setNotice('Saved views menu item selected.')}>Saved views</button>
          </div>
          <div className="panel-head"><div><p className="eyebrow">HUB AVAILABILITY</p><h2>Choose a dispatch point</h2></div><button className="icon-button" aria-label="More hub actions" onClick={underDevelopment}><Icon name="dots"/></button></div>
          <div className="listbox-field">
            <label id="hub-label">Dispatch hub</label>
            <button ref={triggerRef} className="listbox-trigger" aria-labelledby="hub-label selected-hub" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(v => !v)}><span id="selected-hub"><b>{region.name}</b><small>{region.note}</small></span><Icon name="chevron"/></button>
            {open && <div className="listbox" ref={listRef} role="listbox" aria-labelledby="hub-label" aria-activedescendant={`hub-${selected}`} tabIndex="0" onKeyDown={listKeyDown}>
              {regions.map((item, index) => <button id={`hub-${index}`} key={item.name} role="option" tabIndex="-1" aria-selected={selected === index} className={selected === index ? 'chosen' : ''} onClick={() => choose(index)}><span><b>{item.name}</b><small>{item.note}</small></span>{selected === index && <Icon name="check" size={17}/>}</button>)}
            </div>}
          </div>
          <div className="meter-card">
            <div className="meter-title"><div><p className="eyebrow">PICKING CAPACITY</p><h3>How much can this hub take?</h3></div><span className={`meter-badge ${region.tone}`}>{quantity}% open</span></div>
            <meter min="0" max="100" value={quantity} aria-label={`${quantity}% picking capacity open`}>{quantity}%</meter>
            <div className="meter-scale"><span>At capacity</span><span>Comfortable</span><span>Open for more</span></div>
            <div className="meter-controls"><button onClick={() => setQuantity(v => Math.max(0, v - 8))} aria-label="Reduce open capacity by 8 percent"><span aria-hidden="true">−</span> Reduce</button><button className="primary-button" onClick={() => setQuantity(v => Math.min(100, v + 8))}><Icon name="plus" size={17}/> Add capacity</button></div>
          </div>
          <div className="panel-footer"><span><i/> Updates are saved locally in this demo</span><button onClick={underDevelopment}><Icon name="download" size={16}/> Download brief</button></div>
        </div>
      </section>
      <section className="notes" aria-labelledby="notes-heading"><div><p className="eyebrow">INTERACTION NOTES</p><h2 id="notes-heading">Small controls, clear intent.</h2></div><ul className="note-grid"><li><span>01</span><h3>Listbox</h3><p>Select a hub, then its delivery promise and meter accent update together.</p></li><li><span>02</span><h3>Menubar</h3><p>Action categories stay compact until a specific task needs attention.</p></li><li><span>03</span><h3>Meter</h3><p>Capacity is labeled in words as well as colour, and can be adjusted directly.</p></li></ul></section>
      <p className="live-status" role="status" aria-live="polite">{notice}</p>
    </main>
  </>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
