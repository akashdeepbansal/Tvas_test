const { useMemo, useRef, useState } = React;
const unavailable = () => window.alert('This feature is under development.');

const catalog = [
  { id: 'home', label: 'Home & living', children: [
    { id: 'lighting', label: 'Lighting', count: 12 }, { id: 'kitchen', label: 'Kitchen & dining', count: 18 }, { id: 'storage', label: 'Storage', count: 8 }
  ]},
  { id: 'electronics', label: 'Electronics', children: [
    { id: 'audio', label: 'Audio', count: 10 }, { id: 'mobile', label: 'Mobile accessories', count: 16 }
  ]},
  { id: 'daily', label: 'Daily needs', children: [
    { id: 'personal', label: 'Personal care', count: 7 }, { id: 'stationery', label: 'Stationery', count: 11 }
  ]}
];
const listings = [
  { id: 's1', category: 'Home & living', name: 'Sora linen cushion cover', code: 'HOM-8147', price: '₹749', stock: 31, state: 'Live', tone: 'coral' },
  { id: 's2', category: 'Home & living', name: 'Aster table lamp', code: 'HOM-2291', price: '₹2,490', stock: 8, state: 'Low stock', tone: 'amber' },
  { id: 's3', category: 'Home & living', name: 'Bamboo pantry set', code: 'KIT-4918', price: '₹1,190', stock: 19, state: 'Live', tone: 'mint' },
  { id: 's4', category: 'Electronics', name: 'Orbit wireless speaker', code: 'AUD-9004', price: '₹3,299', stock: 22, state: 'Live', tone: 'indigo' },
  { id: 's5', category: 'Electronics', name: 'Pebble charging dock', code: 'MOB-1142', price: '₹1,899', stock: 4, state: 'Review', tone: 'purple' },
  { id: 's6', category: 'Daily needs', name: 'Nila travel bottle set', code: 'PER-3740', price: '₹499', stock: 54, state: 'Live', tone: 'sky' },
  { id: 's7', category: 'Daily needs', name: 'Paperfolk weekly planner', code: 'STA-0872', price: '₹329', stock: 12, state: 'Live', tone: 'lime' }
];

