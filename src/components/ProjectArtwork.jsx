export default function ProjectArtwork({ project }) {
  const academic = project.slug === 'myuoj', retail = project.slug === 'velx-pos';
  return <div role="img" aria-label={`${project.title} project artwork`} className={`rx-project-art rx-artwork-${academic ? 'academic' : retail ? 'retail' : 'workflow'}`}>
    <div className="rx-artwork-grid" aria-hidden="true" /><div className="rx-artwork-orb" aria-hidden="true" />
    <svg className="rx-artwork-symbol" viewBox="0 0 360 360" fill="none" aria-hidden="true">
      {academic ? <><path d="M82 70v118c0 68 38 102 98 102s98-34 98-102V70" stroke="currentColor" strokeWidth="45" /><path d="m85 65 95-38 95 38-95 38z" fill="currentColor" /></> : retail ? <>{[0,1,2,3,4,5].map((i) => <path key={i} d={`M${65+i*43} 80v200`} stroke="currentColor" strokeWidth={i % 2 ? 9 : 22} />)}<circle cx="180" cy="180" r="125" stroke="currentColor" strokeWidth="2" /></> : <><path d="M48 82h264v178H144l-70 47v-47H48z" stroke="currentColor" strokeWidth="20" /><path d="M104 143h152m-152 57h95" stroke="currentColor" strokeWidth="14" /></>}
    </svg><span className="rx-artwork-name" aria-hidden="true">{project.title}</span><span className="rx-artwork-category" aria-hidden="true">{project.category}</span>
  </div>;
}
