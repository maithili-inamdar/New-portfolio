import './Grid.css'

/**
 * Flexible layout primitive for structured, non-uniform compositions
 * (two-column, text + visual, asymmetric splits). Mobile-first: items
 * stack full-width until desktop, where they take the column span you
 * give them via GridItem.
 *
 * columns: number of columns at desktop (default 12)
 * gap: 'sm' | 'md' | 'lg'
 */
function Grid({ children, columns = 12, gap = 'md', as: As = 'div', className = '', style, ...rest }) {
  return (
    <As
      className={`ds-grid ds-grid--gap-${gap} ${className}`}
      style={{ '--ds-grid-columns': columns, ...style }}
      {...rest}
    >
      {children}
    </As>
  )
}

/**
 * A cell within a Grid.
 * span: how many columns to occupy at desktop (default: all)
 * start: which column line to start at, for asymmetric offsets
 */
function GridItem({ children, span, start, as: As = 'div', className = '', style, ...rest }) {
  const columnValue = span ? (start ? `${start} / span ${span}` : `span ${span}`) : undefined

  return (
    <As
      className={`ds-grid-item ${className}`}
      style={columnValue ? { '--ds-grid-item-column': columnValue, ...style } : style}
      {...rest}
    >
      {children}
    </As>
  )
}

Grid.Item = GridItem

export default Grid
export { GridItem }
