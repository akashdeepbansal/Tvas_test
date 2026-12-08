const { useEffect, useRef, useState } = React;

const unavailable = () => window.alert('This feature is under development.');

function Icon({ name, size = 20 }) {
  const icons = {
    search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    arrow: <><path d="M5 12h14"/><path d="m14 6 6 6-6 6"/></>,
    box: <><path d="m4 8 8-4 8 4v9l-8 4-8-4V8Z"/><path d="m4 8 8 4 8-4M12 12v9"/></>,
    return: <><path d="M8 7 4 11l4 4"/><path d="M4 11h10a5 5 0 0 1 0 10h-2"/></>,
    shield: <><path d="M12 3 19 6v5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></>,
    chat: <><path d="M20 11.2a7.5 7.5 0 0 1-8 7.5 8.8 8.8 0 0 1-3.6-.8L4 19l1.3-3.7A7.3 7.3 0 0 1 4 11.2a7.5 7.5 0 0 1 8-7.5 7.5 7.5 0 0 1 8 7.5Z"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    alert: <><path d="M12 3 22 20H2L12 3Z"/><path d="M12 9v4M12 17h.01"/></>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

function Modal({ type, onClose, children, acknowledgeOnly = false }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  useEffect(() => { closeRef.current?.focus(); }, []);
  const keys = event => {
    if (event.key === 'Escape' && !acknowledgeOnly) onClose();
    if (event.key !== 'Tab') return;
    const focusable = [...dialogRef.current.querySelectorAll('button:not([disabled]), [href], input:not([disabled])')];
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };
  return <div className="modal-layer" onMouseDown={e => e.target === e.currentTarget && !acknowledgeOnly && onClose()}>
    <section className={`modal ${type}`} ref={dialogRef} role={acknowledgeOnly ? "alertdialog" : "dialog"} aria-modal="true" aria-labelledby={`${type}-title`} onKeyDown={keys}>
      {!acknowledgeOnly && <button className="modal-close" ref={closeRef} onClick={onClose} aria-label="Close dialog"><Icon name="close"/></button>}
      {acknowledgeOnly && <span ref={closeRef} tabIndex="-1" className="sr-only">Return eligibility notice</span>}
      {children}
    </section>
  </div>;
}

const topics = [
  ['Where is my order?', 'If your parcel has shipped, the delivery timeline is on your order page. Tracking updates can take up to 24 hours to appear after dispatch.'],
  ['How do I start a return?', 'Eligible items can be returned from your order details page within 10 days of delivery. Keep the original packaging handy.'],
  ['Why was my payment reversed?', 'A reversed payment means your bank did not complete the authorisation. Your bank normally releases the amount within 3–5 business days.'],
  ['Can I change my delivery address?', 'Before an order is packed, you can request an address update from order details. Once packed, the original delivery address applies.']
];

function App() {
  const [open, setOpen] = useState(0);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState(true);
  const [dialog, setDialog] = useState(null);
  const dialogTrigger = useRef(null);
  const titleRef = useRef(null);
  const openDialog = (type, trigger) => { dialogTrigger.current = trigger; setDialog(type); };
  const closeDialog = () => { setDialog(null); requestAnimationFrame(() => dialogTrigger.current?.focus()); };
  const dismissNotice = () => { setNotice(false); requestAnimationFrame(() => titleRef.current?.focus()); };
  const [message, setMessage] = useState('');
  const live = text => { setMessage(text); window.setTimeout(() => setMessage(''), 4000); };
  const search = e => { e.preventDefault(); if (!query.trim()) return live('Type a question or order number to start a search.'); unavailable(); };
  return <>
    <a className="skip-link" href="#support-main">Skip to main content</a>
    <header className="header">
      <a className="brand" href="#top" aria-label="Orbito marketplace home">orbito<span>.</span></a>
      <nav aria-label="Support"><button onClick={unavailable}>Your orders</button><button onClick={unavailable}>Account</button><button onClick={unavailable}>Marketplace</button></nav>
      <button className="help-button" onClick={e => openDialog('message', e.currentTarget)}><Icon name="chat" size={18}/> Contact support</button>
    </header>
    <main id="support-main" tabIndex="-1">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="#top">Home</a></li><li aria-hidden="true">/</li><li aria-current="page">Help centre</li></ol></nav>
        <div className="inline-alert" role="status" aria-atomic="true">{notice && <><Icon name="info"/><div><strong>Holiday delivery update</strong><p>Some regions may need an extra business day. We’ll keep your order timeline current.</p></div><button onClick={dismissNotice} aria-label="Dismiss holiday delivery update"><Icon name="close" size={18}/></button></>}</div>
        <section className="hero" id="top" aria-labelledby="page-title">
          <p className="eyebrow">ORBITO HELP CENTRE</p><h1 id="page-title" ref={titleRef} tabIndex="-1">Help that moves<br/>at your pace.</h1><p className="intro">Find an answer, check an order, or get connected with the right person.</p>
          <form className="search-box" onSubmit={search} role="search"><label htmlFor="support-search">What can we help with?</label><div><Icon name="search"/><input id="support-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search orders, returns, payments…"/><button type="submit">Search</button></div></form>
        </section>
        <p className="live" role="status" aria-live="polite">{message}</p>
        <section className="action-grid" aria-label="Popular support tasks">
          <button className="task violet" onClick={unavailable}><Icon name="box" size={25}/><span><strong>Track an order</strong><small>Get the latest delivery update</small></span><Icon name="arrow"/></button>
          <button className="task mint" onClick={e => openDialog('alert', e.currentTarget)}><Icon name="return" size={25}/><span><strong>Start a return</strong><small>Review eligibility first</small></span><Icon name="arrow"/></button>
          <button className="task amber" onClick={unavailable}><Icon name="shield" size={25}/><span><strong>Payment help</strong><small>Charges, refunds and safety</small></span><Icon name="arrow"/></button>
        </section>
        <section className="answers" aria-labelledby="answers-title"><div className="section-label"><p className="eyebrow">POPULAR ANSWERS</p><h2 id="answers-title">A good place to begin.</h2></div>
          <div className="accordion">{topics.map(([title, text], index) => <article key={title}><h3><button onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index} aria-controls={`answer-${index}`} id={`question-${index}`}><span>{title}</span><Icon name="chevron"/></button></h3><div id={`answer-${index}`} role="region" aria-labelledby={`question-${index}`} hidden={open !== index}><p>{text}</p><button className="text-action" aria-label={`Open related help: ${title}`} onClick={unavailable}>Open related help <Icon name="arrow" size={16}/></button></div></article>)}</div>
        </section>
        <section className="support-card" aria-labelledby="support-card-title"><div><p className="eyebrow">NEED A HUMAN?</p><h2 id="support-card-title">We’re here, every day.</h2><p>Our care team is available 8:00–22:00 IST. Choose a conversation when you’re ready.</p></div><div className="support-buttons"><button className="secondary" onClick={e => openDialog('message', e.currentTarget)}>Message our team</button><button className="primary" onClick={unavailable}>Call me back <Icon name="arrow" size={17}/></button></div></section>
      </div>
    </main>
    <footer><span>© 2026 Orbito Marketplace</span><button onClick={unavailable}>Privacy & security</button><button onClick={unavailable}>Terms of use</button></footer>
    {dialog === 'alert' && <Modal type="alert" onClose={closeDialog} acknowledgeOnly><div className="modal-icon"><Icon name="alert"/></div><p className="eyebrow">RETURN CHECK</p><h2 id="alert-title">Before you begin</h2><p>Have your item and order details ready. Some personal-care and made-to-order items are not eligible for return.</p><button className="primary wide" onClick={() => { closeDialog(); unavailable(); }}>I understand — continue</button></Modal>}
    {dialog === 'message' && <Modal type="message" onClose={closeDialog}><div className="modal-icon"><Icon name="chat"/></div><p className="eyebrow">MESSAGE SUPPORT</p><h2 id="message-title">A fresh conversation is ready.</h2><p>Our typical first response is under 10 minutes during support hours. Have your order number handy for faster help.</p><div className="modal-actions"><button className="secondary" onClick={closeDialog}>Not now</button><button className="primary" onClick={() => { closeDialog(); unavailable(); }}>Start message</button></div></Modal>}
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
