import { Link } from 'react-router-dom';
import { ArrowIcon } from './Icons';
export default function ArrowLink({ to, href, children, className = '', ...rest }) {
  const content = <><span className="rx-arrow-box"><ArrowIcon /></span><span className="rx-arrow-label">{children}</span></>;
  return to ? <Link to={to} className={`rx-arrow-link ${className}`} {...rest}>{content}</Link> : <a href={href} className={`rx-arrow-link ${className}`} {...rest}>{content}</a>;
}
