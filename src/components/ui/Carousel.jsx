import { useEffect, useRef, useState } from 'react';
import { ArrowIcon } from './Icons';
export default function Carousel({ items, renderItem, renderSizer, label, className = '' }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);
  const region = useRef(null);
  const identity = items.map(item => typeof item === 'object' ? item.id || item.slug : String(item)).join('|');
  useEffect(() => { setIndex(0); }, [identity]);
  if (!items.length) return null;
  const selected = Math.min(index, items.length - 1);
  const move = delta => {
    if (region.current?.querySelector('.rx-carousel-slide')?.contains(document.activeElement)) region.current.focus();
    setIndex(current => (Math.min(current, items.length - 1) + delta + items.length) % items.length);
  };
  const activeSlide = <div className="rx-carousel-slide" key={typeof items[selected] === 'object' ? items[selected].id || items[selected].slug : items[selected]}>{renderItem(items[selected])}</div>;
  return <section ref={region} tabIndex={-1} className={`rx-carousel ${className}`} aria-roledescription="carousel" aria-label={label}
    onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); move(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); } }}
    onTouchStart={event => { startX.current = event.touches[0]?.clientX ?? null; }}
    onTouchEnd={event => { const endX = event.changedTouches[0]?.clientX; if (startX.current !== null && endX !== undefined && Math.abs(startX.current - endX) > 50) move(startX.current > endX ? 1 : -1); startX.current = null; }}>
    {renderSizer ? (
      <div className="rx-carousel-stage">
        {items.map((item, position) => (
          <div key={item.id || item.slug} className="rx-carousel-measure" aria-hidden="true">
            {renderSizer(item, position)}
          </div>
        ))}
        {activeSlide}
      </div>
    ) : activeSlide}
    {items.length > 1 && <div className="rx-carousel-controls"><button aria-label="Previous slide" onClick={() => move(-1)}><ArrowIcon className="rx-arrow-left" /></button>
      <div className="rx-carousel-dots">{items.map((item, position) => <button key={position} aria-label={`Go to slide ${position + 1}`} aria-current={position === selected ? 'true' : undefined} onClick={() => setIndex(position)} />)}</div>
      <button aria-label="Next slide" onClick={() => move(1)}><ArrowIcon /></button></div>}
    <p className="rx-visually-hidden" aria-live="polite" aria-atomic="true">Slide {selected + 1} of {items.length}</p>
  </section>;
}
