'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const SIZE_FILTERS = [
  { value: 'all', label: 'All sizes' },
  { value: '1', label: 'Up to 1 L' },
  { value: '3', label: '3 L' },
  { value: '5', label: '5 L' },
  { value: 'bin-s', label: 'Bins 5 to 9 L' },
  { value: 'bin-m', label: 'Bins 10 to 15 L' },
  { value: 'bin-l', label: 'Bins 18 to 30 L' },
];

const CATEGORY_FILTERS = [
  { value: 'all', label: 'All products' },
  { value: 'Floor care', label: 'Floor care' },
  { value: 'Laundry care', label: 'Laundry care' },
  { value: 'Kitchen care', label: 'Kitchen care' },
  { value: 'Hand wash', label: 'Hand wash' },
  { value: 'Bins and bags', label: 'Bins and bags' },
  { value: 'Disposables', label: 'Disposables' },
];

const isExternal = (u) => /^https?:\/\//i.test(u || '');

export default function RangeSection({ s }) {
  const [size, setSize] = useState('all');
  const [category, setCategory] = useState('all');
  const [expanded, setExpanded] = useState(false);

  const items = s.items || [];
  const hasFilters = Boolean(s.filters);

  useEffect(() => {
    const onFilter = (e) => {
      if (!e?.detail) return;
      setSize('all');
      setCategory(e.detail);
      setExpanded(false);
    };
    window.addEventListener('flo:filter-category', onFilter);
    return () => window.removeEventListener('flo:filter-category', onFilter);
  }, []);

  const isAll = size === 'all' && category === 'all';
  const visibleCount = items.filter((p) => {
    if (!hasFilters) return true;
    const matchSize = size === 'all' || p.sizeGroup === size;
    const matchCat = category === 'all' || p.category === category;
    return matchSize && matchCat;
  }).length;

  const isShort = hasFilters && isAll && !expanded;

  return (
    <div className="wrap">
      {s.title || s.subtitle ? (
        <div className={`head ${s.align === 'center' ? 'center' : ''}`}>
          {s.title ? <h2>{s.title}</h2> : null}
          {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
        </div>
      ) : null}

      {hasFilters ? (
        <>
          <div className="fl" id="rsz" aria-label="Filter by size">
            {SIZE_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={size === f.value ? 'true' : 'false'}
                onClick={() => { setSize(f.value); setExpanded(false); }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="fl" id="rct" aria-label="Filter by category">
            {CATEGORY_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={category === f.value ? 'true' : 'false'}
                onClick={() => { setCategory(f.value); setExpanded(false); }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </>
      ) : null}

      <div
        className={`rg card-${s.cardStyle || 'plain'}${isShort ? ' short' : ''}`}
        id="rgrid"
        style={{ '--cols': s.layout || '4' }}
      >
        {items.map((p, i) => {
          const hidden = hasFilters && !(
            (size === 'all' || p.sizeGroup === size) &&
            (category === 'all' || p.category === category)
          );
          return (
            <a
              className="card"
              key={i}
              href={p.link || '#'}
              target={p.link ? '_blank' : undefined}
              rel={p.link ? 'noopener' : undefined}
              hidden={hidden}
            >
              <div className="shot">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.alt || p.name}
                    width={240}
                    height={180}
                    style={{ width: 'auto', height: 'auto', maxHeight: '92%', maxWidth: '90%' }}
                    unoptimized={isExternal(p.image)}
                  />
                ) : null}
                <i />
              </div>
              {p.code ? <small className="code">{p.code}</small> : null}
              <b>{p.name}</b>
              {p.size ? <span>{p.size}</span> : null}
              {p.link && s.linkLabel ? <em>{s.linkLabel}</em> : null}
            </a>
          );
        })}
      </div>

      {hasFilters && visibleCount === 0 ? (
        <p className="rnone">No products in this size and category. Try another filter.</p>
      ) : null}

      {hasFilters && isAll && !expanded && visibleCount > 12 ? (
        <div className="rmore">
          <button type="button" className="btn btn-o" onClick={() => setExpanded(true)}>
            Show all products
          </button>
        </div>
      ) : null}

      {s.note ? <p className="note">{s.note}</p> : null}
    </div>
  );
}
