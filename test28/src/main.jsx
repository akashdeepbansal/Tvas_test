const { useMemo, useRef, useState } = React;

const unavailable = () => window.alert('This feature is under development.');
const categories = [
  { id: 'fresh', label: 'Fresh picks', icon: 'spark' }, { id: 'home', label: 'Home & living', icon: 'home' },
  { id: 'tech', label: 'Tech corner', icon: 'headphones' }, { id: 'care', label: 'Care & beauty', icon: 'heart' },
  { id: 'pantry', label: 'Pantry', icon: 'cup' }, { id: 'gifts', label: 'Good gifts', icon: 'gift' }
];
const products = [
  { id: 1, tag: 'Kitchen', name: 'Stoneware morning set', price: 1890, art: 'mug', tint: 'clay' },
  { id: 2, tag: 'Wellness', name: 'Sunday wind-down kit', price: 1240, art: 'bottle', tint: 'lilac' },
  { id: 3, tag: 'Desk', name: 'Soft focus lamp', price: 2490, art: 'lamp', tint: 'yellow' },
  { id: 4, tag: 'Everyday', name: 'Canvas market tote', price: 760, art: 'tote', tint: 'mint' },
  { id: 5, tag: 'Pantry', name: 'Small-batch chai', price: 420, art: 'cup', tint: 'peach' },
  { id: 6, tag: 'Tech', name: 'Pocket sound speaker', price: 2990, art: 'speaker', tint: 'blue' }
];

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6"/><path d="m15.4 15.4 4.4 4.4"/></>, bag: <><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/></>, pin: <><path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11Z"/><circle cx="12" cy="10" r="2"/></>, arrow: <path d="M4 12h15m-5-5 5 5-5 5"/>, left: <path d="m14 6-6 6 6 6"/>, right: <path d="m10 6 6 6-6 6"/>, plus: <path d="M12 5v14M5 12h14"/>, close: <path d="M6 6l12 12M18 6 6 18"/>, spark: <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/>, home: <><path d="m3 11 9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/></>, headphones: <><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4Z"/></>, heart: <path d="M20.8 8.2c0 5-8.8 10.3-8.8 10.3S3.2 13.2 3.2 8.2A4.7 4.7 0 0 1 12 5.8a4.7 4.7 0 0 1 8.8 2.4Z"/>, cup: <><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M17 10h1a3 3 0 0 1 0 6h-1M7 4v2m4-2v2m4-2v2"/></>, gift: <><path d="M4 10h16v10H4zM12 10v10M3 6h18v4H3z"/><path d="M12 6H9a2 2 0 1 1 2-3c1 0 1 3 1 3Zm0 0h3a2 2 0 1 0-2-3c-1 0-1 3-1 3Z"/></>, leaf: <path d="M20 4C10 4 4 9.6 4 17c0 1.1.2 2.1.6 3C12.2 20 18 14.1 20 4Z M4.6 20C7 15.5 10.5 12 16 9"/>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function ProductArt({ type }) { return <div className={`product-art ${type}`} aria-hidden="true"><span/><i/><b/></div>; }