function Icon({ name, size = 18 }) {
  const shapes = {
    grid: <><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/></>,
    search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4.5 4.5"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    right: <path d="m10 7 5 5-5 5"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    folder: <path d="M3 7h7l2 2h9v10H3z"/>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.05 2.05-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.55V20.2h-2.9v-.08A1.7 1.7 0 0 0 10.84 18.6a1.7 1.7 0 0 0-1.88.34l-.06.06-2.05-2.05.06-.06A1.7 1.7 0 0 0 7.25 15a1.7 1.7 0 0 0-1.55-1.03h-.08v-2.9h.08A1.7 1.7 0 0 0 7.25 10a1.7 1.7 0 0 0-.34-1.88l-.06-.06L8.9 6l.06.06A1.7 1.7 0 0 0 10.84 6.4a1.7 1.7 0 0 0 1.03-1.55v-.08h2.9v.08A1.7 1.7 0 0 0 15.8 6.4a1.7 1.7 0 0 0 1.88-.34L17.74 6l2.05 2.05-.06.06A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.55 1.03h.08v2.9h-.08A1.7 1.7 0 0 0 19.4 15Z"/></>,
    adjust: <><path d="M5 7h14M5 17h14"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>;
}

function CategoryTree({ selected, onSelect, label }) {
  const [open, setOpen] = useState({ home: true, electronics: true, daily: true });
  const visible = [{ id: 'all', label: 'All departments', level: 1, count: listings.length }, ...catalog.flatMap(parent => [
    { ...parent, level: 1 }, ...(open[parent.id] ? parent.children.map(child => ({ ...child, level: 2 })) : [])
  ])];
  const onKey = (event, item, index) => {
    if (event.key === 'ArrowRight' && item.children && !open[item.id]) { event.preventDefault(); setOpen(value => ({ ...value, [item.id]: true })); }
    else if (event.key === 'ArrowLeft' && item.children && open[item.id]) { event.preventDefault(); setOpen(value => ({ ...value, [item.id]: false })); }
    else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); const step = event.key === 'ArrowDown' ? 1 : -1; document.getElementById(`category-${visible[Math.max(0, Math.min(visible.length - 1, index + step))].id}`)?.focus(); }
  };
  return <div className="tree" role="tree" aria-label={label}>
    {visible.map((item, index) => {
      const branch = !!item.children;
      const expanded = open[item.id];
      return <div className="tree-line" key={item.id} style={{ '--level': item.level }}>
        {branch ? <button type="button" className="twist" aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`} aria-expanded={expanded} onClick={() => setOpen(value => ({ ...value, [item.id]: !value[item.id] }))}><Icon name={expanded ? 'chevron' : 'right'} size={15}/></button> : <span className="tree-spacer"/>}
        <button type="button" id={`category-${item.id}`} className={`tree-item ${selected === item.id ? 'selected' : ''}`} role="treeitem" aria-level={item.level} aria-selected={selected === item.id} tabIndex={selected === item.id ? 0 : -1} onKeyDown={event => onKey(event, item, index)} onClick={() => onSelect(item.id)}><Icon name="folder" size={15}/><span>{item.label}</span>{item.count && <b>{item.count}</b>}</button>
      </div>;
    })}
  </div>;
}

function App() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState({ 'Home & living': true, Electronics: true, 'Daily needs': true });
  const [selected, setSelected] = useState('s1');
  const [sideWidth, setSideWidth] = useState(270);
  const [tipVisible, setTipVisible] = useState(false);
  const [notice, setNotice] = useState('Choose a department or a listing to inspect it.');
  const workbench = useRef(null);
  const dragging = useRef(false);
  const activeListing = listings.find(item => item.id === selected) || listings[0];
  const filtered = useMemo(() => listings.filter(item => `${item.name} ${item.code} ${item.category}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const categories = ['Home & living', 'Electronics', 'Daily needs'];
  const moveSplitter = event => { if (!dragging.current || !workbench.current) return; const bounds = workbench.current.getBoundingClientRect(); setSideWidth(Math.max(220, Math.min(390, event.clientX - bounds.left))); };
  const endSplitter = () => { dragging.current = false; };
  const splitterKey = event => { let next = sideWidth; if (event.key === 'ArrowLeft') next -= 16; if (event.key === 'ArrowRight') next += 16; if (event.key === 'Home') next = 220; if (event.key === 'End') next = 390; if (next !== sideWidth) { event.preventDefault(); const safe = Math.max(220, Math.min(390, next)); setSideWidth(safe); setNotice(`Navigation panel width is ${safe} pixels.`); } };
  return <>
    <a className="skip" href="#catalogue">Skip to main content</a>
    <header className="topbar"><a className="brand" href="#top" aria-label="Market Atlas home"><span className="brand-mark"><Icon name="grid" size={17}/></span>market<span>atlas</span></a><div className="market-label">SELLER STUDIO <i/></div><nav aria-label="Primary"><button onClick={unavailable}>Overview</button><button className="current" onClick={() => setNotice('Catalogue view is active.')}>Catalogue</button><button onClick={unavailable}>Orders</button><button onClick={unavailable}>Insights</button></nav><button className="account" onClick={unavailable} aria-label="AS — Open account menu">AS</button></header>
    <main id="top"><section className="titlebar"><div><p className="eyebrow">CATALOGUE / DEPARTMENTS</p><h1>Product navigation</h1><p>Scan your marketplace assortment with the detail you need to make the next move.</p></div><button className="add" onClick={unavailable}><Icon name="plus"/> Add listing</button></section>
      <section id="catalogue" ref={workbench} className="workbench" aria-label="Product navigation workspace" onPointerMove={moveSplitter} onPointerUp={endSplitter} onPointerCancel={endSplitter} style={{ '--nav-width': `${sideWidth}px` }}>
        <aside className="catalogue-nav"><div className="panel-label"><span>DEPARTMENTS</span><button className="info" aria-label="Choose a department to focus your listing review" aria-describedby="dept-tip" aria-expanded={tipVisible} onFocus={() => setTipVisible(true)} onBlur={() => setTipVisible(false)} onMouseEnter={() => setTipVisible(true)} onMouseLeave={() => setTipVisible(false)} onKeyDown={event => { if (event.key === 'Escape') setTipVisible(false); }} onClick={() => setTipVisible(value => !value)}><Icon name="info" size={16}/><span id="dept-tip" role="tooltip" hidden={!tipVisible}>Choose a department to focus your listing review.</span></button></div><CategoryTree label="Product departments" selected={category} onSelect={id => { setCategory(id); setNotice(`Department selection changed to ${id === 'all' ? 'All departments' : id}.`); }}/><button className="manage" onClick={unavailable}><Icon name="settings" size={16}/> Manage departments</button></aside>
        <div className="splitter" role="separator" tabIndex="0" aria-orientation="vertical" aria-label="Resize department navigation" aria-valuemin="220" aria-valuemax="390" aria-valuenow={sideWidth} onKeyDown={splitterKey} onPointerDown={event => { dragging.current = true; event.currentTarget.setPointerCapture?.(event.pointerId); }}><span/></div>
        <section className="catalogue-content" aria-labelledby="listing-title"><div className="content-head"><div><p className="eyebrow">{category === 'all' ? 'ALL LISTINGS' : category.toUpperCase()}</p><h2 id="listing-title">Listing explorer <span>{filtered.length}</span></h2></div><button className="outline" onClick={unavailable}><Icon name="adjust" size={16}/> View settings</button></div><div className="toolbar"><label className="search"><Icon name="search"/><span className="sr-only">Find a listing</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search name or item code" /></label><button className="outline" onClick={unavailable}>Filters</button></div>
          <div className="treegrid-wrap" role="region" aria-label="Listing results" tabIndex="0"><div className="treegrid" role="treegrid" aria-label="Marketplace listings by department"><div className="grid-head" role="row"><span role="columnheader">Listing</span><span role="columnheader">Item code</span><span role="columnheader">Price</span><span role="columnheader">Stock</span><span role="columnheader">State</span></div>{categories.map(group => { const groupRows = filtered.filter(item => item.category === group); if (!groupRows.length) return null; const isOpen = expanded[group]; return <React.Fragment key={group}><div className="group-row" role="row" aria-level="1" aria-expanded={isOpen}><button aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${group}`} onClick={() => setExpanded(value => ({ ...value, [group]: !value[group] }))}><Icon name={isOpen ? 'chevron' : 'right'} size={16}/></button><strong>{group}</strong><span>{groupRows.length} listings</span></div>{isOpen && groupRows.map(item => <div key={item.id} role="row" aria-level="2" aria-selected={selected === item.id} tabIndex="0" className={`listing-row ${selected === item.id ? 'row-selected' : ''}`} onClick={() => { setSelected(item.id); setNotice(`${item.name} selected for inspection.`); }} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(item.id); setNotice(`${item.name} selected for inspection.`); } }}><span role="gridcell" className="listing-name"><span className={`swatch ${item.tone}`} aria-hidden="true"/><span><b>{item.name}</b><small>{item.category}</small></span></span><span role="gridcell"><code>{item.code}</code></span><span role="gridcell">{item.price}</span><span role="gridcell"><b>{item.stock}</b> units</span><span role="gridcell"><i className={item.state.toLowerCase().replace(' ', '-')}>{item.state}</i></span></div>)}</React.Fragment>; })}</div>{filtered.length === 0 && <div className="empty"><strong>No listings match that search.</strong><button onClick={() => setQuery('')}>Clear search</button></div>}</div>
        </section>
        <aside className="inspector" aria-label="Selected listing details"><p className="eyebrow">LISTING INSPECTOR</p><span className={`hero-swatch ${activeListing.tone}`} aria-hidden="true"/><h2>{activeListing.name}</h2><p className="code">{activeListing.code} · Marketplace listing</p><hr aria-hidden="true"/><dl><div><dt>Availability</dt><dd>{activeListing.stock} units available</dd></div><div><dt>Fulfilment</dt><dd>Seller dispatch</dd></div><div><dt>Last activity</dt><dd>Updated today</dd></div></dl><button className="inspect-button" onClick={unavailable}>Open listing</button></aside>
      </section><p className="live" role="status" aria-live="polite">{notice}</p>
    </main>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
