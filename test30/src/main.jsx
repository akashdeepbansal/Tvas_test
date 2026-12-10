const {useEffect, useId, useRef, useState} = React;

const unavailable = () => window.alert('This feature is under development.');
const slides = [
  {eyebrow:'NEW SEASON, EASY START', title:'A little lift for the everyday.', copy:'Small comforts, clever tools and fresh color for your home routine.', cta:'Browse the edit', tone:'sky', art:'lamp'},
  {eyebrow:'WEEKEND PROJECTS', title:'Make room for good ideas.', copy:'Bring the workbench home with dependable, well-designed essentials.', cta:'Explore workspace', tone:'amber', art:'desk'},
  {eyebrow:'MEMBERS’ PICKS', title:'Useful finds, thoughtfully chosen.', copy:'A rotating collection of popular pieces from independent makers.', cta:'See member picks', tone:'rose', art:'speaker'}
];
const departments = ['All departments', 'Home & living', 'Work & study', 'Travel', 'Wellness'];
const picks = [
  {name:'Arc task lamp', price:'₹2,490', tag:'Lighting', art:'lamp'},
  {name:'Orbit desk tray', price:'₹890', tag:'Organise', art:'tray'},
  {name:'Field notes set', price:'₹540', tag:'Stationery', art:'notes'}
];

function Icon({name, size=20}) { const paths={
  search:<><circle cx="10.7" cy="10.7" r="6"/><path d="m15.3 15.3 4.2 4.2"/></>,
  chevron:<path d="m8 10 4 4 4-4"/>,
  arrow:<path d="M5 12h13M14 7l5 5-5 5"/>,
  left:<path d="m14.5 5-7 7 7 7"/>, right:<path d="m9.5 5 7 7-7 7"/>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
  tune:<><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></>,
  bag:<><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
  pause:<><path d="M8 6v12M16 6v12"/></>, play:<path d="m9 6 10 6-10 6Z"/>
}; return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg> }

function Art({kind}) { return <div className={`art art-${kind}`} aria-hidden="true"><span/><i/><b/></div> }

function Combobox({value, onChange}) {
  const [open, setOpen] = useState(false); const [active, setActive] = useState(departments.indexOf(value)); const listId=useId(); const inputRef=useRef(null);
  const choose = item => {onChange(item); setOpen(false); inputRef.current?.focus();};
  const keyDown = e => { if(e.key==='ArrowDown'){e.preventDefault(); setOpen(true);setActive(x=>Math.min(departments.length-1,x+1));} if(e.key==='ArrowUp'){e.preventDefault();setOpen(true);setActive(x=>Math.max(0,x-1));} if(e.key==='Enter'&&open){e.preventDefault();choose(departments[active]);} if(e.key==='Escape')setOpen(false); };
  return <div className="combo"><label htmlFor="department">Department</label><div className="combo-input"><input id="department" ref={inputRef} role="combobox" aria-expanded={open} aria-controls={listId} aria-activedescendant={open?`${listId}-${active}`:undefined} value={value} readOnly onClick={()=>setOpen(x=>!x)} onKeyDown={keyDown}/><button type="button" aria-label="Show departments" aria-expanded={open} onClick={()=>setOpen(x=>!x)}><Icon name="chevron" size={18}/></button></div>{open&&<ul id={listId} role="listbox" aria-label="Departments">{departments.map((item,index)=><li id={`${listId}-${index}`} key={item} role="option" aria-selected={item===value} className={index===active?'active':''} onMouseDown={e=>e.preventDefault()} onClick={()=>choose(item)}>{item}</li>)}</ul>}</div>
}

