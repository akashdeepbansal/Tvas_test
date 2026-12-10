const { useMemo, useState } = React;

const unavailable = () => window.alert('This feature is under development.');
const listings = [
  { id: 'NM-301', name: 'Arc travel mug, 450 ml', category: 'Home & kitchen', sku: 'ARC-450-SAGE', price: '₹899', orders: 76, stock: 42, state: 'Active' },
  { id: 'NM-302', name: 'Orbit desk lamp', category: 'Lighting', sku: 'ORB-DESK-WHT', price: '₹1,749', orders: 51, stock: 8, state: 'Low stock' },
  { id: 'NM-303', name: 'Loom cotton throw', category: 'Home & kitchen', sku: 'LOOM-THR-INK', price: '₹1,299', orders: 38, stock: 27, state: 'Active' },
  { id: 'NM-304', name: 'Field notes set, 3 pack', category: 'Stationery', sku: 'FIELD-3P-SND', price: '₹349', orders: 29, stock: 0, state: 'Out of stock' },
  { id: 'NM-305', name: 'Mori planter, small', category: 'Garden', sku: 'MORI-SM-CLAY', price: '₹699', orders: 18, stock: 15, state: 'Draft' },
  { id: 'NM-306', name: 'Cove bath towel', category: 'Bath & linen', sku: 'COVE-BTH-SKY', price: '₹599', orders: 44, stock: 31, state: 'Active' }
];

