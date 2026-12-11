import React from 'react'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export type OptionCardPadding = 'md' | 'lg'

export interface OptionCardProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'title' | 'size'> {
  /** radio: one of a set (share a `name`) · checkbox: independent. */
  type?: 'radio' | 'checkbox'
  checked?: boolean
  onChange?: (checked: boolean) => void
  title?: React.ReactNode
  description?: React.ReactNode
  /** Monospace footnote (price, duration, …). */
  meta?: React.ReactNode
  /** Corner mark showing the selection. On by default. */
  indicator?: boolean
  padding?: OptionCardPadding
  /** Free content below title/description/meta (or instead of them). May contain links. */
  children?: React.ReactNode
  className?: string
}

/**
 * A card that is a radio or checkbox. The native input is visually hidden inside a <label>,
 * so keyboard behavior (arrow keys within a radio set, Space to toggle) and form semantics are the browser's.
 */
export const OptionCard = React.forwardRef<HTMLInputElement, OptionCardProps>(
  (
    {
      type = 'radio',
      checked,
      onChange,
      title,
      description,
      meta,
      indicator = true,
      padding = 'md',
      disabled,
      children,
      className,
      ...inputProps
    },
    ref
  ) => (
    <label
      className={cx(
        'pom-option',
        `pom-option--pad-${padding}`,
        checked && 'pom-option--selected',
        disabled && 'pom-option--disabled',
        className
      )}
    >
      <input
        ref={ref}
        type={type}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="pom-option__input pom-sr-only"
        {...inputProps}
      />
      {indicator && <span className={cx('pom-option__indicator', `pom-option__indicator--${type}`)} aria-hidden="true" />}
      {title && <span className="pom-option__title">{title}</span>}
      {description && <span className="pom-option__description">{description}</span>}
      {meta && <span className="pom-option__meta">{meta}</span>}
      {children}
    </label>
  )
)
OptionCard.displayName = 'OptionCard'

export interface OptionCardOption<V extends string = string> {
  value: V
  title?: React.ReactNode
  description?: React.ReactNode
  meta?: React.ReactNode
  /** Free content for the card (rich cards such as pricing plans). */
  content?: React.ReactNode
  disabled?: boolean
}

interface OptionCardGroupBaseProps<V extends string> {
  options: OptionCardOption<V>[]
  /** Form name for the inputs; generated when omitted. */
  name?: string
  /** Accessible name; or pass `aria-labelledby`. */
  label?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  invalid?: boolean
  padding?: OptionCardPadding
  indicator?: boolean
  /** Fixed column count at wide widths; default fits ~200px cards. Collapses on small screens. */
  columns?: 1 | 2 | 3 | 4
  className?: string
}

export interface OptionCardGroupSingleProps<V extends string = string> extends OptionCardGroupBaseProps<V> {
  multiple?: false
  value: V | null | undefined
  onChange: (value: V) => void
}

export interface OptionCardGroupMultipleProps<V extends string = string> extends OptionCardGroupBaseProps<V> {
  multiple: true
  value: V[]
  onChange: (value: V[]) => void
}

export type OptionCardGroupProps<V extends string = string> =
  | OptionCardGroupSingleProps<V>
  | OptionCardGroupMultipleProps<V>

/** A grid of OptionCards: a radio group, or a checkbox group with `multiple`. */
export function OptionCardGroup<V extends string = string>(props: OptionCardGroupProps<V>) {
  const { options, label, invalid, padding, indicator, columns, className } = props
  const autoName = React.useId()
  const name = props.name ?? `pom-option-${autoName}`
  const isSelected = (v: V) => (props.multiple ? props.value.includes(v) : props.value === v)

  const toggle = (v: V, on: boolean) => {
    if (props.multiple) {
      props.onChange(on ? [...props.value.filter((x) => x !== v), v] : props.value.filter((x) => x !== v))
    } else if (on) {
      props.onChange(v)
    }
  }

  return (
    <div
      role={props.multiple ? 'group' : 'radiogroup'}
      aria-label={label}
      aria-labelledby={props['aria-labelledby']}
      aria-describedby={props['aria-describedby']}
      aria-invalid={invalid || undefined}
      className={cx(
        'pom-option-group',
        columns && `pom-option-group--cols-${columns}`,
        invalid && 'pom-option-group--invalid',
        className
      )}
    >
      {options.map((o) => (
        <OptionCard
          key={o.value}
          type={props.multiple ? 'checkbox' : 'radio'}
          name={name}
          value={o.value}
          checked={isSelected(o.value)}
          onChange={(on) => toggle(o.value, on)}
          disabled={o.disabled}
          title={o.title}
          description={o.description}
          meta={o.meta}
          padding={padding}
          indicator={indicator}
        >
          {o.content}
        </OptionCard>
      ))}
    </div>
  )
}