function App() {
  const [query, setQuery] = useState(''); const [cart, setCart] = useState([]); const [drawer, setDrawer] = useState(false); const [slide, setSlide] = useState(0); const [notice, setNotice] = useState(''); const [active, setActive] = useState('fresh'); const bagButton = useRef(null);
  const visible = useMemo(() => products.filter(p => !query || `${p.name} ${p.tag}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const add = product => { setCart(items => [...items, product]); setNotice(`${product.name} added to bag.`); };
  const remove = index => setCart(items => items.filter((_, i) => i !== index));
  const move = direction => setSlide(current => (current + direction + 3) % 3);
  const closeDrawer = () => { setDrawer(false); requestAnimationFrame(() => bagButton.current?.focus()); };
  const banner = [
    ['A little brightness\nfor your everyday.', 'Your home, your rituals, your people — find a thoughtful something for all of it.', 'Shop the edit'],
    ['Gathered for\nslow Sundays.', 'Soft textures, warm cups and small things that make home feel more yours.', 'See home finds'],
    ['A fresh start\nfor your desk.', 'Tools and objects that make the workday feel less ordinary.', 'Visit desk corner']
  ][slide];
  return <>
    <a className="skip" href="#main">Skip to main content</a>
    <div className="shipping"><Icon name="leaf" size={16}/><span>Free delivery on orders over ₹999</span><button onClick={unavailable}>How it works <Icon name="right" size={14}/></button></div>
    <header><a className="brand" href="#top" aria-label="Mercato home">mer<span>cato</span></a><button className="deliver" onClick={unavailable}><Icon name="pin" size={18}/><span>Delivering to<br/><b>India, 400001</b></span></button><form className="search" onSubmit={event => { event.preventDefault(); setNotice(query ? `${visible.length} results for “${query}”.` : 'Type a product or category to search.'); }}><Icon name="search"/><label className="sr-only" htmlFor="market-search">Search Mercato</label><input id="market-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search finds, makers and more"/><button aria-label="Submit search"><Icon name="search" size={18}/></button></form><nav aria-label="Main"><button onClick={unavailable}>New in</button><button onClick={unavailable}>Our makers</button><button onClick={unavailable}>Stories</button></nav><button ref={bagButton} className="bag" onClick={() => setDrawer(true)} aria-label={`Open bag, ${cart.length} items`}><Icon name="bag"/><b>{cart.length}</b></button></header>
    <main id="main"><section className="categories" aria-label="Shop categories">{categories.map(category => <button key={category.id} className={active === category.id ? 'active' : ''} aria-pressed={active === category.id} onClick={() => { setActive(category.id); setNotice(`${category.label} selected.`); }}><span><Icon name={category.icon}/></span>{category.label}</button>)}</section>
      <section className={`hero hero-${slide}`} aria-labelledby="hero-title"><div className="hero-copy"><p>THE EVERYDAY EDIT · 0{slide + 1}</p><h1 id="hero-title">{banner[0].split('\n').map((line, index) => <React.Fragment key={line}>{line}{index === 0 && <br/>}</React.Fragment>)}</h1><p className="hero-text">{banner[1]}</p><button className="cta" onClick={unavailable}>{banner[2]} <Icon name="arrow"/></button><div className="slider-controls"><button onClick={() => move(-1)} aria-label="Previous promotion"><Icon name="left"/></button><span><b>0{slide + 1}</b> / 03</span><button onClick={() => move(1)} aria-label="Next promotion"><Icon name="right"/></button></div></div><div className="hero-art" aria-hidden="true"><div className="sun"/><div className="arch"/><div className="vase"><i/><b/></div><div className="orange"><i/><i/><i/></div><div className="paper">M</div></div></section>
      <section className="section-head" aria-labelledby="popular-title"><div><p>CURATED FOR RIGHT NOW</p><h2 id="popular-title">Little things, big lift.</h2></div><button onClick={unavailable}>View all finds <Icon name="arrow"/></button></section>
      <ul className="product-grid" aria-label="Popular finds">{visible.slice(0, 4).map(product => <li className="product-card" key={product.id}><article><div className={`art-shell ${product.tint}`}><ProductArt type={product.art}/><button className="quick-add" aria-label={`Add ${product.name} to bag`} onClick={() => add(product)}><Icon name="plus"/></button></div><div className="product-info"><span>{product.tag}</span><h3>{product.name}</h3><p>₹{product.price.toLocaleString('en-IN')}</p></div></article></li>)}</ul>
      {visible.length === 0 && <section className="no-results"><h2>No finds match that search.</h2><button onClick={() => setQuery('')}>Clear search</button></section>}
      <section className="maker-callout"><div><p>MEET THE MAKERS</p><h2>Made nearby.<br/><em>Found here.</em></h2><p>We bring together independent makers and everyday objects with a point of view.</p><button onClick={unavailable}>Meet our makers <Icon name="arrow"/></button></div><div className="maker-art" aria-hidden="true"><span className="arc"/><span className="shape one"/><span className="shape two"/><span className="shape three"/><span className="hand"/></div></section>
      <section className="benefits"><div><Icon name="gift"/><h3>Small delights</h3><p>Thoughtful finds for any kind of day.</p></div><div><Icon name="leaf"/><h3>Good by nature</h3><p>More considered materials, whenever we can.</p></div><div><Icon name="heart"/><h3>People first</h3><p>Made with respect for makers and communities.</p></div></section>
    </main><footer><a className="brand" href="#top">mer<span>cato</span></a><p>Everyday finds, thoughtfully gathered.</p><div><button onClick={unavailable}>Help</button><button onClick={unavailable}>Returns</button><button onClick={unavailable}>Terms</button><button onClick={unavailable}>Instagram</button></div><small>© 2026 Mercato Marketplace</small></footer>
    <aside className={`cart-drawer ${drawer ? 'open' : ''}`} aria-label="Shopping bag" aria-hidden={!drawer}><div className="drawer-head"><h2>Your bag <span>{cart.length}</span></h2><button onClick={closeDrawer} aria-label="Close bag"><Icon name="close"/></button></div>{cart.length ? <><div className="cart-items">{cart.map((item, index) => <div className="cart-item" key={`${item.id}-${index}`}><span className={`mini-art ${item.tint}`}/><div><b>{item.name}</b><small>₹{item.price.toLocaleString('en-IN')}</small></div><button onClick={() => remove(index)} aria-label={`Remove ${item.name}`}><Icon name="close" size={16}/></button></div>)}</div><div className="cart-footer"><p><span>Subtotal</span><b>₹{total.toLocaleString('en-IN')}</b></p><button className="checkout" onClick={unavailable}>Continue to checkout <Icon name="arrow"/></button></div></> : <div className="empty-bag"><Icon name="bag" size={32}/><p>Your bag is waiting for something good.</p><button onClick={closeDrawer}>Keep browsing</button></div>}</aside>{drawer && <button className="scrim" aria-label="Close bag" onClick={closeDrawer}/>}<p className="status" role="status" aria-live="polite">{notice}</p>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
