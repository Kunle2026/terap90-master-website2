import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "I've struggled with chronic knee pain for years. After just two weeks of using the Tera P90, the inflammation has significantly reduced, and I can walk without wincing. It's truly life-changing.",
    author: "Sarah Jenkins",
    role: "Verified Buyer",
    rating: 5,
  },
  {
    id: 2,
    content: "My sleep quality was terrible before I got this device. Now, I use it for 30 minutes before bed, and I sleep through the night. I wake up feeling energized and ready to tackle the day.",
    author: "Michael T.",
    role: "Verified Buyer",
    rating: 5,
  },
  {
    id: 3,
    content: "As a former athlete, my joints take a beating. The combination of PEMF and Terahertz is powerful. I recover faster from workouts and feel less stiff in the mornings.",
    author: "David R.",
    role: "Verified Buyer",
    rating: 5,
  },
  {
    id: 4,
    content: "I was skeptical at first, but the results speak for themselves. The user-friendly interface made it so easy to get started, and my overall energy levels have skyrocketed since I began using it.",
    author: "Emily Chen",
    role: "Verified Buyer",
    rating: 5,
  },
  {
    id: 5,
    content: "The portability of the Tera P90 is a game-changer. I travel often for work, and being able to take my therapy sessions with me means I never miss a day of relief. Highly recommended!",
    author: "James Wilson",
    role: "Verified Buyer",
    rating: 5,
  },
];

const videoReviews = [
  {
    id: 1,
    title: "Wait For The Results: Sharon’s 20-Minute Transformation",
    embedId: "Z44dd4pClck"
  },
  {
    id: 2,
    title: "Sharon’s Secret to a Pain-Free Life After 30 Years!",
    embedId: "8WgXMEaIOLQ"
  },
  {
    id: 3,
    title: "They Recommended Surgery and Morphine... But Then This Happened",
    embedId: "vKznBHcTLYE"
  },
  {
    id: 4,
    title: "The Future of Wellness? Exploring Olylife Tera P90",
    embedId: "wtk2-PVBKqI"
  },
  {
    id: 5,
    title: "Why Everyone is Talking About This Wellness Device",
    embedId: "Wsq4JgySKs0"
  },
  {
    id: 6,
    title: "The Secret to My Normal Blood Pressure? (Not What You Think)",
    embedId: "7U4dhi0MxQY"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-teal-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-300 font-semibold tracking-wide uppercase text-sm mb-3">Real Results</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight sm:text-4xl">
            Hear From Our Customers
          </p>
          <p className="mt-4 max-w-2xl text-xl text-teal-100 mx-auto">
            Join thousands who have reclaimed their health and vitality with the Olylife Tera P90.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-teal-800/50 backdrop-blur-sm p-8 rounded-2xl border border-teal-700/50 shadow-xl"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-teal-50 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-teal-600 flex items-center justify-center text-xl font-bold text-white">
                  {testimonial.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-white">{testimonial.author}</h4>
                  <p className="text-sm text-teal-300">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl leading-8 font-bold tracking-tight sm:text-3xl">
            Video Success Stories
          </h3>
          <p className="mt-4 text-lg text-teal-100 mx-auto">
            Watch real people share their transformative experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videoReviews.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-teal-800/50 backdrop-blur-sm rounded-2xl border border-teal-700/50 shadow-xl overflow-hidden flex flex-col"
            >
              <div className="relative w-full pt-[56.25%]">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.embedId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6 flex-grow flex items-center">
                <h4 className="font-bold text-white text-lg leading-snug">
                  {video.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
