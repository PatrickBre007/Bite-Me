import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer id="contatti" className="bg-gradient-to-b from-amber-800 via-amber-900 to-amber-950 text-white border-t-4 border-orange-600 relative">
      {/* Bottom bun texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_bottom,rgba(217,119,6,0.3)_0%,transparent_70%)]"></div>
      
      {/* Transition from meat layer */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-red-900 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 mb-4"
            >
              <span className="text-4xl">🍔</span>
              <h3 className="text-3xl font-bold text-orange-400">BITE ME</h3>
            </motion.div>
            <p className="text-gray-100 mb-4 font-medium">
              Il burger che ti morde prima che tu possa morderlo.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter', 'tiktok'].map((social) => (
                <motion.a
                  key={social}
                  whileHover={{ scale: 1.2, color: '#FB923C' }}
                  href="#"
                  className="text-2xl hover:text-orange-400 transition-colors"
                >
                  {social === 'facebook' && '📘'}
                  {social === 'instagram' && '📸'}
                  {social === 'twitter' && '🐦'}
                  {social === 'tiktok' && '🎵'}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contatti */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white tracking-wide">Contatti</h4>
            <ul className="space-y-3 text-white font-medium">
              <li className="flex items-center">
                <span className="mr-2">📍</span>
                Via del Gusto 123, Milano
              </li>
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                +39 02 1234 5678
              </li>
              <li className="flex items-center">
                <span className="mr-2">✉️</span>
                info@biteme.it
              </li>
              <li className="flex items-center">
                <span className="mr-2">🕐</span>
                Lun-Dom: 11:00 - 23:00
              </li>
            </ul>
          </div>

          {/* Link Rapidi */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white tracking-wide">Link Rapidi</h4>
            <ul className="space-y-2">
              {['Menu', 'Chi Siamo', 'Come Lavoriamo', 'Carriere', 'Blog', 'FAQ'].map((link) => (
                <li key={link}>
                  <motion.a
                    whileHover={{ x: 5, color: '#FB923C' }}
                    href="#"
                    className="text-gray-100 hover:text-orange-400 transition-all font-medium"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white tracking-wide">Newsletter</h4>
            <p className="text-white mb-4 font-medium">
              Iscriviti per ricevere offerte esclusive!
            </p>
            <div className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="La tua email"
                className="px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Iscriviti
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-200 text-sm mb-4 md:mb-0 font-medium">
              © 2024 Bite Me. Tutti i diritti riservati.
            </p>
            <div className="flex space-x-6">
              {['Privacy Policy', 'Termini di Servizio', 'Cookie Policy'].map((link) => (
                <motion.a
                  key={link}
                  whileHover={{ color: '#FB923C' }}
                  href="#"
                  className="text-gray-200 text-sm hover:text-orange-400 transition-colors font-medium"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slogan finale */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 py-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-white"
        >
          🔥 Bite Me - Dove Ogni Morso È Un'Esperienza! 🔥
        </motion.p>
      </div>
    </footer>
  );
}
