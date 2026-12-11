import React from 'react'

// --- Label ---

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
  children: React.ReactNode
}

export const Label: React.FC<LabelProps> = ({ required, children, className = '', ...props }) => (
  <label className={`pom-label ${className}`.trim()} {...props}>
    {children}
    {required && <span className="pom-label__required" aria-hidden="true"> *</span>}
  </label>
)

// --- Input ---

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  inputSize?: InputSize
  error?: boolean
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ inputSize = 'md', error = false, leadingIcon, trailingIcon, className = '', ...props }, ref) => {
    const classes = [
      'pom-input',
      `pom-input--${inputSize}`,
      error ? 'pom-input--error' : '',
      leadingIcon ? 'pom-input--has-leading' : '',
      trailingIcon ? 'pom-input--has-trailing' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    if (leadingIcon || trailingIcon) {
      return (
        <div className="pom-input-wrapper">
          {leadingIcon && (
            <span className="pom-input__icon pom-input__icon--leading" aria-hidden="true">
              {leadingIcon}
            </span>
          )}
          <input ref={ref} className={classes} aria-invalid={error || undefined} {...props} />
          {trailingIcon && (
            <span className="pom-input__icon pom-input__icon--trailing" aria-hidden="true">
              {trailingIcon}
            </span>
          )}
        </div>
      )
    }

    return (
      <input ref={ref} className={classes} aria-invalid={error || undefined} {...props} />
    )
  }
)

Input.displayName = 'Input'

// --- Textarea ---

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error = false, resize = 'vertical', className = '', style, ...props }, ref) => (
    <textarea
      ref={ref}
      className={['pom-textarea', error ? 'pom-textarea--error' : '', className].filter(Boolean).join(' ')}
      aria-invalid={error || undefined}
      style={{ resize, ...style }}
      {...props}
    />
  )
)

Textarea.displayName = 'Textarea'

// --- Select ---

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ error = false, className = '', children, ...props }, ref) => (
    <div className="pom-select-wrapper">
      <select
        ref={ref}
        className={['pom-select', error ? 'pom-select--error' : '', className].filter(Boolean).join(' ')}
        aria-invalid={error || undefined}
        {...props}
      >
        {children}
      </select>
      <span className="pom-select__chevron" aria-hidden="true">▾</span>
    </div>
  )
)

Select.displayName = 'Select'

// --- Field (Label + Input + hint/error message) ---

export interface FieldProps {
  label: React.ReactNode
  htmlFor?: string
  hint?: string
  error?: string
  required?: boolean
  /** Right side of the label row (character counter, "optional", a help link). */
  aside?: React.ReactNode
  children: React.ReactNode
  className?: string
}

type DescribableProps = {
  'aria-describedby'?: string
  'aria-required'?: boolean | 'true' | 'false'
  required?: boolean
}

/**
 * Wraps a single control with its label, hint and error. The hint or error is linked to the
 * control through `aria-describedby`, and `required` is announced with `aria-required`,
 * so a screen reader reads the message when the control takes focus.
 */
export const Field: React.FC<FieldProps> = ({
  label,
  htmlFor,
  hint,
  error,
  required,
  aside,
  children,
  className = '',
}) => {
  const uid = React.useId()
  const base = htmlFor ?? uid
  const hintId = `${base}-hint`
  const errorId = `${base}-error`
  const messageId = error ? errorId : hint ? hintId : undefined

  let control = children
  if (React.isValidElement<DescribableProps>(children) && children.type !== React.Fragment) {
    const own = children.props
    const describedBy = [own['aria-describedby'], messageId].filter(Boolean).join(' ') || undefined
    const ariaRequired = own['aria-required'] ?? (required && !own.required ? true : undefined)
    control = React.cloneElement(children, { 'aria-describedby': describedBy, 'aria-required': ariaRequired })
  }

  const labelEl = (
    <Label htmlFor={htmlFor} required={required}>
      {label}
    </Label>
  )

  return (
    <div className={`pom-field ${className}`.trim()}>
      {aside ? (
        <div className="pom-field__label-row">
          {labelEl}
          <span className="pom-field__aside">{aside}</span>
        </div>
      ) : (
        labelEl
      )}
      {control}
      {hint && !error && (
        <p id={hintId} className="pom-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="pom-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
