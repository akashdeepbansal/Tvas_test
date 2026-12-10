const { useEffect, useRef, useState } = React;

const unavailable = () => window.alert('This feature is under development.');

function Icon({ name, size = 19 }) {
  const paths = {
    chevron: <path d="m7 9 5 5 5-5"/>,
    check: <path d="m5 12 4.25 4L19 6"/>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    warning: <><path d="m12 3 9 17H3L12 3Z"/><path d="M12 9v4M12 16h.01"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    shop: <><path d="M4 10v10h16V10M3 5h18l-1 5a3 3 0 0 1-5 1.5A3 3 0 0 1 9 11.5 3 3 0 0 1 4 10L3 5Z"/><path d="M9 20v-5h6v5"/></>
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Dialog({ type, onClose, onConfirm }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = event => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const focusable = [...dialogRef.current.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const alert = type === 'alert';
  return <div className="scrim" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={dialogRef} className="dialog" role={alert ? 'alertdialog' : 'dialog'} aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-copy">
      <div className={`dialog-symbol ${alert ? 'danger' : 'message'}`}><Icon name={alert ? 'warning' : 'bell'} size={22}/></div>
      <button ref={closeRef} className="dialog-close" onClick={onClose} aria-label="Close dialog"><Icon name="close" size={18}/></button>
      <p className="eyebrow">{alert ? 'CONFIRM ACTION' : 'A MESSAGE FOR YOU'}</p>
      <h2 id="dialog-title">{alert ? 'Clear your saved comparison?' : 'Your weekly shop is ready.'}</h2>
      <p id="dialog-copy">{alert ? 'This removes the items from this comparison only. Your saved lists and basket will stay exactly as they are.' : 'We saved the pantry staples you viewed recently, so your next refill takes less than a minute.'}</p>
      <div className="dialog-actions">
        {alert ? <><button className="button quiet" onClick={onClose}>Keep comparison</button><button className="button danger-button" onClick={onConfirm}>Clear comparison</button></> : <button className="button primary" onClick={onClose}>Got it <Icon name="arrow" size={17}/></button>}
      </div>
    </section>
  </div>;
}

function Accordion({ open, onToggle, title, children, id }) {
  return <section className="accordion-item">
    <h3><button type="button" aria-expanded={open} aria-controls={`${id}-panel`} onClick={onToggle}><span>{title}</span><Icon name="chevron" size={20}/></button></h3>
    <div id={`${id}-panel`} className="accordion-content" hidden={!open}>{children}</div>
  </section>;
}

function App() {
  const [open, setOpen] = useState({ shipping: true, payment: false, returns: false });
  const [alerts, setAlerts] = useState({ delivery: true, value: true });
  const [dialog, setDialog] = useState(null);
  const [status, setStatus] = useState('All interface foundations are ready to explore.');
  const dialogTrigger = useRef(null);
  const hideAlert = key => { setAlerts(current => ({ ...current, [key]: false })); setStatus('Notice dismissed. You can restore notices at any time.'); };
  const restoreAlerts = () => { setAlerts({ delivery: true, value: true }); setStatus('All notices restored.'); };
  const closeDialog = () => { setDialog(null); requestAnimationFrame(() => dialogTrigger.current?.focus()); };
  const clearComparison = () => { setDialog(null); setStatus('Saved comparison cleared.'); requestAnimationFrame(() => dialogTrigger.current?.focus()); };
  const crumb = label => { setStatus(`${label} breadcrumb selected.`); };
  return <>
    <a className="skip" href="#foundations">Skip to main content</a>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Mosaic Market home"><span className="brand-mark" aria-hidden="true"><i/><i/><i/><i/></span><span>mosaic</span> market</a>
      <nav aria-label="Primary"><button onClick={unavailable}>Shop</button><button onClick={unavailable}>Departments</button><button onClick={unavailable}>Offers</button></nav>
      <button className="account" onClick={unavailable} aria-label="MA account menu">MA</button>
    </header>
    <main id="top">
      <div className="shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><button onClick={() => crumb('Home')}>Home</button><span>/</span></li><li><button onClick={() => crumb('Design system')}>Design system</button><span>/</span></li><li aria-current="page">Interface foundations</li></ol></nav>
        <section className="hero" aria-labelledby="page-title">
          <div><p className="eyebrow">MARKETPLACE SYSTEM / 29</p><h1 id="page-title">Small moments,<br/><em>clear decisions.</em></h1><p>Thoughtful interface patterns for a marketplace that moves at the speed of everyday life.</p></div>
          <div className="hero-note"><Icon name="shop" size={20}/><span><b>Made for the aisle and the sofa.</b> Clear feedback keeps every step moving.</span></div>
        </section>

        <section id="foundations" className="board" aria-label="Interface foundations">
          <div className="board-head"><div><p className="eyebrow">COMPONENT SHOWCASE</p><h2>Useful by design.</h2></div><button className="restore" onClick={restoreAlerts}>Restore notices</button></div>
          <div className="component-grid">
            <section className="panel alerts-panel" aria-labelledby="alerts-title"><div className="panel-head"><span className="number">01</span><div><p className="eyebrow">ALERTS</p><h2 id="alerts-title">Keep the next step visible.</h2></div></div>
              <div className="alert-stack">
                <div role="status">{alerts.delivery && <div className="alert success"><span className="alert-icon"><Icon name="check" size={18}/></span><div><b>Delivery windows are open.</b><p>Orders placed before 4 PM can still reach Mumbai tomorrow.</p></div><button onClick={() => hideAlert('delivery')} aria-label="Dismiss delivery notice"><Icon name="close" size={17}/></button></div>}</div>
                <div role="status">{alerts.value && <div className="alert info"><span className="alert-icon"><Icon name="info" size={18}/></span><div><b>Value packs are picking up.</b><p>Add two or more essentials to unlock the multi-buy price.</p></div><button onClick={() => hideAlert('value')} aria-label="Dismiss value packs notice"><Icon name="close" size={17}/></button></div>}</div>
                {!alerts.delivery && !alerts.value && <div className="empty-state"><Icon name="check" size={20}/><span>No active notices. Restore them above to review both states.</span></div>}
              </div>
            </section>

            <section className="panel actions-panel" aria-labelledby="actions-title"><div className="panel-head"><span className="number">02</span><div><p className="eyebrow">BUTTONS & DIALOGS</p><h2 id="actions-title">Ask with purpose.</h2></div></div>
              <div className="button-row"><button ref={dialogTrigger} className="button primary" onClick={event => { dialogTrigger.current = event.currentTarget; setDialog('message'); setStatus('Weekly shop message opened.'); }}>Open message <Icon name="arrow" size={17}/></button><button className="button outline" onClick={event => { dialogTrigger.current = event.currentTarget; setDialog('alert'); setStatus('Confirmation dialog opened.'); }}>Clear comparison</button></div>
              <div className="secondary-actions"><button className="text-button" onClick={() => setStatus('Saved for later.')}>Save for later</button><button className="icon-button" onClick={unavailable} aria-label="Turn on shopping notifications"><Icon name="bell" size={19}/></button></div>
              <p className="spec-note">Primary actions move an order forward. Quiet actions support the decision without competing for it.</p>
            </section>

            <section className="panel accordion-panel" aria-labelledby="accordion-title"><div className="panel-head"><span className="number">03</span><div><p className="eyebrow">ACCORDION</p><h2 id="accordion-title">Answers, without the clutter.</h2></div></div>
              <div className="accordion">
                <Accordion id="shipping" title="When will my essentials arrive?" open={open.shipping} onToggle={() => setOpen(current => ({ ...current, shipping: !current.shipping }))}><p>Choose a delivery slot at checkout. Eligible local orders can arrive as soon as tomorrow, with live updates from packing to doorstep.</p></Accordion>
                <Accordion id="payment" title="Which payment methods can I use?" open={open.payment} onToggle={() => setOpen(current => ({ ...current, payment: !current.payment }))}><p>Pay with UPI, cards, net banking, or cash on delivery where it is available for your pin code.</p></Accordion>
                <Accordion id="returns" title="What if something is not right?" open={open.returns} onToggle={() => setOpen(current => ({ ...current, returns: !current.returns }))}><p>Start a return from your order history. We will show the eligible options and the next available pickup window.</p></Accordion>
              </div>
            </section>
          </div>
        </section>
        <p className="live-status" role="status" aria-live="polite">{status}</p>
      </div>
    </main>
    <footer><span>© 2026 Mosaic Market</span><button onClick={unavailable}>Accessibility</button><button onClick={unavailable}>Help centre</button><button onClick={unavailable}>Terms</button></footer>
    {dialog && <Dialog type={dialog} onClose={closeDialog} onConfirm={clearComparison}/>}
  </>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
