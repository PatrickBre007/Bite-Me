import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="chi-siamo" className="py-24 bg-gradient-to-b from-green-600 via-green-700 to-green-800 text-white relative overflow-hidden">
      {/* Lettuce texture pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.5)_0%,transparent_50%),radial-gradient(ellipse_at_80%_20%,rgba(74,222,128,0.3)_0%,transparent_40%)]"></div>
      
      {/* Wavy lettuce edges */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-amber-100 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-amber-900 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-lg">
            Chi Siamo
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-300 via-green-400 to-green-300 mx-auto mb-6 shadow-lg"></div>
          <p className="text-2xl text-green-50 max-w-3xl mx-auto font-medium drop-shadow-md">
            Passione, qualità e innovazione in ogni creazione
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Story */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-10 border border-green-400/30 shadow-xl">
              <h3 className="text-3xl font-bold mb-5 text-white drop-shadow-lg tracking-tight">La Nostra Storia</h3>
              <p className="text-xl leading-relaxed text-white font-normal drop-shadow-md">
                Nata nel 2020 dalla passione di tre amici per il cibo di qualità, 
                <strong className="text-green-100"> Bite Me</strong> ha ridefinito il concetto di hamburgeria gourmet. 
                Non vendiamo solo burger, creiamo esperienze culinarie indimenticabili che celebrano l'eccellenza.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg p-10 border border-green-400/30 shadow-xl">
              <h3 className="text-3xl font-bold mb-6 text-white drop-shadow-lg tracking-tight">I Nostri Valori</h3>
              <ul className="space-y-4 text-xl">
                <li className="flex items-start">
                  <span className="text-green-300 mr-4 text-2xl">•</span>
                  <span className="text-white font-normal drop-shadow-md"><strong className="text-green-100 font-bold">Qualità Premium:</strong> Solo ingredienti freschi e selezionati</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-4 text-2xl">•</span>
                  <span className="text-white font-normal drop-shadow-md"><strong className="text-green-100 font-bold">Passione:</strong> Ogni burger è preparato con dedizione</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-4 text-2xl">•</span>
                  <span className="text-white font-normal drop-shadow-md"><strong className="text-green-100 font-bold">Innovazione:</strong> Sempre alla ricerca di nuovi sapori</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-4 text-2xl">•</span>
                  <span className="text-white font-normal drop-shadow-md"><strong className="text-green-100 font-bold">Sostenibilità:</strong> Rispetto per l'ambiente e fornitori locali</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: '50K+', label: 'Burger Venduti', icon: '🍔' },
              { number: '15K+', label: 'Clienti Felici', icon: '😊' },
              { number: '100%', label: 'Ingredienti Freschi', icon: '🥬' },
              { number: '5★', label: 'Recensioni Medie', icon: '⭐' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md rounded-lg p-8 text-center border border-green-400/30 hover:border-green-300 transition-colors shadow-lg"
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold text-white mb-2 drop-shadow-md">
                  {stat.number}
                </div>
                <div className="text-base font-medium text-white drop-shadow-md tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-4xl font-bold text-center mb-12 text-white drop-shadow-lg">
            Il Nostro Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Marco Rossi', role: 'Head Chef', emoji: '👨‍🍳', quote: 'La cucina è arte' },
              { name: 'Laura Bianchi', role: 'Manager', emoji: '👩‍💼', quote: 'L\'eccellenza è il nostro standard' },
              { name: 'Giovanni Verdi', role: 'Grill Master', emoji: '🔥', quote: 'La perfezione è nei dettagli' }
            ].map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white/15 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20"
              >
                <div className="text-6xl mb-4">{member.emoji}</div>
                <h4 className="text-2xl font-bold mb-1 text-white drop-shadow-md">{member.name}</h4>
                <p className="text-green-300 font-bold mb-3 text-lg drop-shadow-md">{member.role}</p>
                <p className="text-white italic text-lg drop-shadow-md">"{member.quote}"</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
