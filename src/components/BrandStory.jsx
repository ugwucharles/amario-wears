export default function BrandStory() {
  return (
    <section className="brand-story" id="brand-story" aria-labelledby="story-heading">
      <div
        className="brand-story__bg"
        style={{ backgroundImage: `url('/images/brand_story_banner.jpg')` }}
        role="img"
        aria-label="ARMARIO atelier"
      />
      <div className="brand-story__content">
        <p className="brand-story__eyebrow">✦ Est. 2018 · Paris ✦</p>
        <div className="brand-story__divider" />
        <h2 className="brand-story__title" id="story-heading">
          "Clothes are not merely worn — they are felt, remembered, and lived in."
        </h2>
        <div className="brand-story__divider" />
        <p className="brand-story__body">
          ARMARIO was born from a single conviction: that luxury should never be loud.
          Our pieces are crafted in small-batch ateliers across Europe, using only ethically
          sourced natural fibres. Every stitch is deliberate. Every silhouette is a statement
          made in quietude.
        </p>
        <a href="#" className="btn-primary" id="brand-story-btn">
          Discover Our Story
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>
    </section>
  )
}
