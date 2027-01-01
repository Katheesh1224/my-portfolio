import { useLayoutEffect, useRef, useState } from 'react';
export default function Accordion({ items, idPrefix }) {
  const [expanded, setExpanded] = useState(null);
  const pendingTrigger = useRef(null);
  useLayoutEffect(() => {
    const button = pendingTrigger.current;
    pendingTrigger.current = null;
    if (!button || !button.isConnected) return;
    const { top, bottom } = button.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) {
      button.scrollIntoView({ behavior: 'instant', block: 'nearest', inline: 'nearest' });
    }
  }, [expanded]);

  return <div className="rx-accordion">{items.map(item => {
    const open = expanded === item.id;
    const panelId = `${idPrefix}-${item.id}`;
    return <section className={`rx-accordion-item ${open ? 'is-open' : ''}`} key={item.id}>
      <h3><button id={`${panelId}-button`} aria-expanded={open} aria-controls={panelId} onClick={event => {
        pendingTrigger.current = expanded !== null && !open ? event.currentTarget : null;
        setExpanded(open ? null : item.id);
      }}><span>{item.title}</span><svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24"><path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" />{!open && <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" />}</svg></button></h3>
      <div id={panelId} role="region" aria-labelledby={`${panelId}-button`} hidden={!open} className="rx-accordion-panel">{item.content}</div>
    </section>;
  })}</div>;
}
