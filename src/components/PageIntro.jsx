export default function PageIntro({ title, description }) {
  return <div className="rx-page-intro rx-container"><h1>{title}</h1>{description && <p>{description}</p>}</div>;
}
