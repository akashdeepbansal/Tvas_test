const { useEffect, useRef, useState } = React;

const unavailable = () => window.alert('This feature is under development.');

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.2 4.2"/></>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
    heart: <path d="M20.8 8.8c0 5.2-8.8 10.6-8.8 10.6S3.2 14 3.2 8.8A4.5 4.5 0 0 1 12 7.3a4.5 4.5 0 0 1 8.8 1.5Z"/>,
    bag: <><path d="M5 8.5h14l-1 11H6l-1-11Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    pause: <path d="M8 5v14M16 5v14"/>,
    play: <path d="m9 5 10 7-10 7V5Z"/>,
    spark: <path d="m12 2 1.8 8.2L22 12l-8.2 1.8L12 22l-1.8-8.2L2 12l8.2-1.8L12 2Z"/>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Modal({ onClose, triggerRef }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  useEffect(() => { closeRef.current?.focus(); return () => triggerRef.current?.focus(); }, []);
  const handleKeyDown = event => {
    if (event.key === 'Escape') return onClose();
    if (event.key !== 'Tab') return;
    const items = [...dialogRef.current.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled])')];
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };
  return <div className="modal-layer" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <section className="modal" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="membership-title" aria-describedby="membership-copy" onKeyDown={handleKeyDown}>
      <button className="icon-button modal-close" ref={closeRef} onClick={onClose} aria-label="Close member preview"><Icon name="close"/></button>
      <div className="modal-mark"><Icon name="spark" size={25}/></div>
      <p className="eyebrow">MORA MEMBER PREVIEW</p>
      <h2 id="membership-title">A quieter way to find good things.</h2>
      <p id="membership-copy">Early collection notes, a saved-deal list and considered weekly edits would live here when membership opens.</p>
      <div className="modal-actions"><button className="button ghost" onClick={onClose}>Maybe later</button><button className="button primary" onClick={() => { onClose(); unavailable(); }}>Notify me</button></div>
    </section>
  </div>;
}

const slides = [
  { eyebrow: 'THE WEEKEND EDIT', title: 'Small rituals, brighter corners.', copy: 'A playful reset for desks, kitchens and the spaces in between.', cta: 'Shop the home edit', tone: 'apricot', visual: 'Morning light on a warm coral wall with a cobalt side table and a round lamp.' },
  { eyebrow: 'TRAVEL LIGHT', title: 'Carry-on energy, everyday ease.', copy: 'Low-fuss companions for a slow platform, a quick taxi and every in-between.', cta: 'Explore travel finds', tone: 'sky', visual: 'A lemon-yellow carry-on case beside a blue seat and a soft cloud backdrop.' },
  { eyebrow: 'STUDIO HOURS', title: 'Tools that keep ideas moving.', copy: 'Tactile, useful desk picks for the work that asks for a little room.', cta: 'See studio picks', tone: 'orchid', visual: 'A violet notebook, orange pencil and layered geometric desk shapes.' }
];

const products = [
  { id: 1, name: 'Ripple glass set', category: 'Home', price: 1299, rating: 4.8, label: 'Member price', kind: 'glass' },
  { id: 2, name: 'Field notes folio', category: 'Studio', price: 849, rating: 4.7, label: 'Small batch', kind: 'folio' },
  { id: 3, name: 'Weekender sling', category: 'Travel', price: 1899, rating: 4.6, label: 'Just added', kind: 'sling' },
  { id: 4, name: 'Soft loop lamp', category: 'Home', price: 2199, rating: 4.9, label: 'Most saved', kind: 'lamp' },
  { id: 5, name: 'Grid canvas pouch', category: 'Travel', price: 699, rating: 4.5, label: 'Under ₹1,000', kind: 'pouch' },
  { id: 6, name: 'Block colour pens', category: 'Studio', price: 599, rating: 4.7, label: 'Staff pick', kind: 'pens' }
];

function ProductArt({ kind }) { return <div className={`product-art ${kind}`} aria-hidden="true"><span/><i/><b/></div>; }

