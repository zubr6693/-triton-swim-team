import Hero          from '@/components/home/Hero'
import Marquee       from '@/components/home/Marquee'
import GroupsSection from '@/components/home/GroupsSection'
import WhyTriton     from '@/components/home/WhyTriton'
import Testimonials  from '@/components/home/Testimonials'
import EventsPreview from '@/components/home/EventsPreview'
import HomeCTA       from '@/components/home/HomeCTA'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <GroupsSection />
      <WhyTriton />
      <Testimonials />
      <EventsPreview />
      <HomeCTA />
    </main>
  )
}
