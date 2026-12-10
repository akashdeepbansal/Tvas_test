const { useState } = React;

const unavailable = () => window.alert('This feature is under development.');

function Icon({ name, size = 18 }) {
  const paths = {
    bolt: <path d="m13.2 2-9 12h6.6L10.8 22l9-12h-6.6L13.2 2Z" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 22h4" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.6 2.6 0 1 1 4.5 1.8c-1.2 1.1-2 1.5-2 3.2" /><path d="M12 17.4h.01" /></>,
    check: <path d="m5 12 4.2 4.2L19 6.8" />
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function App() {
  const [delivery, setDelivery] = useState('Today');
  const [rating, setRating] = useState(4);
  const [range, setRange] = useState([900, 3200]);
  const [quantity, setQuantity] = useState(2);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState('Ready to refine 128 local picks.');
  const max = 5000;
  const lowPct = (range[0] / max) * 100;
  const highPct = (range[1] / max) * 100;
  const changeLow = value => setRange(([_, high]) => [Math.min(Number(value), high - 100), high]);
  const changeHigh = value => setRange(([low]) => [low, Math.max(Number(value), low + 100)]);
  const save = () => { setSaved(true); setNotice('Filter preferences saved for this visit.'); };

  return <>
    <a className="skip" href="#controls">Skip to controls</a>
    <header>
      <a className="brand" href="#top" aria-label="Marketlane home"><span className="brand-mark"><Icon name="bolt" size={17} /></span>marketlane</a>
      <button className="location" type="button" onClick={unavailable}>Deliver to Lakeview <Icon name="chevron" size={15} /></button>
      <nav aria-label="Marketplace"><button type="button" onClick={unavailable}>Browse</button><button type="button" onClick={unavailable}>Deals</button><button type="button" onClick={unavailable}>Orders</button></nav>
      <button className="icon-button" type="button" aria-label="Notifications" onClick={unavailable}><Icon name="bell" /></button>
      <button className="cart" type="button" onClick={unavailable}><Icon name="bag" /> Cart <span>2</span></button>
    </header>
    <main id="top">
      <div className="breadcrumbs">Home <span>/</span> Fresh finds <span>/</span> Filter workshop</div>
      <section className="intro" aria-labelledby="page-title">
        <div><p className="eyebrow">LOCAL PICKS · UPDATED NOW</p><h1 id="page-title">Make your aisle yours.</h1><p>Fine-tune how Marketlane surfaces daily favourites. Every control below works with your keyboard, too.</p></div>
        <button className="help" type="button" onClick={unavailable}><Icon name="help" /> Need a hand?</button>
      </section>
      <section id="controls" className="layout" aria-label="Shopping preference controls">
        <article className="control-card delivery-card">
          <div className="card-title"><span className="step">01</span><div><h2>When should it arrive?</h2><p>Choose the delivery window that suits your day.</p></div></div>
          <fieldset className="radio-group"><legend>Delivery window</legend>{['Today', 'Tomorrow', 'This weekend'].map((option, index) => <label className={`radio-option ${delivery === option ? 'selected' : ''}`} key={option}><input type="radio" name="delivery" value={option} checked={delivery === option} onChange={() => { setDelivery(option); setNotice(`${option} delivery selected.`); }} /><span className="radio-copy"><b>{option}</b><small>{index === 0 ? 'Order within 42 min' : index === 1 ? '8:00 AM — 12:00 PM' : 'Saturday or Sunday'}</small></span><span className="choice-note">{index === 0 ? 'Fastest' : index === 1 ? 'Popular' : 'Flexible'}</span></label>)}</fieldset>
        </article>
        <article className="control-card rating-card">
          <div className="card-title"><span className="step">02</span><div><h2>How well-loved?</h2><p>Set the lowest community score you want to see.</p></div></div>
          <div className="rating-readout"><strong>{rating.toFixed(1)}</strong><span aria-hidden="true">★</span><p>and up</p></div>
          <label className="sr-only" htmlFor="rating">Minimum customer rating</label><input id="rating" className="single-slider" type="range" min="1" max="5" step="0.5" value={rating} onChange={event => { setRating(Number(event.target.value)); setNotice(`Showing products rated ${event.target.value} and higher.`); }} style={{ '--value': `${((rating - 1) / 4) * 100}%` }} /><div className="slider-labels" aria-hidden="true"><span>1.0</span><span>3.0</span><span>5.0</span></div>
        </article>
        <article className="control-card price-card">
          <div className="card-title"><span className="step">03</span><div><h2>Keep it in range</h2><p>Drag either handle, or use the arrow keys for exact control.</p></div></div>
          <div className="price-values"><output htmlFor="min-price">₹{range[0].toLocaleString('en-IN')}</output><span>to</span><output htmlFor="max-price">₹{range[1].toLocaleString('en-IN')}</output></div>
          <div className="multi-slider" style={{ '--low': `${lowPct}%`, '--high': `${highPct}%` }}><div className="range-track" aria-hidden="true" /><input id="min-price" aria-label="Minimum price" type="range" min="0" max={max - 100} step="100" value={range[0]} onChange={event => { changeLow(event.target.value); setNotice('Minimum price updated.'); }} /><input id="max-price" aria-label="Maximum price" type="range" min="100" max={max} step="100" value={range[1]} onChange={event => { changeHigh(event.target.value); setNotice('Maximum price updated.'); }} /></div>
          <div className="slider-labels"><span>₹0</span><span>₹2,500</span><span>₹5,000+</span></div>
          <div className="price-editors"><label>Minimum <input type="number" min="0" max={range[1] - 100} step="100" value={range[0]} onChange={event => changeLow(event.target.value)} /></label><label>Maximum <input type="number" min={range[0] + 100} max={max} step="100" value={range[1]} onChange={event => changeHigh(event.target.value)} /></label></div>
        </article>
        <article className="control-card quantity-card">
          <div className="card-title"><span className="step">04</span><div><h2>How many, roughly?</h2><p>Use a number field with built-in stepper controls.</p></div></div>
          <div className="quantity-row"><label htmlFor="quantity">Typical basket size</label><div className="spinbox"><input id="quantity" type="number" role="spinbutton" min="1" max="24" step="1" value={quantity} onChange={event => { const next = Math.max(1, Math.min(24, Number(event.target.value) || 1)); setQuantity(next); setNotice(`Typical basket size set to ${next} items.`); }} /><span>items</span></div></div><p className="helper">From 1 to 24 items. You can type a value or use the native up/down controls.</p>
        </article>
      </section>
      <section className="summary" aria-labelledby="summary-title"><div><p className="eyebrow">YOUR CURRENT SHORTLIST</p><h2 id="summary-title">{delivery} · {rating.toFixed(1)}+ rated · ₹{range[0].toLocaleString('en-IN')}–₹{range[1].toLocaleString('en-IN')}</h2><p>Typical basket: {quantity} {quantity === 1 ? 'item' : 'items'}.</p></div><button className={`save ${saved ? 'saved' : ''}`} type="button" onClick={save}>{saved ? <><Icon name="check" /> Saved</> : 'Save these preferences'}</button></section>
      <p className="status" aria-live="polite">{notice}</p>
    </main>
  </>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
