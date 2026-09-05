import './MetaRow.css'

/**
 * Label/value spec-sheet row, e.g. Role / Timeline / Team / Tools on a
 * case study. Wraps to more rows on narrow screens automatically.
 * items: [{ label: string, value: string | string[] }]
 *   (an array value renders each entry on its own line)
 */
function MetaRow({ items, className = '', ...rest }) {
  return (
    <dl className={`ds-meta-row ${className}`} {...rest}>
      {items.map((item) => (
        <div className="ds-meta-row__item" key={item.label}>
          <dt className="ds-meta-row__label ds-text-label">{item.label}</dt>
          <dd className="ds-meta-row__value ds-text-body-small">
            {Array.isArray(item.value)
              ? item.value.map((line) => (
                  <span className="ds-meta-row__value-line" key={line}>
                    {line}
                  </span>
                ))
              : item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default MetaRow
