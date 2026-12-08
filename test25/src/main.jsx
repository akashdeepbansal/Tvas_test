const { useMemo, useState } = React;

const unavailable = () => window.alert('This feature is under development.');

function Icon({name, size=20}) {
  const paths = {
    pin:<><path d="M12 21s6-5 6-11a6 6 0 1 0-12 0c0 6 6 11 6 11Z"/><circle cx="12" cy="10" r="2"/></>,
    bag:<><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/></>,
    arrow:<path d="M4 12h15m-5-5 5 5-5 5"/>,
    minus:<path d="M5 12h14"/>, plus:<path d="M12 5v14M5 12h14"/>, check:<path d="m5 12 4 4L19 6"/>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const variants = {
  charcoal: {name:'Night trail', swatch:'#23313a', extra:0},
  clay: {name:'Clay route', swatch:'#b8613f', extra:100},
  moss: {name:'Moss hour', swatch:'#557050', extra:150}
};
const carryOptions = [
  {id:'commute', label:'Everyday commute', detail:'Laptop, bottle, a little breathing room', extra:0},
  {id:'weekend', label:'Weekend roam', detail:'Room for layers and an unplanned stop', extra:250},
  {id:'studio', label:'Studio carry', detail:'Organized pockets for tools and cables', extra:400}
];

function ProductArt({colour}) { return <div className="pack-art" aria-hidden="true" style={{'--pack':variants[colour].swatch}}><span/><i/><b/><em/></div>; }

function App() {
  const [carry, setCarry] = useState('commute');
  const [colour, setColour] = useState('charcoal');
  const [capacity, setCapacity] = useState(20);
  const [range, setRange] = useState([2, 5]);
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState(0);
  const selectedCarry = carryOptions.find(option => option.id === carry);
  const price = 3290 + variants[colour].extra + selectedCarry.extra + (capacity - 20) * 35 + (range[1] - range[0]) * 90;
  const delivery = `${range[0]}–${range[1]} working days`;
  const setRangeValue = (side, raw) => {
    const value = Number(raw);
    setRange(current => side === 0 ? [Math.min(value, current[1] - 1), current[1]] : [current[0], Math.max(value, current[0] + 1)]);
  };
  const safeQuantity = value => setQuantity(Math.max(1, Math.min(9, Number.isFinite(value) ? value : 1)));
  const addToCart = () => setCart(current => current + quantity);
  return <>
    <a className="skip" href="#builder">Skip to pack builder</a>
    <header>
      <div className="utility"><button onClick={unavailable}><Icon name="pin" size={15}/>Deliver to India</button><span>Designed for the everyday miles.</span><button onClick={unavailable}>Help centre</button></div>
      <div className="masthead"><a className="brand" href="#top">fieldday<span>supply co.</span></a><nav aria-label="Primary"><button onClick={unavailable}>New arrivals</button><button onClick={unavailable}>Carry systems</button><button onClick={unavailable}>Journal</button></nav><button className="cart" onClick={unavailable} aria-label={`Shopping bag, ${cart} items`}><Icon name="bag"/><b>{cart}</b></button></div>
    </header>
    <main id="top">
      <section className="intro"><p className="eyebrow">FIELD NOTES / 25</p><h1>Make a pack<br/><em>of your own.</em></h1><p>Start with a quiet, capable base. Tune it for your route, your gear and the way your day actually unfolds.</p><a className="jump" href="#builder">Build your carry <Icon name="arrow"/></a></section>
      <section className="builder" id="builder" aria-labelledby="builder-title">
        <div className="product-stage"><div className="stage-note"><span>01</span><p>THE PATHFINDER PACK</p><strong>One bag. Many versions<br/>of a good day.</strong></div><ProductArt colour={colour}/><div className="stage-badge"><span>FROM</span><strong>₹{price.toLocaleString('en-IN')}</strong><small>incl. taxes</small></div></div>
        <div className="configurator"><p className="eyebrow">CONFIGURE YOURS</p><h2 id="builder-title">The Pathfinder pack</h2><p className="description">Water-resistant canvas, a soft laptop sleeve and modular storage that flexes without fuss.</p>
          <fieldset className="choice-group"><legend><span>01</span> What does your carry look like?</legend><div className="radio-grid">{carryOptions.map(option => <label className={`radio-card ${carry === option.id ? 'is-selected' : ''}`} key={option.id}><input type="radio" name="carry" value={option.id} checked={carry === option.id} onChange={() => setCarry(option.id)}/><span className="radio-mark"/><strong>{option.label}</strong><small>{option.detail}</small><b>{option.extra ? `+₹${option.extra}` : 'Included'}</b></label>)}</div></fieldset>
          <section className="control-section" aria-labelledby="capacity-label"><div className="control-head"><label id="capacity-label" htmlFor="capacity">02 <span>Capacity</span></label><output htmlFor="capacity">{capacity} L</output></div><input id="capacity" type="range" min="16" max="30" step="1" value={capacity} onChange={event => setCapacity(Number(event.target.value))} aria-describedby="capacity-help"/><div className="range-scale"><span>16 L<br/><small>light day</small></span><span>30 L<br/><small>long haul</small></span></div><p id="capacity-help" className="help">The roll-top expands to meet the capacity you set.</p></section>
          <section className="control-section" aria-labelledby="arrival-label"><div className="control-head"><span id="arrival-label">03 <strong>Choose your delivery window</strong></span><output>{delivery}</output></div><div className="dual-range"><div className="range-fill" style={{left:`${(range[0]-1)/6*100}%`, right:`${100-(range[1]-1)/6*100}%`}}/><input type="range" min="1" max="7" value={range[0]} onChange={event => setRangeValue(0,event.target.value)} aria-label="Earliest delivery day" aria-describedby="arrival-help"/><input type="range" min="1" max="7" value={range[1]} onChange={event => setRangeValue(1,event.target.value)} aria-label="Latest delivery day" aria-describedby="arrival-help"/></div><div className="range-scale"><span>1 day<br/><small>soon</small></span><span>7 days<br/><small>relaxed</small></span></div><p id="arrival-help" className="help">Use either handle with your keyboard or pointer. The window always remains at least one day wide.</p></section>
          <section className="finish" aria-labelledby="colour-label"><div><span id="colour-label">04 <strong>Pick a canvas tone</strong></span><p><b>{variants[colour].name}</b> · durable waxed canvas</p></div><div className="swatches" role="radiogroup" aria-labelledby="colour-label">{Object.entries(variants).map(([id, variant]) => <label key={id} className={colour === id ? 'picked' : ''}><input type="radio" name="colour" checked={colour === id} onChange={() => setColour(id)}/><span style={{background:variant.swatch}}/><em>{variant.name}</em></label>)}</div></section>
          <div className="purchase"><div className="quantity"><label htmlFor="quantity">Quantity</label><button aria-label="Decrease quantity" onClick={() => safeQuantity(quantity - 1)} disabled={quantity <= 1}><Icon name="minus" size={16}/></button><input id="quantity" type="number" min="1" max="9" step="1" value={quantity} onChange={event => safeQuantity(event.target.valueAsNumber)} aria-label="Quantity"/><button aria-label="Increase quantity" onClick={() => safeQuantity(quantity + 1)} disabled={quantity >= 9}><Icon name="plus" size={16}/></button></div><button className="add" onClick={addToCart}>Add {quantity} to bag <Icon name="arrow"/></button></div>
          <p className="summary" role="status"><Icon name="check" size={17}/> {selectedCarry.label} · {capacity} L · {variants[colour].name} · arrives in {delivery}</p>
        </div>
      </section>
      <section className="details"><div><p className="eyebrow">BUILT FOR THE TURNING POINTS</p><h2>A small system<br/>for going further.</h2></div><ul className="benefits"><li><b>01</b><h3>Easy in, easy out.</h3><p>One-hand magnetic closure and a side zip give you the item you need, before the light changes.</p></li><li><b>02</b><h3>Weather stays outside.</h3><p>Waxed canvas and a rain-proof base keep the day’s essentials comfortably dry.</p></li><li><b>03</b><h3>Made to be repaired.</h3><p>Replaceable parts keep a trusted carry in rotation for many more routes.</p></li></ul></section>
    </main>
    <footer><span>© 2026 Fieldday Supply Co.</span><button onClick={unavailable}>Shipping & returns</button><button onClick={unavailable}>Care guide</button><button onClick={unavailable}>Privacy</button></footer>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
