import './ScrollIndicator.css'

// Scroll cue at the right end of the category row: a hairline divider with a dot running down it.
export default function ScrollIndicator() {
  return (
    <div className="scroll-indicator" aria-hidden="true">
      <span className="scroll-indicator__line">
        <span className="scroll-indicator__runner" />
      </span>
      <span className="scroll-indicator__label">Scroll</span>
    </div>
  )
}