function App() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [category, setCategory] = useState('All collections');
  const [filters, setFilters] = useState({ under1000: false, highlyRated: false, member: false });
  const [dialog, setDialog] = useState(false);
  const memberButton = useRef(null);
  const slide = slides[current];
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setCurrent(value => (value + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);
  const moveSlide = direction => setCurrent(value => (value + direction + slides.length) % slides.length);
  const carouselKeys = event => { if (event.key === 'ArrowLeft') moveSlide(-1); if (event.key === 'ArrowRight') moveSlide(1); };
  const visibleProducts = products.filter(product => {
    const categoryMatch = category === 'All collections' || product.category === category;
    return categoryMatch && (!filters.under1000 || product.price < 1000) && (!filters.highlyRated || product.rating >= 4.7) && (!filters.member || product.label === 'Member price');
  });
  const setFilter = key => setFilters(previous => ({ ...previous, [key]: !previous[key] }));
  return <>
    <a className="skip-link" href="#collection">Skip to main content</a>
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Mora Market home">mora<span>market</span></a>
      <nav aria-label="Main"><button onClick={unavailable}>New in</button><button onClick={unavailable}>Collections</button><button onClick={unavailable}>Journal</button></nav>
      <div className="header-actions"><button className="text-button" ref={memberButton} onClick={() => setDialog(true)}>Member preview</button><button className="icon-button" aria-label="View saved items" onClick={unavailable}><Icon name="heart"/></button><button className="icon-button" aria-label="View bag" onClick={unavailable}><Icon name="bag"/></button></div>
    </header>
    <main id="top">
      <section className={`hero ${slide.tone}`} aria-roledescription="carousel" aria-label="Featured collection deals" tabIndex="0" onKeyDown={carouselKeys} onFocus={() => setPaused(true)} onMouseEnter={() => setPaused(true)}>
        <div className="hero-copy" role="group" aria-roledescription="slide" aria-label={`${current + 1} of ${slides.length}`}><p className="eyebrow">{slide.eyebrow}</p><p className="slide-status" aria-live="polite">Offer {current + 1} of {slides.length}</p><h1>{slide.title}</h1><p>{slide.copy}</p><button className="button ink" onClick={unavailable}>{slide.cta}<Icon name="arrow" size={18}/></button></div>
        <div className="hero-art" role="img" aria-label={slide.visual}><div className="shape one"/><div className="shape two"/><div className="shape three"/><div className="shape four"/></div>
        <div className="carousel-controls"><button className="icon-button" aria-label="Previous offer" onClick={() => moveSlide(-1)}><span aria-hidden="true">←</span></button><div className="dots" role="tablist" aria-label="Choose offer">{slides.map((item, index) => <button key={item.eyebrow} role="tab" aria-selected={index === current} aria-label={`Show offer ${index + 1}: ${item.eyebrow}`} className={index === current ? 'active' : ''} onClick={() => setCurrent(index)}/>)}</div><button className="icon-button" aria-label={paused ? 'Resume automatic rotation' : 'Pause automatic rotation'} onClick={() => setPaused(value => !value)}>{paused ? <Icon name="play" size={16}/> : <Icon name="pause" size={16}/>}</button><button className="icon-button" aria-label="Next offer" onClick={() => moveSlide(1)}><span aria-hidden="true">→</span></button></div>
      </section>
      <section id="collection" className="collection-shell" tabIndex="-1" aria-labelledby="collection-title">
        <div className="collection-heading"><div><p className="eyebrow">CURATED FINDS</p><h2 id="collection-title">A little less searching.<br/>A lot more yes.</h2></div><p>Useful, lovely and made for the ordinary days that deserve a lift.</p></div>
        <div className="toolbar"><div className="category-select"><label htmlFor="category">Browse a collection</label><select id="category" value={category} onChange={event => setCategory(event.target.value)}><option>All collections</option><option>Home</option><option>Studio</option><option>Travel</option></select><Icon name="chevron" size={16}/></div><button className="text-button results" onClick={unavailable}>{visibleProducts.length} finds in view <Icon name="arrow" size={16}/></button></div>
        <div className="catalogue"><fieldset className="filters"><legend>Refine this edit</legend><label><input type="checkbox" checked={filters.under1000} onChange={() => setFilter('under1000')}/><span>Under ₹1,000</span></label><label><input type="checkbox" checked={filters.highlyRated} onChange={() => setFilter('highlyRated')}/><span>Rated 4.7 and up</span></label><label><input type="checkbox" checked={filters.member} onChange={() => setFilter('member')}/><span>Member prices</span></label><button className="clear" onClick={() => setFilters({ under1000: false, highlyRated: false, member: false })}>Clear filters</button></fieldset>
          <div><p className="result-summary" role="status" aria-live="polite">Showing {visibleProducts.length} {visibleProducts.length === 1 ? 'find' : 'finds'}{category !== 'All collections' ? ` in ${category}` : ''}.</p><ul className="product-grid">{visibleProducts.map(product => <li className="product" key={product.id}><div className="product-image"><ProductArt kind={product.kind}/><span>{product.label}</span><button className="wish" aria-label={`Save ${product.name}`} onClick={unavailable}><Icon name="heart" size={18}/></button></div><div className="product-info"><p>{product.category}</p><h3>{product.name}</h3><div><strong>₹{product.price.toLocaleString('en-IN')}</strong><span>★ {product.rating}</span></div><button className="add-button" aria-label={`Add to bag ${product.name}`} onClick={unavailable}>Add to bag <Icon name="arrow" size={16}/></button></div></li>)}</ul>{visibleProducts.length === 0 && <div className="empty"><h3>No finds match those filters.</h3><p>Try clearing one or more filters to see the complete edit.</p><button className="button ghost" onClick={() => { setCategory('All collections'); setFilters({ under1000: false, highlyRated: false, member: false }); }}>Reset the edit</button></div>}</div>
        </div>
      </section>
      <section className="note"><div><p className="eyebrow">THE MORA NOTE</p><h2>Good finds should feel personal, not endless.</h2></div><button className="button light" onClick={unavailable}>Read the latest note <Icon name="arrow" size={18}/></button></section>
    </main>
    <footer><span>© 2026 Mora Market</span><button onClick={unavailable}>Delivery & returns</button><button onClick={unavailable}>Help</button><button onClick={unavailable}>Privacy</button></footer>
    {dialog && <Modal onClose={() => setDialog(false)} triggerRef={memberButton}/>} 
  </>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
