import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type DataListLayout = 'grid' | 'rows'
export type DataListTone = 'default' | 'success' | 'warning' | 'error'

export interface DataListItem {
  label: React.ReactNode
  value: React.ReactNode
  /** Leading mark before the label (e.g. a ScoreShape). */
  marker?: React.ReactNode
  /** Colors the value. */
  tone?: DataListTone
  key?: string
}

export interface DataListProps {
  items: DataListItem[]
  /**
   * grid: label over value, in columns (project facts, metrics).
   * rows: label left, value right, ruled (line items, receipts).
   */
  layout?: DataListLayout
  /** grid only: fixed column count; default fits as many ~140px columns as there is room for. */
  columns?: 2 | 3 | 4
  className?: string
}

/** Label/value pairs as a description list. */
export const DataList = ({ items, layout = 'grid', columns, className }: DataListProps) => (
  <dl
    className={cx(
      'pom-datalist',
      `pom-datalist--${layout}`,
      layout === 'grid' && columns && `pom-datalist--cols-${columns}`,
      className
    )}
  >
    {items.map((item, i) => (
      <div key={item.key ?? (typeof item.label === 'string' ? item.label : i)} className="pom-datalist__item">
        <dt className="pom-datalist__label">
          {item.marker}
          {item.label}
        </dt>
        <dd className={cx('pom-datalist__value', item.tone && item.tone !== 'default' && `pom-datalist__value--${item.tone}`)}>
          {item.value}
        </dd>
      </div>
    ))}
  </dl>
)
