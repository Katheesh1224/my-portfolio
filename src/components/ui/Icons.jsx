export function ArrowIcon({ diagonal = false, className = '' }) {
  return <svg className={className} aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" style={diagonal ? { transform: 'rotate(-45deg)' } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export function StarIcon({ className = '' }) {
  return <svg className={className} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1.8 7.6 4.4 10.2 12 12-7.6 1.8-10.2 4.4-12 12C10.2 16.4 7.6 13.8 0 12 7.6 10.2 10.2 7.6 12 0Z" /></svg>;
}
