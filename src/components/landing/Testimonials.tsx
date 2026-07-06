import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Parent of Emma, Age 7',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    content:
      'Setting up our payment was incredibly easy. I loved that nothing was charged upfront — I just saved my card and I was done in under a minute.',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Parent of Lily, Age 5',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    content:
      'I connected my Chase bank account using the instant verification feature. It was seamless — logged into my bank, selected the account, and done. No waiting for microdeposits.',
    rating: 5,
  },
  {
    name: 'Maria Gonzalez',
    role: 'Parent of Diego, Age 9',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    content:
      'I appreciate that they use Stripe for security. As a parent, knowing my financial data is in safe hands gives me peace of mind.',
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Parent of Mia, Age 6',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    content:
      'The bank account option via Financial Connections was a game changer. I did not have to wait days for verification. Everything was confirmed on the spot.',
    rating: 5,
  },
  {
    name: 'Jennifer Taylor',
    role: 'Parent of Noah, Age 8',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    content:
      'Simple, secure, and straightforward. I saved my Amex in about 30 seconds. Great experience.',
    rating: 5,
  },
  {
    name: 'Robert Williams',
    role: 'Parent of Ava, Age 4',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    content:
      'I was hesitant about saving bank info online, but the Stripe-powered process felt very trustworthy. Glad they offer both card and bank options.',
    rating: 4,
  },
]

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  )
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    return () => { emblaApi.off('select', onSelect) }
  }, [emblaApi])

  return (
    <section className="py-24 px-6 bg-[#f6f9fc]" id="testimonials">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[#635bff] font-semibold text-sm uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a2540] mb-4">
            Trusted by Parents Like You
          </h2>
          <p className="text-[#425466] text-lg max-w-xl mx-auto">
            Hear from families who have already set up their payment methods.
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="flex-none w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="bg-white rounded-2xl p-8 h-full border border-[#e3e8ee] shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s < t.rating
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-[#0a2540] leading-relaxed mb-6">
                      "{t.content}"
                    </p>
                    <div className="flex items-center gap-3">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-10 h-10 rounded-full object-cover"
                        loading="lazy"
                      />
                      <div>
                        <p className="font-semibold text-[#0a2540] text-sm">
                          {t.name}
                        </p>
                        <p className="text-[#425466] text-xs">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full bg-white border border-[#e3e8ee] flex items-center justify-center hover:bg-[#635bff] hover:text-white hover:border-[#635bff] transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === selectedIndex
                      ? 'bg-[#635bff] w-6'
                      : 'bg-[#e3e8ee] hover:bg-[#635bff]/30'
                  }`}
                  onClick={() => emblaApi?.scrollTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              className="w-10 h-10 rounded-full bg-white border border-[#e3e8ee] flex items-center justify-center hover:bg-[#635bff] hover:text-white hover:border-[#635bff] transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
