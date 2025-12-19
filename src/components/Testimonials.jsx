import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const testimonials = [
    {
      name: "Marco R.",
      rating: 5,
      comment: "Il miglior hamburger che abbia mai mangiato! Ingredienti freschi e sapori incredibili. Tornerò sicuramente!",
      avatar: "👨",
      location: "Milano"
    },
    {
      name: "Laura B.",
      rating: 5,
      comment: "Finalmente un burger che non ha nulla da invidiare a McDonald's e Burger King. Anzi, li supera alla grande!",
      avatar: "👩",
      location: "Roma"
    },
    {
      name: "Giuseppe V.",
      rating: 5,
      comment: "Qualità top, servizio veloce, prezzi giusti. Il Bacon Explosion è pazzesco! 🔥",
      avatar: "👨‍🦱",
      location: "Torino"
    },
    {
      name: "Francesca M.",
      rating: 5,
      comment: "Il Veggie Delight è il miglior burger vegetariano mai assaggiato. Complimenti!",
      avatar: "👩‍🦰",
      location: "Firenze"
    },
    {
      name: "Alessandro T.",
      rating: 5,
      comment: "Ottima scoperta! L'hamburger ha un sapore autentico e la carne è di qualità superiore.",
      avatar: "👨‍💼",
      location: "Napoli"
    },
    {
      name: "Chiara L.",
      rating: 5,
      comment: "Sono venuta per curiosità e sono rimasta conquistata. Ora è il mio posto preferito!",
      avatar: "👩‍🎓",
      location: "Bologna"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold text-orange-600 mb-4">
            Cosa Dicono di Noi
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Le recensioni dei nostri clienti parlano chiaro: siamo i migliori!
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-xl p-8 border-2 border-orange-100"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">⭐</span>
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center">
                <div className="text-4xl mr-3">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl shadow-2xl p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-white text-center">
            <div>
              <div className="text-5xl font-extrabold mb-2">4.9/5</div>
              <div className="text-orange-100">Rating Medio</div>
            </div>
            <div>
              <div className="text-5xl font-extrabold mb-2">2,500+</div>
              <div className="text-orange-100">Recensioni</div>
            </div>
            <div>
              <div className="text-5xl font-extrabold mb-2">98%</div>
              <div className="text-orange-100">Clienti Soddisfatti</div>
            </div>
            <div>
              <div className="text-5xl font-extrabold mb-2">#1</div>
              <div className="text-orange-100">Burger in Città</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
