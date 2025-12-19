import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const menuItems = [
  {
    id: 1,
    name: 'Classic Bite',
    description: 'Il nostro classico: manzo 100%, cheddar, lattuga, pomodoro, cipolla, salsa speciale',
    price: '€8.90',
    image: '🍔',
    badge: 'Bestseller',
    color: 'from-orange-400 to-orange-600'
  },
  {
    id: 2,
    name: 'Bacon Explosion',
    description: 'Doppio manzo, bacon croccante, doppio cheddar, cipolla caramellata, salsa BBQ',
    price: '€11.90',
    image: '🥓',
    badge: 'Speciale',
    color: 'from-red-400 to-red-600'
  },
  {
    id: 3,
    name: 'Veggie Delight',
    description: 'Burger vegetale, avocado, rucola, pomodori secchi, maionese vegana',
    price: '€9.50',
    image: '🥬',
    badge: 'Vegetariano',
    color: 'from-green-400 to-green-600'
  },
  {
    id: 4,
    name: 'Spicy Inferno',
    description: 'Manzo piccante, jalapeños, formaggio pepper jack, salsa sriracha',
    price: '€10.50',
    image: '🌶️',
    badge: 'Piccante',
    color: 'from-red-500 to-orange-600'
  },
  {
    id: 5,
    name: 'Truffle King',
    description: 'Manzo premium, formaggio brie, funghi trifolati, salsa al tartufo',
    price: '€14.90',
    image: '👑',
    badge: 'Premium',
    color: 'from-yellow-600 to-yellow-800'
  },
  {
    id: 6,
    name: 'Chicken Crunch',
    description: 'Pollo croccante, insalata iceberg, bacon, salsa caesar',
    price: '€9.90',
    image: '🐔',
    badge: 'Pollo',
    color: 'from-yellow-400 to-yellow-600'
  },
  {
    id: 7,
    name: 'Double Trouble',
    description: 'Triplo manzo, triplo formaggio, bacon, cipolla fritta, salsa speciale',
    price: '€13.90',
    image: '💪',
    badge: 'XL',
    color: 'from-orange-600 to-red-700'
  },
  {
    id: 8,
    name: 'Fish Deluxe',
    description: 'Filetto di pesce croccante, insalata, pomodoro, salsa tartara',
    price: '€10.90',
    image: '🐟',
    badge: 'Mare',
    color: 'from-blue-400 to-blue-600'
  }
];

const sides = [
  { name: 'Patatine Classiche', price: '€3.50', icon: '🍟' },
  { name: 'Onion Rings', price: '€4.00', icon: '🧅' },
  { name: 'Nuggets (6pz)', price: '€5.50', icon: '🍗' },
  { name: 'Insalata Mista', price: '€4.50', icon: '🥗' }
];

const drinks = [
  { name: 'Coca Cola', price: '€2.50', icon: '🥤' },
  { name: 'Birra Artigianale', price: '€5.00', icon: '🍺' },
  { name: 'Milkshake', price: '€4.50', icon: '🥛' },
  { name: 'Acqua', price: '€1.50', icon: '💧' }
];

