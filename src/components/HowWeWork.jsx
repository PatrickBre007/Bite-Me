import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function HowWeWork() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const steps = [
    {
      number: '01',
      title: 'Selezione Ingredienti',
      description: 'Scegliamo solo i migliori ingredienti da fornitori locali certificati. Carne 100% italiana, verdure fresche di giornata.',
      icon: '🥩',
      color: 'from-red-500 to-orange-500'
    },
    {
      number: '02',
      title: 'Preparazione Artigianale',
      description: 'Ogni burger è preparato al momento con tecniche artigianali. Niente precotti, niente surgelati.',
      icon: '👨‍🍳',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      number: '03',
      title: 'Cottura Perfetta',
      description: 'Grill ad alta temperatura per una cottura uniforme. La carne rimane succosa all\'interno, croccante fuori.',
      icon: '🔥',
      color: 'from-yellow-500 to-red-600'
    },
    {
      number: '04',
      title: 'Assemblaggio Creativo',
      description: 'Ogni layer è posizionato strategicamente per bilanciare sapori e consistenze. È una scienza.',
      icon: '🎨',
      color: 'from-green-500 to-yellow-500'
    },
    {
      number: '05',
      title: 'Controllo Qualità',
      description: 'Prima di servire, ogni burger passa un rigoroso controllo qualità. Solo la perfezione esce dalla nostra cucina.',
      icon: '✅',
      color: 'from-blue-500 to-green-500'
    },
    {
      number: '06',
      title: 'Servizio Express',
      description: 'Il tuo burger arriva caldo, fresco e perfetto. Garantiamo la massima velocità senza compromessi sulla qualità.',
      icon: '🚀',
      color: 'from-purple-500 to-orange-500'
    }
  ];

  return (
    <section id="come-lavoriamo" className="py-24 bg-gradient-to-b from-red-900 via-red-800 to-red-900 relative overflow-hidden">
      {/* Meat texture pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(127,29,29,0.5)_0%,transparent_50%),radial-gradient(circle_at_70%_60%,rgba(127,29,29,0.5)_0%,transparent_50%)]"></div>
      
      {/* Grill marks effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 right-0 h-2 bg-black transform rotate-45"></div>
        <div className="absolute top-1/2 left-0 right-0 h-2 bg-black transform -rotate-45"></div>
      </div>
      
      {/* Transition from green lettuce */}
      <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-amber-900 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-orange-300 mb-6 tracking-tight drop-shadow-lg">
            Come Lavoriamo
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-400 via-red-400 to-orange-400 mx-auto mb-6 shadow-lg"></div>
          <p className="text-xl text-white max-w-3xl mx-auto font-medium drop-shadow-md">
            Il nostro processo in 6 fasi garantisce eccellenza in ogni creazione
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-red-950/80 to-red-900/80 backdrop-blur-md rounded-lg overflow-hidden h-full border border-orange-400/30 hover:border-orange-400 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-500 group">
                {/* Header with gradient */}
                <div className="bg-gradient-to-br from-orange-600/30 to-red-600/30 p-8 relative transition-colors duration-500">
                  <div className="absolute top-4 left-4 text-5xl font-bold opacity-10 text-orange-300">
                    {step.number}
                  </div>
                  <div className="text-5xl mb-4 text-center relative z-10">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-center relative z-10 text-white tracking-tight drop-shadow-md">
                    {step.title}
                  </h3>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-white text-lg leading-relaxed font-medium drop-shadow-md">
                    {step.description}
                  </p>
                </div>

                {/* Step number badge */}
                <div className="absolute -top-4 -right-4 bg-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-black text-xl shadow-lg border-4 border-white">
                  {step.number}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Extra Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl shadow-2xl p-10 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-extrabold mb-6 text-yellow-300">
                Il Nostro Impegno
              </h3>
              <div className="space-y-4 text-lg">
                <div className="flex items-start">
                  <span className="text-3xl mr-4">🌱</span>
                  <div>
                    <h4 className="font-bold mb-1">Sostenibilità</h4>
                    <p className="text-orange-100">Packaging 100% biodegradabile e compostabile</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-3xl mr-4">🤝</span>
                  <div>
                    <h4 className="font-bold mb-1">Fornitori Locali</h4>
                    <p className="text-orange-100">Collaboriamo con aziende agricole del territorio</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-3xl mr-4">🔬</span>
                  <div>
                    <h4 className="font-bold mb-1">Ricerca & Sviluppo</h4>
                    <p className="text-orange-100">Innoviamo costantemente le nostre ricette</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-3xl mr-4">⚡</span>
                  <div>
                    <h4 className="font-bold mb-1">Velocità</h4>
                    <p className="text-orange-100">Dal tuo ordine al tavolo in meno di 10 minuti</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-3xl font-bold mb-6 text-yellow-300 text-center">
                Certificazioni
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <div className="text-4xl mb-2">🏆</div>
                  <p className="font-semibold text-sm">ISO 9001</p>
                </div>
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <div className="text-4xl mb-2">✅</div>
                  <p className="font-semibold text-sm">HACCP</p>
                </div>
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <div className="text-4xl mb-2">🌍</div>
                  <p className="font-semibold text-sm">Bio Certificato</p>
                </div>
                <div className="bg-white/20 rounded-xl p-4 text-center">
                  <div className="text-4xl mb-2">⭐</div>
                  <p className="font-semibold text-sm">5 Stelle</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
