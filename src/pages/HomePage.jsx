import Hero from '../components/Hero'
import MarqueeTicker from '../components/MarqueeTicker'
import FeaturedCategories from '../components/FeaturedCategories'
import NewArrivals from '../components/NewArrivals'
import BrandStory from '../components/BrandStory'
import StatsBar from '../components/StatsBar'
import TrendingNow from '../components/TrendingNow'
import Newsletter from '../components/Newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeTicker />
      <FeaturedCategories />
      <NewArrivals />
      <BrandStory />
      <StatsBar />
      <TrendingNow />
      <Newsletter />
    </>
  )
}
