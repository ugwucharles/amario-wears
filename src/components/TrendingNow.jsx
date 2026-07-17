import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

export default function TrendingNow() {
  const trendingItems = PRODUCTS.filter(p => p.trending)

  return (
    <section className="trending" id="trending" aria-labelledby="trending-heading">
      <div className="section-header" style={{ textAlign: 'left' }}>
        <p className="section-header__eyebrow">Most Wanted</p>
        <h2 className="section-header__title" id="trending-heading">Trending Now</h2>
        <p className="section-header__subtitle">What our clients are reaching for</p>
      </div>

      <div className="trending__scroll" role="list">
        {trendingItems.map((item, idx) => (
          <Link
            to={`/product/${item.id}`}
            key={item.id}
            className="trending-card"
            id={`trending-${item.id}`}
            role="listitem"
            style={{ display: 'block' }}
          >
            <div className="trending-card__img-wrap">
              <img
                src={item.images[0]}
                alt={item.name}
                className="trending-card__img"
                loading="lazy"
              />
              <div className="trending-card__overlay" />
              <span className="trending-card__rank" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="trending-card__name">{item.name}</h3>
            <p className="trending-card__price">${item.price}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