function Preferences({onClose}) { const titleId=useId(); const [updates,setUpdates]=useState(true); const [stock,setStock]=useState(false); const closeRef=useRef(null); const trap=e=>{if(e.key!=='Tab')return;const focusable=[...e.currentTarget.querySelectorAll('button,input')];const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}; useEffect(()=>{closeRef.current?.focus(); const key=e=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[onClose]); return <div className="scrim" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={trap}><button ref={closeRef} type="button" className="icon-button close" aria-label="Close preferences" onClick={onClose}><Icon name="close"/></button><p className="eyebrow">YOUR MARKET</p><h2 id={titleId}>Fine-tune your discovery.</h2><p className="modal-copy">Choose what we should surface when this page is refreshed.</p><fieldset><legend>Notifications</legend><label className="check"><input type="checkbox" checked={updates} onChange={e=>setUpdates(e.target.checked)}/><span>Send me a weekly edit of new arrivals</span></label><label className="check"><input type="checkbox" checked={stock} onChange={e=>setStock(e.target.checked)}/><span>Tell me when saved finds are low in stock</span></label></fieldset><div className="modal-actions"><button className="secondary" type="button" onClick={onClose}>Cancel</button><button className="primary" type="button" onClick={onClose}>Save preferences</button></div></section></div> }

function App(){
 const [slide,setSlide]=useState(0), [paused,setPaused]=useState(false), [department,setDepartment]=useState(departments[0]), [filters,setFilters]=useState({new:true, pickup:false}), [dialog,setDialog]=useState(false), [notice,setNotice]=useState('');
 const current=slides[slide]; const go=next=>setSlide((next+slides.length)%slides.length);
 useEffect(()=>{if(paused)return;const id=setInterval(()=>go(slide+1),6000);return()=>clearInterval(id)},[slide,paused]);
 const toggleFilter = name => setFilters(f=>({...f,[name]:!f[name]}));
 const applyFilter=()=>setNotice(`${department}; ${filters.new?'new arrivals':''}${filters.new&&filters.pickup?' and ':''}${filters.pickup?'pickup today':''}${!filters.new&&!filters.pickup?'all available finds':''}.`);
 return <><a href="#content" className="skip">Skip to content</a><header><a className="brand" href="#top" aria-label="Morrow Market home">morrow<span>market</span></a><nav aria-label="Main"><button onClick={unavailable}>Discover</button><button onClick={unavailable}>Collections</button><button onClick={unavailable}>Our makers</button></nav><button className="header-action" onClick={()=>setDialog(true)}><Icon name="tune" size={18}/> Preferences</button><button className="bag" onClick={unavailable} aria-label="Bag, 0 items"><Icon name="bag"/></button></header>
 <main id="top"><section className="hero" aria-label={`Featured collections, slide ${slide+1} of ${slides.length}`} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}><div className={`hero-inner ${current.tone}`}><div className="hero-copy"><p className="eyebrow">{current.eyebrow}</p><h1>{current.title}</h1><p>{current.copy}</p><button className="light-button" onClick={unavailable}>{current.cta} <Icon name="arrow" size={18}/></button></div><Art kind={current.art}/></div><div className="carousel-tools"><button className="round" aria-label="Previous feature" onClick={()=>go(slide-1)}><Icon name="left"/></button><div className="dots" role="tablist" aria-label="Featured collections">{slides.map((item,index)=><button key={item.title} role="tab" aria-selected={index===slide} aria-label={`Show feature ${index+1}: ${item.title}`} onClick={()=>setSlide(index)} />)}</div><button className="round" aria-label="Next feature" onClick={()=>go(slide+1)}><Icon name="right"/></button><button className="pause" aria-pressed={paused} onClick={()=>setPaused(x=>!x)}>{paused?<><Icon name="play" size={16}/> Play</>:<><Icon name="pause" size={16}/> Pause</>}</button></div></section>
 <section id="content" className="discover" tabIndex="-1"><div className="section-head"><div><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h2>Considered for right now.</h2></div><button className="text-button" onClick={unavailable}>View all finds <Icon name="arrow" size={18}/></button></div><div className="finder"><div className="search"><Icon name="search"/><label className="sr-only" htmlFor="find-search">Search Morrow Market</label><input id="find-search" placeholder="Search products, makers and stories"/></div><Combobox value={department} onChange={setDepartment}/><div className="check-group"><p>Show me</p><label><input type="checkbox" checked={filters.new} onChange={()=>toggleFilter('new')}/><span>New arrivals</span></label><label><input type="checkbox" checked={filters.pickup} onChange={()=>toggleFilter('pickup')}/><span>Pickup today</span></label></div><button className="primary filter-button" onClick={applyFilter}>Update finds</button></div><p className="filter-status" role="status" aria-live="polite">{notice}</p><ul className="picks">{picks.map(item=><li className="pick" key={item.name}><Art kind={item.art}/><div><p>{item.tag}</p><h3>{item.name}</h3><strong>{item.price}</strong><button aria-label={`Add to bag ${item.name}`} onClick={unavailable}>Add to bag <Icon name="arrow" size={17}/></button></div></li>)}</ul></section></main>{dialog&&<Preferences onClose={()=>setDialog(false)}/>}</>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