function Icon({name, size = 18}) {
  const paths = {
    chevron: <path d="m8 10 4 4 4-4"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    search: <><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></>,
    filter: <><path d="M4 6h16M7 12h10M10 18h4"/><circle cx="7" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="11" cy="18" r="1"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
    box: <><path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="M4 8v8l8 4 8-4V8M12 12v8"/></>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Switch({checked, onChange}) {
  return <button type="button" className={`switch ${checked ? 'on' : ''}`} role="switch" aria-checked={checked} aria-label="Automatically pause listings with zero stock" onClick={() => onChange(!checked)}><span /></button>;
}

function App() {
  const [tab, setTab] = useState('All listings');
  const [query, setQuery] = useState('');
  const [stockOnly, setStockOnly] = useState(false);
  const [autoPause, setAutoPause] = useState(true);
  const [selected, setSelected] = useState([]);
  const [sort, setSort] = useState('name');
  const [notice, setNotice] = useState('Listings are synced with Nimble Market.');
  const tabs = ['All listings', 'Active', 'Drafts'];
  const visible = useMemo(() => listings
    .filter(item => (tab === 'All listings' || tab === 'Active' ? (tab !== 'Active' || item.state === 'Active') : item.state === 'Draft'))
    .filter(item => !stockOnly || item.stock < 10)
    .filter(item => `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === 'orders' ? b.orders - a.orders : a.name.localeCompare(b.name)), [tab, stockOnly, query, sort]);
  const allSelected = visible.length > 0 && visible.every(item => selected.includes(item.id));
  const setCurrentTab = next => { setTab(next); setNotice(`${next} view selected.`); };
  const toggleOne = id => setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  const toggleAll = () => setSelected(current => allSelected ? current.filter(id => !visible.some(item => item.id === id)) : [...new Set([...current, ...visible.map(item => item.id)])]);
  const tabsKeyDown = event => { const current = tabs.indexOf(tab); const map = {ArrowRight:(current + 1) % tabs.length, ArrowLeft:(current - 1 + tabs.length) % tabs.length, Home:0, End:tabs.length - 1}; if (map[event.key] !== undefined) { event.preventDefault(); const next = tabs[map[event.key]]; setCurrentTab(next); document.getElementById(`tab-${map[event.key]}`).focus(); } };
  const archiveSelected = () => { setNotice(`${selected.length} listing${selected.length === 1 ? '' : 's'} prepared for archive.`); setSelected([]); };
  return <>
    <a className="skip" href="#workspace">Skip to main content</a>
    <header className="topbar"><a className="brand" href="#top" aria-label="Nimble Market home"><span>nimble</span>market</a><span className="divider"/><button className="marketplace" onClick={unavailable}>India marketplace <Icon name="chevron" size={16}/></button><nav aria-label="Seller"><button onClick={unavailable}>Overview</button><button aria-current="page" onClick={() => document.getElementById('workspace')?.focus()}>Listings</button><button onClick={unavailable}>Orders</button></nav><button className="avatar" onClick={unavailable} aria-label="MR — Open Maya Rao account menu">MR</button></header>
    <main id="top"><section className="page-head"><div><p className="eyebrow">SELLER HUB / CATALOGUE</p><h1>Listings</h1><p>Keep your products discoverable, priced, and ready for the next order.</p></div><button className="primary" onClick={unavailable}><Icon name="plus"/> Add listing</button></section>
      <section className="workspace" id="workspace" tabIndex="-1" aria-label="Listings workspace"><div className="tabs" role="tablist" aria-label="Listing status" onKeyDown={tabsKeyDown}>{tabs.map((label, index) => <button key={label} id={`tab-${index}`} type="button" role="tab" aria-selected={tab === label} aria-controls="listings-panel" tabIndex={tab === label ? 0 : -1} onClick={() => setCurrentTab(label)}>{label}{label === 'All listings' && <span>{listings.length}</span>}</button>)}</div>
        <section role="tabpanel" id="listings-panel" aria-label={`${tab} listings`}><div className="toolbar"><div className="search"><Icon name="search"/><label className="sr-only" htmlFor="listing-search">Search listings</label><input id="listing-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by product, SKU or category"/></div><button className={`filter ${stockOnly ? 'active' : ''}`} aria-pressed={stockOnly} onClick={() => {setStockOnly(value => !value); setNotice(!stockOnly ? 'Showing listings with low stock.' : 'Showing all stock levels.');}}><Icon name="filter"/> Low stock</button><button className="export" onClick={unavailable}><Icon name="download"/> Export</button></div>
          <div className="preference"><div><strong>Stock safeguard</strong><p>{autoPause ? 'Listings with zero stock are automatically paused.' : 'Zero-stock listings remain live until you pause them.'}</p></div><Switch checked={autoPause} onChange={value => {setAutoPause(value); setNotice(value ? 'Stock safeguard turned on.' : 'Stock safeguard turned off.');}}/></div>
          <div className="selection-live" role="status" aria-live="polite">{selected.length ? `${selected.length} listings selected.` : ''}</div>{selected.length > 0 && <div className="selection-bar"><span><b>{selected.length}</b> selected</span><button onClick={archiveSelected}>Archive selected</button><button onClick={() => {setSelected([]); setNotice('Selection cleared.');}}>Clear</button></div>}
          <div className="table-wrap"><table><caption className="sr-only">{tab} product listings</caption><thead><tr><th scope="col"><input type="checkbox" aria-label="Select all visible listings" checked={allSelected} onChange={toggleAll}/></th><th scope="col" aria-sort={sort === 'name' ? 'ascending' : 'none'}><button className="sort" onClick={() => setSort('name')}>Listing</button></th><th scope="col">SKU</th><th scope="col" aria-sort={sort === 'orders' ? 'descending' : 'none'}><button className="sort" onClick={() => setSort('orders')}>Orders</button></th><th scope="col">Available</th><th scope="col">Status</th></tr></thead><tbody>{visible.map((item, index) => <tr key={item.id} className={selected.includes(item.id) ? 'selected' : ''}><td><input type="checkbox" aria-label={`Select ${item.name}`} checked={selected.includes(item.id)} onChange={() => toggleOne(item.id)}/></td><td><div className="product"><span className={`product-mark mark-${index}`} aria-hidden="true"/><div><strong>{item.name}</strong><small>{item.category} · {item.price}</small></div></div></td><td><code>{item.sku}</code></td><td>{item.orders}</td><td><b>{item.stock}</b> <small>units</small></td><td><span className={`status ${item.state.toLowerCase().replaceAll(' ', '-')}`}>{item.state}</span></td></tr>)}</tbody></table>{visible.length === 0 && <div className="no-results"><Icon name="box" size={28}/><strong>No listings found</strong><span>Try clearing your search or filters.</span><button onClick={() => {setQuery('');setStockOnly(false);setCurrentTab('All listings');}}>Clear filters</button></div>}</div>
          <footer className="table-footer"><span>Showing {visible.length} of {listings.length} listings</span><span>Updated just now</span></footer>
        </section></section><p className="notice" role="status" aria-live="polite">{notice}</p>
    </main>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
