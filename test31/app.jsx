const { useMemo, useState } = React;
const unavailable = () => window.alert('This feature is under development.');

const products = [
  { id: 1, tag: 'Home rituals', name: 'Pebble-glaze pourer', maker: 'Silt Studio · Pune', price: '₹1,280', hue: 'clay' },
  { id: 2, tag: 'Small discoveries', name: 'Pocket field journal', maker: 'Northbound Paper · Kochi', price: '₹420', hue: 'moss' },
  { id: 3, tag: 'Objects with a story', name: 'Woven market basket', maker: 'Saanjh Collective · Jaipur', price: '₹1,650', hue: 'sun' },
  { id: 4, tag: 'Everyday utility', name: 'Indigo kitchen cloths', maker: 'Nadi Works · Bhuj', price: '₹780', hue: 'indigo' },
  { id: 5, tag: 'Home rituals', name: 'Cedar incense holder', maker: 'Raga Atelier · Bengaluru', price: '₹540', hue: 'cedar' },
  { id: 6, tag: 'Small discoveries', name: 'Brass bookmark pair', maker: 'Monsoon Press · Delhi', price: '₹390', hue: 'brass' }
];
const stories = [
  ['Fresh from the table', 'A small-batch pantry collection, chosen for slow breakfasts and late lunches.'],
  ['Meet the makers', 'Four workshops keeping material knowledge in everyday circulation.'],
  ['The local edit', 'Useful objects found within a train ride of home.']
];
function Icon({ name, size = 19 }) {
  const parts = { search:<><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></>, heart:<path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.4 1-1a5.5 5.5 0 0 0 0-7.8Z"/>, bag:<><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>, arrow:<path d="M5 12h14M13 6l6 6-6 6"/>, chevron:<path d="m8 10 4 4 4-4"/>, leaf:<><path d="M20 4C10 4 4 9 4 18c8 0 15-4 16-14Z"/><path d="M4 18c3-4 7-7 12-10"/></>, close:<><path d="m6 6 12 12M18 6 6 18"/></> };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{parts[name]}</svg>;
}
function App() {
  const [query, setQuery] = useState(''); const [faves, setFaves] = useState([]); const [story, setStory] = useState(0); const [notice, setNotice] = useState('');
  const shown = useMemo(() => products.filter(p => `${p.name} ${p.maker} ${p.tag}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const toggleFav = id => { setFaves(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]); setNotice(faves.includes(id) ? 'Removed from your saved objects.' : 'Saved to your objects.'); };
  const nextStory = () => setStory(x => (x + 1) % stories.length);
  return <>
    <a className="skip" href="#main">Skip to main content</a>
    <div className="announcement"><span>Free delivery above ₹1,500 within India</span><button onClick={unavailable}>Learn about our packaging <Icon name="arrow" size={15}/></button></div>
    <header className="header">
      <a className="brand" href="#top" aria-label="Hearth and Field home"><span>Hearth</span><i>&amp;</i> Field</a>
      <nav aria-label="Primary"><ul><li><a href="#shop">Shop</a></li><li><a href="#journal">Journal</a></li><li><a href="#makers">Makers</a></li></ul></nav>
      <div className="header-actions"><button className="icon-button" aria-label="Search catalogue" onClick={() => document.getElementById('catalogue-search').focus()}><Icon name="search"/></button><button className="icon-button" aria-label={`Saved objects, ${faves.length}`} onClick={() => setNotice(faves.length ? `${faves.length} saved object${faves.length > 1 ? 's' : ''}.` : 'No saved objects yet.')}><Icon name="heart"/><b>{faves.length || ''}</b></button><button className="bag" onClick={unavailable}><Icon name="bag"/> Bag <span>0</span></button></div>
    </header>
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">THE WEEKEND MARKET</p><h1 id="hero-title">Useful things,<br/><em>beautifully kept.</em></h1><p>Objects for an unhurried home, made in considered batches by independent hands across India.</p><a className="button" href="#shop">Explore the edit <Icon name="arrow" size={18}/></a></div><div className="hero-art" role="img" aria-label="Abstract illustration of a ceramic vase, leafy branch and woven textile"><div className="sun-disc"></div><div className="vase"></div><div className="stem s1"></div><div className="stem s2"></div><div className="leaf l1"></div><div className="leaf l2"></div><div className="cloth"></div></div></section>
      <section className="content-wrap" id="shop"><div className="content-header"><div><p className="eyebrow">CURATED THIS WEEK</p><h2>Made for the daily<br/>and the memorable.</h2></div><div className="search-box"><label htmlFor="catalogue-search">Find an object</label><div><Icon name="search"/><input id="catalogue-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try “journal” or “home”" /></div></div></div>
        <div className="market-layout"><section className="catalogue" aria-label="Curated objects"><div className="category-row"><button className="category active" onClick={() => setQuery('')}>All objects</button><button className="category" onClick={() => setQuery('Home rituals')}>Home rituals</button><button className="category" onClick={() => setQuery('Small discoveries')}>Small discoveries</button></div><ul className="product-grid">{shown.map(product => <li key={product.id}><article className="product"><div className={`product-art ${product.hue}`} aria-hidden="true"><span></span><small>{product.tag}</small></div><div className="product-info"><div><p>{product.maker}</p><h3>{product.name}</h3><strong>{product.price}</strong></div><button className={`save ${faves.includes(product.id) ? 'saved' : ''}`} aria-pressed={faves.includes(product.id)} aria-label={`${faves.includes(product.id) ? 'Remove' : 'Save'} ${product.name}`} onClick={() => toggleFav(product.id)}><Icon name="heart" size={18}/></button></div></article></li>)}</ul>{!shown.length && <div className="empty"><p>No objects match that search.</p><button onClick={() => setQuery('')}>Clear search</button></div>}</section>
          <aside className="side-feed" aria-label="Marketplace stories"><p className="eyebrow">FROM THE FIELD</p><div className="story-art"><span className={`scene scene-${story}`}></span><b>{String(story + 1).padStart(2, '0')} / 03</b></div><h2>{stories[story][0]}</h2><p>{stories[story][1]}</p><div className="story-actions"><a href="#journal">Read the story <Icon name="arrow" size={17}/></a><button onClick={nextStory}>Next story <Icon name="arrow" size={17}/></button></div><div className="maker-note" id="makers"><Icon name="leaf"/><div><strong>Know your object</strong><p>Every listing traces its studio, material, and care story.</p></div></div></aside></div>
      </section>
      <section className="journal" id="journal"><p className="eyebrow">THE HEARTH JOURNAL</p><h2>Notes on keeping, sharing,<br/>and paying attention.</h2><button onClick={unavailable}>Browse all notes <Icon name="arrow" size={18}/></button></section>
    </main>
    <footer><div className="footer-brand"><a className="brand" href="#top"><span>Hearth</span><i>&amp;</i> Field</a><p>A slower marketplace for the life around you.</p></div><div><strong>Explore</strong><a href="#shop">Shop the edit</a><a href="#journal">The journal</a></div><div><strong>Help</strong><button onClick={unavailable}>Delivery &amp; returns</button><button onClick={unavailable}>Contact us</button></div><form onSubmit={e => { e.preventDefault(); setNotice('Thanks — you’re on the field notes list.'); }}><label htmlFor="email">Field notes, once a month.</label><div><input id="email" type="email" autoComplete="email" required placeholder="Your email address"/><button aria-label="Join the field notes list"><Icon name="arrow"/></button></div></form></footer>
    <div className="toast" role="status">{notice && <><span>{notice}</span><button aria-label="Dismiss message" onClick={() => { setNotice(''); requestAnimationFrame(() => document.getElementById('catalogue-search')?.focus()); }}><Icon name="close" size={16}/></button></>}</div>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