export default function Menu() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-amber-100 via-yellow-50 to-amber-100 relative overflow-hidden">
      {/* Top Bun texture pattern */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_50%,rgba(217,119,6,0.3)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(217,119,6,0.3)_0%,transparent_50%)]"></div>
      
      {/* Sesame seeds scattered effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-[10%] w-2 h-2 bg-amber-800 rounded-full"></div>
        <div className="absolute top-20 left-[25%] w-2 h-2 bg-amber-800 rounded-full"></div>
        <div className="absolute top-16 left-[45%] w-2 h-2 bg-amber-800 rounded-full"></div>
        <div className="absolute top-12 left-[70%] w-2 h-2 bg-amber-800 rounded-full"></div>
        <div className="absolute top-24 left-[85%] w-2 h-2 bg-amber-800 rounded-full"></div>
        <div className="absolute top-32 left-[15%] w-2 h-2 bg-amber-800 rounded-full"></div>
        <div className="absolute top-28 left-[60%] w-2 h-2 bg-amber-800 rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2 
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-5xl md:text-7xl font-bold text-orange-900 mb-6 drop-shadow-lg"
          >
            Il Nostro Menu
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-2 bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 mx-auto mb-6 rounded-full shadow-lg"
          />
          <p className="text-xl text-orange-800 max-w-2xl mx-auto font-medium">
            Creazioni artigianali che ridefiniscono l'esperienza del burger gourmet
          </p>
        </motion.div>

        {/* Burgers Grid */}
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {menuItems.map((menuItem) => (
            <motion.div
              key={menuItem.id}
              variants={item}
              whileHover={{ 
                y: -15, 
                rotateY: 5,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="relative group"
              style={{ perspective: 1000 }}
            >
              <div className="bg-white rounded-2xl overflow-hidden cursor-pointer border-2 border-orange-300 hover:border-orange-500 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-orange-400/50">
                {/* Top accent like melted cheese */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative h-52 bg-gradient-to-br from-orange-100 via-yellow-100 to-orange-100 flex items-center justify-center overflow-hidden">
                  {/* Animated background gradient */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-orange-200/50 via-yellow-200/50 to-red-200/50"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  />
                  
                  <motion.div 
                    className="text-9xl relative z-10 filter drop-shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                    whileHover={{ 
                      scale: 1.3, 
                      rotate: [0, -5, 5, -5, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    {menuItem.image}
                  </motion.div>
                  
                  {menuItem.badge && (
                    <motion.span 
                      initial={{ x: 100 }}
                      animate={{ x: 0 }}
                      className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-orange-600 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-lg z-20"
                    >
                      {menuItem.badge}
                    </motion.span>
                  )}
                  
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                  />
                </div>
                
                <div className="p-6 bg-gradient-to-b from-white to-orange-50/50 relative">
                  {/* Decorative line like lettuce layer */}
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-green-400/50 to-transparent"></div>
                  
                  <motion.h3 
                    className="text-xl font-bold text-orange-900 mb-3 tracking-tight group-hover:text-orange-700 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    {menuItem.name}
                  </motion.h3>
                  <p className="text-gray-900 mb-6 min-h-[60px] text-base leading-relaxed font-medium">
                    {menuItem.description}
                  </p>
                  <div className="flex justify-between items-center pt-4 border-t border-orange-200">
                    <motion.span 
                      className="text-2xl font-bold text-orange-600 drop-shadow-sm"
                      whileHover={{ scale: 1.1 }}
                    >
                      {menuItem.price}
                    </motion.span>
                    <motion.button
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 10px 30px rgba(249,115,22,0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2 rounded-lg text-xs font-bold tracking-wide transition-all duration-300 shadow-lg shadow-orange-500/30"
                    >
                      ORDINA
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Sides and Drinks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-20">
          {/* Contorni */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
            className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl p-10 border border-yellow-600/30 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_40px_rgba(251,191,36,0.3)] transition-all duration-500"
          >
            <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-8 tracking-tight">
              Contorni
            </h3>
            <div className="space-y-2">
              {sides.map((side, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    x: 12, 
                    scale: 1.03,
                    backgroundColor: "rgba(251, 191, 36, 0.1)"
                  }}
                  className="flex justify-between items-center py-5 px-5 border-b border-yellow-600/20 last:border-0 group cursor-pointer rounded-lg transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <motion.span 
                      className="text-4xl filter drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      {side.icon}
                    </motion.span>
                    <span className="text-gray-300 font-semibold text-lg group-hover:text-yellow-400 transition-colors">{side.name}</span>
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">{side.price}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bevande */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
            className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl p-10 border border-yellow-600/30 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_40px_rgba(251,191,36,0.3)] transition-all duration-500"
          >
            <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-8 tracking-tight">
              Bevande
            </h3>
            <div className="space-y-2">
              {drinks.map((drink, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    x: 12, 
                    scale: 1.03,
                    backgroundColor: "rgba(251, 191, 36, 0.1)"
                  }}
                  className="flex justify-between items-center py-5 px-5 border-b border-yellow-600/20 last:border-0 group cursor-pointer rounded-lg transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <motion.span 
                      className="text-4xl filter drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      {drink.icon}
                    </motion.span>
                    <span className="text-gray-300 font-semibold text-lg group-hover:text-yellow-400 transition-colors">{drink.name}</span>
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">{drink.price}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Menu Combos */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 relative overflow-hidden rounded-2xl"
        >
          {/* Animated background */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-orange-600 via-red-600 to-orange-600"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ backgroundSize: '200% 100%' }}
          />
          
          {/* Glowing orbs */}
          <div className="absolute inset-0">
            <motion.div 
              className="absolute top-1/2 left-1/4 w-64 h-64 bg-yellow-400/30 rounded-full filter blur-3xl"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div 
              className="absolute top-1/2 right-1/4 w-64 h-64 bg-orange-400/30 rounded-full filter blur-3xl"
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.5, 0.3, 0.5]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
          
          <div className="relative z-10 p-16 text-center">
            <motion.h3 
              className="text-5xl font-bold mb-4 tracking-tight text-yellow-300 drop-shadow-[0_0_30px_rgba(253,224,71,0.8)]"
              animate={{ 
                textShadow: [
                  '0 0 30px rgba(253,224,71,0.8)',
                  '0 0 50px rgba(253,224,71,1)',
                  '0 0 30px rgba(253,224,71,0.8)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Menu Combo Speciale
            </motion.h3>
            <p className="text-orange-50 text-xl mb-8 font-light">
              Burger + Contorno + Bevanda a partire da
            </p>
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-7xl font-black text-yellow-300 mb-10 drop-shadow-[0_0_40px_rgba(253,224,71,0.9)]"
            >
              €12.90
            </motion.div>
            <motion.button
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 0 50px rgba(251,191,36,1)"
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 0 30px rgba(251,191,36,0.6)',
                  '0 0 50px rgba(251,191,36,0.9)',
                  '0 0 30px rgba(251,191,36,0.6)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-yellow-400 text-gray-900 px-14 py-5 rounded-full font-bold text-lg tracking-wider hover:bg-yellow-300 transition-all uppercase"
            >
              🔥 Ordina il Combo 🔥
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
