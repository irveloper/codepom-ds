import React from 'react'

export interface BlockquoteProps {
  quote: React.ReactNode
  author?: React.ReactNode
  /** Role and organization, under the author. */
  role?: React.ReactNode
  /** URL of the source, for the `cite` attribute. */
  cite?: string
  className?: string
}

/** A pull quote or testimonial with attribution. Adds the curly quotes itself. */
export const Blockquote = ({ quote, author, role, cite, className }: BlockquoteProps) => (
  <figure className={['pom-quote', className].filter(Boolean).join(' ')}>
    <blockquote className="pom-quote__body" cite={cite}>
      <p className="pom-quote__text">&ldquo;{quote}&rdquo;</p>
    </blockquote>
    {(author || role) && (
      <figcaption className="pom-quote__attr">
        {author && <span className="pom-quote__author">{author}</span>}
        {role && <span className="pom-quote__role">{role}</span>}
      </figcaption>
    )}
  </figure>
)
