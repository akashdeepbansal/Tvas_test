const { useEffect, useMemo, useRef, useState } = React;

const underDevelopment = () => window.alert('This feature is under development.');
const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

const Icon = ({ name, size = 20 }) => {
  const paths = {
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.2"/><path d="m16 16 4.1 4.1"/></>,
    user: <><circle cx="12" cy="8" r="3.4"/><path d="M4.8 20c.9-3.5 3.2-5.3 7.2-5.3s6.3 1.8 7.2 5.3"/></>,
    cart: <><path d="M3 4h2.3l1.8 10.2h10.8l2-7.2H6.2"/><circle cx="9" cy="19" r="1.25"/><circle cx="17" cy="19" r="1.25"/></>,
    menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    arrow: <path d="M5 12h13m-5-5 5 5-5 5"/>,
    heart: <path d="M20.5 8.5c0 5-8.5 10.5-8.5 10.5S3.5 13.5 3.5 8.5A4.5 4.5 0 0 1 11.3 5.4L12 6.2l.7-.8a4.5 4.5 0 0 1 7.8 3.1Z"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    minus: <path d="M5 12h14"/>,
    bolt: <path d="m13.5 2-8 11h6l-1 9 8-12h-6Z"/>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

const categories = [
  ['New on Juno', 'Fresh finds, just in', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=720&q=84'],
  ['Home refresh', 'Make space for easy', 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=720&q=84'],
  ['Daily tech', 'Small upgrades, big joy', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=720&q=84'],
  ['Care & wellness', 'A little you-time', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=720&q=84'],
  ['Kitchen picks', 'For the table and beyond', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=720&q=84'],
  ['Made for play', 'Fun starts here', 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=720&q=84']
];

const products = [
  { id: 1, name: 'Cloud-touch bath towel set', brand: 'NEST & NEEDLE', price: 749, old: 1199, off: '38% off', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=84' },
  { id: 2, name: 'Orbit mini speaker', brand: 'SOUNDLOOM', price: 1299, old: 1999, off: '35% off', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=84' },
  { id: 3, name: 'Matcha morning ritual kit', brand: 'MORI HOUSE', price: 899, old: 1299, off: '30% off', image: 'https://images.unsplash.com/photo-1515823662972-da6c2e990e27?auto=format&fit=crop&w=700&q=84' },
  { id: 4, name: 'Everyday carry sling', brand: 'ROAM STUDIO', price: 1099, old: 1599, off: '31% off', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=84' },
  { id: 5, name: 'Soft glow table lamp', brand: 'EMBER & CO.', price: 1599, old: 2499, off: '36% off', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=84' }
];

function App() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [saved, setSaved] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const cartTriggerRef = useRef(null);
  const cartCloseRef = useRef(null);
  const matches = useMemo(() => products.filter(p => `${p.name} ${p.brand}`.toLowerCase().includes(search.toLowerCase())), [search]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const openCart = () => setCartOpen(true);
  const closeCart = () => { setCartOpen(false); requestAnimationFrame(() => cartTriggerRef.current?.focus()); };
  useEffect(() => { if (cartOpen) requestAnimationFrame(() => cartCloseRef.current?.focus()); }, [cartOpen]);
  const add = product => {
    setCart(items => items.some(item => item.id === product.id) ? items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { ...product, quantity: 1 }]);
    setNotice(`${product.name} was added to your cart.`);
  };
  const adjust = (id, delta) => setCart(items => items.flatMap(item => item.id !== id ? [item] : item.quantity + delta > 0 ? [{ ...item, quantity: item.quantity + delta }] : []));
  return <>
    <a className="skip-link" href="#content">Skip to content</a>
    <div className="top-strip"><span><Icon name="bolt" size={15}/> Free delivery above ₹699 in select cities</span><div><button onClick={underDevelopment}>Track an order</button><button onClick={underDevelopment}>Help centre</button></div></div>
    <header className="header">
      <div className="main-bar">
        <button className="mobile-menu icon-btn" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}><Icon name={menuOpen ? 'close' : 'menu'}/></button>
        <a className="logo" href="#top" aria-label="Junomart home">juno<span>mart</span></a>
        <button className="deliver" onClick={underDevelopment}><Icon name="pin"/><span>Delivering to<br/><b>Choose your location</b></span></button>
        <form className="search" role="search" onSubmit={event => { event.preventDefault(); setNotice(search ? `${matches.length} result${matches.length === 1 ? '' : 's'} found for “${search}”.` : 'Start typing to search Junomart.'); }}>
          <label className="sr-only" htmlFor="juno-search">Search Junomart</label><select aria-label="Search department" onChange={underDevelopment}><option>All</option><option>Home</option><option>Tech</option><option>Beauty</option></select><input id="juno-search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search for joyful everyday finds"/><button aria-label="Search"><Icon name="search"/></button>
        </form>
        <button className="account" onClick={underDevelopment}><Icon name="user"/><span>Hello, there<br/><b>Your account</b></span></button>
        <button className="cart-button" ref={cartTriggerRef} onClick={openCart} aria-label={`Open cart, ${cartCount} items`}><Icon name="cart"/><b>{cartCount}</b><span>Cart</span></button>
      </div>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Marketplace departments">
        <button onClick={underDevelopment}><Icon name="menu" size={18}/> Browse all</button><button onClick={underDevelopment}>Today’s picks</button><button onClick={underDevelopment}>Juno Fresh</button><button onClick={underDevelopment}>Home & living</button><button onClick={underDevelopment}>Electronics</button><button onClick={underDevelopment}>Style edit</button><button onClick={underDevelopment}>Gifts under ₹999</button><button className="nav-highlight" onClick={underDevelopment}>The weekend drop <Icon name="arrow" size={17}/></button>
      </nav>
    </header>
    <main id="content" tabIndex="-1">
      <section className="hero" id="top" aria-labelledby="hero-heading"><div className="hero-copy"><p className="eyebrow">JUNO WEEKEND DROP · ENDS SUNDAY</p><h1 id="hero-heading">The good stuff is <em>right this way.</em></h1><p>Bright ideas for your home, your routine, and every small moment in between.</p><div><button className="cta" onClick={underDevelopment}>Shop the drop <Icon name="arrow"/></button><button className="quiet-btn" onClick={underDevelopment}>See what’s new</button></div></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1500&q=86" alt="Colourful shopping bags and gifts arranged on a blue backdrop"/><div className="hero-tag"><span>UP TO</span><strong>45%</strong><span>OFF</span></div></div></section>
      <section className="quick-links" aria-label="Popular shopping departments">{['Deal dash', 'Juno essentials', 'New arrivals', 'Under ₹499', 'Bestsellers'].map(label => <button key={label} onClick={underDevelopment}>{label}<Icon name="arrow" size={16}/></button>)}</section>
      <section className="categories section" aria-labelledby="category-heading"><div className="section-title"><div><p className="eyebrow">EXPLORE THE MARKET</p><h2 id="category-heading">A little something for every day.</h2></div><button className="text-button" onClick={underDevelopment}>See every department <Icon name="arrow"/></button></div><div className="category-grid">{categories.map(([name, caption, image]) => <button className="category-card" key={name} onClick={underDevelopment}><img src={image} alt="" loading="lazy"/><span><strong>{name}</strong><small>{caption}</small></span></button>)}</div></section>
      <section className="deal section" aria-labelledby="deal-heading"><div className="deal-copy"><p className="eyebrow">JUST FOR JUNO MEMBERS</p><h2 id="deal-heading">More room for the things you love.</h2><p>Find clever storage, soft textures and small upgrades for rooms that work hard and feel easy.</p><button className="cta light" onClick={underDevelopment}>Explore home ideas <Icon name="arrow"/></button></div><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1250&q=86" alt="A bright, relaxed living room with soft furniture" loading="lazy"/></section>
      <section className="products section" aria-labelledby="product-heading"><div className="section-title"><div><p className="eyebrow">TRENDING NOW</p><h2 id="product-heading">Popular for good reason.</h2></div><button className="text-button" onClick={underDevelopment}>View all picks <Icon name="arrow"/></button></div><p className="search-status" role="status">{search ? `Showing ${matches.length} matching item${matches.length === 1 ? '' : 's'}.` : ''}</p><div className="product-grid" role="list">{(search ? matches : products).map(product => <article className="product" role="listitem" key={product.id}><div className="product-photo"><img src={product.image} alt={product.name} loading="lazy"/><button className={saved.includes(product.id) ? 'save saved' : 'save'} onClick={() => setSaved(values => values.includes(product.id) ? values.filter(id => id !== product.id) : [...values, product.id])} aria-label={`${saved.includes(product.id) ? 'Remove' : 'Save'} ${product.name}`} aria-pressed={saved.includes(product.id)}><Icon name="heart"/></button></div><p>{product.brand}</p><h3>{product.name}</h3><div className="price"><b>{money(product.price)}</b><del>{money(product.old)}</del><span>{product.off}</span></div><button className="add-button" onClick={() => add(product)} aria-label={`Add ${product.name} to cart`}>Add to cart <Icon name="plus" size={17}/></button></article>)}</div>{search && matches.length === 0 && <button className="empty-results" onClick={underDevelopment}>Can’t find it? Browse all departments <Icon name="arrow"/></button>}<p className="live-notice" role="status" aria-live="polite">{notice}</p></section>
      <section className="promos section" aria-label="Marketplace promotions"><article><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=920&q=84" alt="A clothes rack in a sunlit shop" loading="lazy"/><div><p className="eyebrow">THE STYLE EDIT</p><h2>Easy does it.</h2><p>New-season layers, no second thoughts.</p><button className="text-button" onClick={underDevelopment}>Browse the edit <Icon name="arrow"/></button></div></article><article className="amber"><img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=920&q=84" alt="Colourful makeup arranged on a surface" loading="lazy"/><div><p className="eyebrow">SELF-CARE SUNDAY</p><h2>Bring on the glow.</h2><p>Good-for-you rituals, gathered here.</p><button className="text-button" onClick={underDevelopment}>Shop wellbeing <Icon name="arrow"/></button></div></article></section>
      <section className="signup"><div><p className="eyebrow">STAY IN THE LOOP</p><h2>New drops, no noise.</h2><p>A bright note when something worth knowing lands.</p></div><form onSubmit={event => { event.preventDefault(); if (event.currentTarget.checkValidity()) { setNotice('You’re on the list — welcome to Juno.'); event.currentTarget.reset(); } }}><label className="email-label" htmlFor="email">Email address (required)</label><input id="email" type="email" required placeholder="you@example.com" autoComplete="email"/><button className="cta" type="submit">Sign me up <Icon name="arrow"/></button></form></section>
    </main>
    <footer><div className="footer-top"><a className="logo" href="#top">juno<span>mart</span></a><p>Everyday finds, gathered with a little more joy.</p><button onClick={underDevelopment}>Back to top <Icon name="arrow"/></button></div><div className="footer-links"><div><h3>Get to know Juno</h3><button onClick={underDevelopment}>Our story</button><button onClick={underDevelopment}>Careers</button><button onClick={underDevelopment}>Juno journal</button></div><div><h3>Let us help</h3><button onClick={underDevelopment}>Your orders</button><button onClick={underDevelopment}>Delivery & returns</button><button onClick={underDevelopment}>Contact us</button></div><div><h3>Shop with us</h3><button onClick={underDevelopment}>Gift cards</button><button onClick={underDevelopment}>Sell on Juno</button><button onClick={underDevelopment}>Juno for business</button></div></div><div className="footer-bottom"><span>© 2026 Junomart. Original marketplace demo.</span><button onClick={underDevelopment}>India · INR <Icon name="chevron" size={15}/></button></div></footer>
    {cartOpen && <div className="cart-layer" onMouseDown={event => event.target === event.currentTarget && closeCart()}><aside className="cart-drawer" aria-labelledby="cart-title" role="dialog" aria-modal="true" onKeyDown={event => { if (event.key === 'Escape') closeCart(); if (event.key === 'Tab') { const items = [...event.currentTarget.querySelectorAll('button:not([disabled])')]; const first = items[0]; const last = items[items.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } } }}><div className="drawer-head"><div><p className="eyebrow">YOUR CART</p><h2 id="cart-title">{cartCount ? `${cartCount} item${cartCount === 1 ? '' : 's'} picked` : 'It’s waiting for you'}</h2></div><button className="icon-btn" ref={cartCloseRef} onClick={closeCart} aria-label="Close cart"><Icon name="close"/></button></div>{cart.length ? <><ul>{cart.map(item => <li key={item.id}><img src={item.image} alt=""/><div><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity"><button onClick={() => adjust(item.id, -1)} aria-label={`Remove one ${item.name}`}><Icon name="minus" size={15}/></button><b>{item.quantity}</b><button onClick={() => adjust(item.id, 1)} aria-label={`Add one ${item.name}`}><Icon name="plus" size={15}/></button></div></div></li>)}</ul><div className="cart-total"><span>Subtotal</span><b>{money(total)}</b></div><button className="cta checkout" onClick={underDevelopment}>Continue to checkout <Icon name="arrow"/></button></> : <div className="empty-cart"><p>Fill it with things that make the everyday brighter.</p><button className="cta" onClick={closeCart}>Keep shopping</button></div>}</aside></div>}
  </>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
