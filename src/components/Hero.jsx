import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import Hamburger3D from './Hamburger3D';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-400 rounded-full mix-blend-screen filter blur-3xl animate-blob shadow-2xl shadow-yellow-400/50"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-orange-400 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000 shadow-2xl shadow-orange-400/50"></div>
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-red-400 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000 shadow-2xl shadow-red-400/50"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-4 items-center w-full">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white z-10 lg:mt-0"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-8xl font-bold mb-6 leading-tight tracking-tight drop-shadow-2xl"
            >
              IL SAPORE CHE
              <span className="block text-yellow-300 drop-shadow-[0_0_30px_rgba(253,224,71,0.7)]">TI MORDE</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl mb-10 text-orange-50 font-light leading-relaxed drop-shadow-lg"
            >
              Ingredienti freschi, sapori autentici. 
              Ogni morso è un'esperienza indimenticabile.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
                className="bg-yellow-400 text-orange-900 px-10 py-4 font-semibold text-base tracking-wide hover:bg-yellow-300 transition-all shadow-[0_0_30px_rgba(251,191,36,0.6)] hover:shadow-[0_0_40px_rgba(251,191,36,0.8)] uppercase rounded-xl"
              >
                Scopri il Menu
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contatti').scrollIntoView({ behavior: 'smooth' })}
                className="bg-transparent border-2 border-white text-white px-10 py-4 font-semibold text-base tracking-wide hover:bg-white hover:text-orange-600 transition-all shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] uppercase rounded-xl"
              >
                Contattaci
              </motion.button>
            </motion.div>

            {/* Taglines eleganti */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 space-y-2"
            >
              <p className="text-yellow-200 text-base font-medium tracking-wide">🔥 Qualità artigianale dal 2020</p>
              <p className="text-yellow-200 text-base font-medium tracking-wide">⭐ Ingredienti premium selezionati</p>
              <p className="text-yellow-200 text-base font-medium tracking-wide">👨‍🍳 L'eccellenza in ogni morso</p>
            </motion.div>
          </motion.div>

          {/* Right - 3D Hamburger */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-[300px] md:h-[450px] lg:h-[600px] w-full pointer-events-none"
          >
            <Canvas shadows className="!w-full !h-full pointer-events-auto">
              <PerspectiveCamera makeDefault position={[0, 3, 6]} fov={50} />
              
              {/* Luci */}
              <ambientLight intensity={0.6} />
              <directionalLight
                position={[5, 5, 5]}
                intensity={1.2}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
              />
              <pointLight position={[-5, 3, 0]} intensity={0.8} color="#FFA500" />
              <pointLight position={[5, -3, 0]} intensity={0.6} color="#FFD700" />
              <spotLight
                position={[0, 5, 5]}
                angle={0.3}
                penumbra={1}
                intensity={1}
                castShadow
              />

              <Hamburger3D />
              
              <Environment preset="sunset" />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 2.5}
              />
            </Canvas>
          </motion.div>
          
          {/* Scroll indicator - moved below burger */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="lg:col-span-2 text-yellow-200 text-center pb-8 lg:pb-0"
          >
            <p className="mb-2 font-medium text-sm tracking-widest uppercase drop-shadow-lg">Scorri per esplorare</p>
            <svg
              className="w-6 h-6 mx-auto"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
