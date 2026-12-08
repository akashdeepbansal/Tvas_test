const { useMemo, useState } = React;

const unavailable = () => window.alert('This feature is under development.');
const items = [
  { id: 'A-184', name: 'Echo Dot (5th Gen)', sku: 'B0BFJ8C7', category: 'Smart home', onHand: 28, reserved: 6, inbound: 40, velocity: '18 / wk', price: '₹4,499', status: 'Healthy' },
  { id: 'A-196', name: 'Fire TV Stick 4K', sku: 'B0BP9SNVH9', category: 'Streaming', onHand: 9, reserved: 3, inbound: 80, velocity: '14 / wk', price: '₹5,999', status: 'Low stock' },
  { id: 'A-207', name: 'Kindle Paperwhite', sku: 'B09TMZKQR7', category: 'Devices', onHand: 42, reserved: 5, inbound: 0, velocity: '9 / wk', price: '₹14,999', status: 'Healthy' },
  { id: 'A-221', name: 'Basics USB-C Cable', sku: 'B0B5WJ7B6R', category: 'Accessories', onHand: 4, reserved: 2, inbound: 200, velocity: '31 / wk', price: '₹499', status: 'Critical' },
  { id: 'A-238', name: 'Echo Pop', sku: 'B0C1DPWBRJ', category: 'Smart home', onHand: 16, reserved: 4, inbound: 60, velocity: '12 / wk', price: '₹4,999', status: 'Healthy' }
];

