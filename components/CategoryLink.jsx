'use client';
import Link from 'next/link';

const isExternal = (u) => /^https?:\/\//i.test(u || '');

export default function CategoryLink({ href, filter, className, children }) {
  const onClick = () => {
    if (filter && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('flo:filter-category', { detail: filter }));
    }
  };

  if (isExternal(href)) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener" onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href} onClick={onClick}>
      {children}
    </Link>
  );
}
