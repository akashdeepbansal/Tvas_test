const { useMemo, useState } = React;

const unavailable = () => window.alert('This feature is under development.');

function Icon({ name, size = 20 }) {
  const shapes = {
    search: <><circle cx="10.7" cy="10.7" r="6.3"/><path d="m16 16 4.2 4.2"/></>,
    pin: <><path d="M12 21s6-5.18 6-11A6 6 0 0 0 6 10c0 5.82 6 11 6 11Z"/><circle cx="12" cy="10" r="2"/></>,
    bag: <><path d="M5 8.5h14l-1 11H6l-1-11Z"/><path d="M8.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5"/></>,
    arrow: <path d="M4 12h15m-5.5-5.5L19 12l-5.5 5.5"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    bookmark: <path d="M6.5 4.5h11v16l-5.5-3.6-5.5 3.6v-16Z"/>,
    chevron: <path d="m8 10 4 4 4-4"/>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>;
}

const edits = [
  { id: 'desk', tag: 'WORKDAY EASE', title: 'The calm desk reset', note: 'Small tools with a big effect on your 9-to-5.', style: 'desk', tint: 'violet' },
  { id: 'kitchen', tag: 'GATHER WELL', title: 'A kitchen that lingers', note: 'Useful pieces for the third cup and the long conversation.', style: 'kitchen', tint: 'clay' },
  { id: 'weekend', tag: 'OFF THE CLOCK', title: 'The carry-light weekend', note: 'Practical companions for a no-plan kind of Saturday.', style: 'weekend', tint: 'moss' }
];

const feed = [
  { id: 1, collection: 'The Daily Upgrade', title: 'Three things that make the commute feel less rushed.', meta: '8 finds · updated today', art: 'commute', saved: 246 },
  { id: 2, collection: 'Home, Slowly', title: 'The counter-top objects worth leaving out.', meta: '12 finds · updated yesterday', art: 'home', saved: 184 },
  { id: 3, collection: 'Made Nearby', title: 'Good-looking basics from independent Indian studios.', meta: '16 finds · updated Friday', art: 'studio', saved: 391 },
  { id: 4, collection: 'Weekend Reading', title: 'A softer edit for the next two unplanned days.', meta: '9 finds · updated Thursday', art: 'reading', saved: 128 }
];

function Art({ kind, large = false }) { return <div className={`art ${kind} ${large ? 'large' : ''}`} aria-hidden="true"><i/><b/><em/></div>; }

function App() {
  const [activeEdit, setActiveEdit] = useState('desk');
  const [saved, setSaved] = useState([]);
  const [sort, setSort] = useState('Fresh first');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const current = edits.find(edit => edit.id === activeEdit);
  const items = useMemo(() => {
    const matching = feed.filter(item => item.title.toLowerCase().includes(query.toLowerCase()) || item.collection.toLowerCase().includes(query.toLowerCase()));
    return sort === 'Most saved' ? [...matching].sort((a, b) => b.saved - a.saved) : matching;
  }, [query, sort]);
  const toggleSave = id => {
    setSaved(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
    setToast(saved.includes(id) ? 'Removed from your saved list.' : 'Saved to your list.');
    window.setTimeout(() => setToast(''), 2400);
  };
  const submitSearch = event => { event.preventDefault(); if (!query.trim()) unavailable(); };
  return <>
    <a className="skip" href="#discover">Skip to main content</a>
    <header className="header">
      <div className="utility"><button onClick={unavailable}><Icon name="pin" size={16}/>Deliver to India</button><span>Curated everyday finds, from here and beyond.</span><button onClick={unavailable}>Help</button></div>
      <div className="masthead">
        <a className="brand" href="#top" aria-label="Orin Finds home">orin<span>finds</span></a>
        <form className="search" role="search" onSubmit={submitSearch}><label className="sr-only" htmlFor="site-search">Search discoveries</label><input id="site-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search the daily edit"/><button aria-label="Search discoveries" type="submit"><Icon name="search"/></button></form>
        <div className="account"><button onClick={unavailable}>Hello, guest<br/><strong>Account & lists</strong></button><button className="bag" onClick={unavailable} aria-label="View shopping bag"><Icon name="bag"/><span>0</span></button></div>
      </div>
      <nav className="nav" aria-label="Primary"><button onClick={unavailable}>Shop all</button><a href="#discover">Today's edit</a><button onClick={unavailable}>Gifts under ₹1,500</button><button onClick={unavailable}>Indian makers</button><button onClick={unavailable}>The journal</button><button onClick={unavailable}>Deals worth knowing</button></nav>
    </header>
    <main id="top">
      <section className={`hero ${current.tint}`} aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow">CURATED FOR THE IN-BETWEEN</p><h1 id="hero-title">{current.title}</h1><p>{current.note}</p><button className="primary" onClick={unavailable}>Explore the edit <Icon name="arrow"/></button><div className="edition-tabs"><p className="sr-only">Choose a featured edit</p>{edits.map(edit => <button key={edit.id} className={edit.id === activeEdit ? 'selected' : ''} aria-pressed={edit.id === activeEdit} onClick={() => setActiveEdit(edit.id)}><span>{edit.tag}</span>{edit.title}</button>)}</div></div>
        <div className="hero-art" role="img" aria-label={`Abstract still life representing ${current.title}`}><Art kind={current.style} large/></div>
      </section>
      <section className="why" aria-label="Why shop Orin Finds"><div><strong>Thoughtful, not endless</strong><span>Each edit starts with a point of view.</span></div><div><strong>Prices in plain sight</strong><span>No maze of surprise fees at checkout.</span></div><div><strong>Independent voices</strong><span>Room for makers alongside familiar names.</span></div></section>
      <section className="discover" id="discover" aria-labelledby="discover-title">
        <div className="section-intro"><div><p className="eyebrow">THE DISCOVERY FEED</p><h2 id="discover-title">Find your next favourite<br/>thing to recommend.</h2></div><p>Small, changing collections for people who prefer a good find to a long scroll.</p></div>
        <div className="feed-toolbar"><p id="feed-count" role="status">{items.length} stories in your feed</p><label>Order by <select value={sort} onChange={event => setSort(event.target.value)} aria-describedby="feed-count"><option>Fresh first</option><option>Most saved</option></select><Icon name="chevron" size={16}/></label></div>
        <div className="content-grid"><ul className="feed" aria-label="Discovery stories" aria-live="polite">{items.map(item => <li key={item.id}><article className="story"><Art kind={item.art}/><div className="story-copy"><p className="story-tag">{item.collection}</p><h3>{item.title}</h3><p className="story-meta">{item.meta}</p><button className="story-link" aria-label={`Open collection ${item.title}`} onClick={unavailable}>Open collection <Icon name="arrow" size={17}/></button></div><button className={`save ${saved.includes(item.id) ? 'is-saved' : ''}`} aria-label={`Save ${item.collection}`} aria-pressed={saved.includes(item.id)} onClick={() => toggleSave(item.id)}><Icon name="bookmark" size={18}/></button></article></li>)}{items.length === 0 && <li className="empty"><h3>No edits match that search.</h3><p>Try a broader phrase, or clear the search to see all of today’s stories.</p><button onClick={() => setQuery('')}>Clear search</button></li>}</ul>
          <aside className="aside" aria-labelledby="aside-title"><p className="eyebrow">A QUICK DETOUR</p><h2 id="aside-title">Need a gift<br/>without the guesswork?</h2><p>Start with how they spend a Sunday. We’ll take it from there.</p><button className="outline" onClick={unavailable}>See the gift guide <Icon name="arrow" size={17}/></button><div className="aside-note"><span>THIS WEEK</span><strong>28 new finds,<br/>all worth a look.</strong></div></aside>
        </div>
      </section>
    </main>
    <footer><div className="footer-brand"><a className="brand" href="#top">orin<span>finds</span></a><p>For the useful, the beautiful, and the everyday in between.</p></div><div><h2>Explore</h2><button onClick={unavailable}>Today's edit</button><button onClick={unavailable}>Indian makers</button><button onClick={unavailable}>Gift guide</button></div><div><h2>About</h2><button onClick={unavailable}>Our approach</button><button onClick={unavailable}>Customer care</button><button onClick={unavailable}>Delivery & returns</button></div><div><h2>Keep in touch</h2><p>One considered email, every Sunday.</p><button className="footer-cta" onClick={unavailable}>Join the list <Icon name="plus" size={16}/></button></div></footer>
    <div className="legal"><span>© 2026 Orin Finds</span><button onClick={unavailable}>Privacy</button><button onClick={unavailable}>Terms</button></div>
    <div className="toast" role="status">{toast && <span>{toast}</span>}</div>
  </>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