function Icon({ name, size = 18 }) {
  const paths = {
    search: <><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    tune: <><path d="M4 7h16M7 12h10M10 17h4"/><circle cx="7" cy="7" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="11" cy="17" r="1"/></>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    box: <><path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="M4 8v8l8 4 8-4V8M12 12v8"/></>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
    check: <path d="m5 12 4 4L19 6"/>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Switch({ checked, onChange }) {
  return <button className={`switch ${checked ? 'on' : ''}`} type="button" role="switch" aria-checked={checked} aria-label="Auto-create replenishment drafts for critical stock" onClick={() => onChange(!checked)}><span /></button>;
}

function App() {
  const [tab, setTab] = useState('Inventory');
  const [query, setQuery] = useState('');
  const [stockOnly, setStockOnly] = useState(false);
  const [selected, setSelected] = useState([]);
  const [autoRoute, setAutoRoute] = useState(true);
  const [sort, setSort] = useState('name');
  const [notice, setNotice] = useState('5 listings are in sync with your warehouse feed.');
  const tabs = ['Inventory', 'Purchase orders', 'Transfers'];
  const visibleItems = useMemo(() => items.filter(item => (!stockOnly || item.status !== 'Healthy') && `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(query.toLowerCase())).sort((a,b) => sort === 'stock' ? a.onHand - b.onHand : a.name.localeCompare(b.name)), [query, stockOnly, sort]);
  const allVisible = visibleItems.length > 0 && visibleItems.every(item => selected.includes(item.id));
  const toggleOne = id => setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  const toggleAll = () => setSelected(allVisible ? current => current.filter(id => !visibleItems.some(item => item.id === id)) : current => [...new Set([...current, ...visibleItems.map(item => item.id)])]);
  const clearSelection = () => { setSelected([]); setNotice('Selection cleared.'); };
  const markOrdered = () => { setNotice(`${selected.length} selected listing${selected.length === 1 ? '' : 's'} marked for replenishment.`); setSelected([]); };
  const orderPanel = <section className="empty-panel" role="tabpanel" id="purchase-orders-panel" aria-labelledby="purchase-orders-tab"><Icon name="box" size={28}/><div><p className="eyebrow">PURCHASE ORDERS</p><h2>Incoming stock, in one place.</h2><p>Create a purchase order when your supplier is ready. Your active inventory selections stay preserved when you return.</p><button className="primary" onClick={unavailable}>Create purchase order <Icon name="arrow"/></button></div></section>;
  const transferPanel = <section className="empty-panel" role="tabpanel" id="transfers-panel" aria-labelledby="transfers-tab"><Icon name="box" size={28}/><div><p className="eyebrow">STOCK TRANSFERS</p><h2>Move stock with clarity.</h2><p>No transfers are currently scheduled between fulfillment centres.</p><button className="secondary" onClick={unavailable}>Plan a transfer <Icon name="arrow"/></button></div></section>;
  return <>
    <a className="skip" href="#workspace">Skip to main content</a>
    <header className="topbar"><a className="brand" href="#top" aria-label="Stockroom home"><span>stock</span>room</a><span className="divider"/><button className="store" onClick={unavailable}>India marketplace <Icon name="chevron" size={16}/></button><div className="top-actions"><button className="help" onClick={unavailable}>Help</button><button className="account" onClick={unavailable}><span aria-hidden="true">AB</span><span className="sr-only">Account menu</span></button></div></header>
    <main id="top"><section className="page-head"><div><p className="eyebrow">OPERATIONS / FULFILMENT</p><h1>Inventory</h1><p>Track what is sellable, what is moving, and what needs a decision.</p></div><button className="primary" onClick={unavailable}><Icon name="plus"/> Add listing</button></section>
      <section id="workspace" className="workspace" tabIndex="-1" aria-label="Inventory workspace"><div className="tabs" role="tablist" aria-label="Inventory views" onKeyDown={event => { const index = tabs.indexOf(tab); const keys = {ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1}; if (keys[event.key] !== undefined) { event.preventDefault(); setTab(tabs[keys[event.key]]); document.getElementById(`${tabs[keys[event.key]].toLowerCase().replace(' ','-')}-tab`)?.focus(); } }}>{tabs.map(label => <button key={label} type="button" role="tab" tabIndex={tab === label ? 0 : -1} aria-selected={tab === label} aria-controls={`${label.toLowerCase().replace(' ','-')}-panel`} id={`${label.toLowerCase().replace(' ','-')}-tab`} onClick={() => setTab(label)}>{label}{label === 'Inventory' && <span>{items.length}</span>}</button>)}</div>
        {tab === 'Inventory' ? <section role="tabpanel" id="inventory-panel" aria-labelledby="inventory-tab"><div className="toolbar"><div className="search"><Icon name="search"/><label className="sr-only" htmlFor="inventory-search">Search inventory</label><input id="inventory-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by product, SKU or category"/></div><button className={`filter ${stockOnly ? 'active' : ''}`} aria-pressed={stockOnly} onClick={() => setStockOnly(value => !value)}><Icon name="tune"/> Filter low stock</button><button className="export" onClick={unavailable}><Icon name="download"/> Export</button></div>
          <div className="preference"><div><strong>Smart replenishment</strong><p>{autoRoute ? 'Draft purchase orders are suggested when critical items need cover.' : 'Critical items are highlighted, but no draft purchase orders are suggested.'}</p></div><Switch checked={autoRoute} onChange={setAutoRoute}/></div>
          <div className="selection-live" role="status">{selected.length > 0 && <span>{selected.length} listings selected.</span>}</div>{selected.length > 0 && <div className="selection-bar"><span><b>{selected.length}</b> selected</span><button onClick={markOrdered}>Mark for replenishment</button><button onClick={clearSelection}>Clear</button></div>}
          <div className="table-wrap"><table><caption className="sr-only">Sellable inventory listings</caption><thead><tr><th scope="col"><input type="checkbox" aria-label="Select all visible listings" checked={allVisible} onChange={toggleAll}/></th><th scope="col" aria-sort={sort === 'name' ? 'ascending' : 'none'}><button className="sort" onClick={() => setSort('name')}>Listing</button></th><th scope="col">SKU</th><th scope="col" aria-sort={sort === 'stock' ? 'ascending' : 'none'}><button className="sort" onClick={() => setSort('stock')}>Sellable</button></th><th scope="col">Inbound</th><th scope="col">Velocity</th><th scope="col">Status</th></tr></thead><tbody>{visibleItems.map(item => <tr key={item.id} className={selected.includes(item.id) ? 'selected' : ''}><td><input type="checkbox" aria-label={`Select ${item.name}`} checked={selected.includes(item.id)} onChange={() => toggleOne(item.id)}/></td><td><div className="product"><span className={`product-mark mark-${item.id.slice(-1)}`} aria-hidden="true"/><div><strong>{item.name}</strong><small>{item.category} · {item.price}</small></div></div></td><td><code>{item.sku}</code></td><td><b>{item.onHand}</b><small>{item.reserved} reserved</small></td><td>{item.inbound ? <b>+{item.inbound}</b> : <span className="muted">—</span>}</td><td>{item.velocity}</td><td><span className={`status ${item.status.toLowerCase().replace(' ','-')}`}>{item.status}</span></td></tr>)}</tbody></table>{visibleItems.length === 0 && <div className="no-results"><strong>No listings found</strong><span>Try clearing your search or stock filter.</span><button onClick={() => {setQuery('');setStockOnly(false)}}>Clear filters</button></div>}</div>
          <footer className="table-footer"><span>Showing {visibleItems.length} of {items.length} listings</span><span className="sync"><Icon name="check" size={15}/> Updated 4 minutes ago</span></footer>
        </section> : tab === 'Purchase orders' ? orderPanel : transferPanel}
      </section><p className="notice" role="status" aria-live="polite">{notice}</p></main>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
