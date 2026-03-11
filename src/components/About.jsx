import { motion } from 'framer-motion'

const features = [
  { icon: '🎯', title: 'Puntualidad garantizada', desc: 'Llegamos a la hora acordada, siempre.' },
  { icon: '🔬', title: 'Productos certificados', desc: 'Formulaciones seguras y aprobadas para uso en interiores.' },
  { icon: '⏱️', title: 'Efecto duradero', desc: 'Más de 6 meses de protección con una sola aplicación.' },
  { icon: '🛡️', title: 'Experiencia comprobada', desc: '4.9 estrellas en Google — nuestros clientes lo confirman.' },
]

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative py-24 lg:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-[#0F2419]" style={{ opacity: 0.92 }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="/maps_photo_1.jpg"
                alt="Vector Control Panamá en campo"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2419]/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#4CAF6E] text-white rounded-2xl p-5 shadow-2xl shadow-[#4CAF6E]/30">
              <div className="font-heading font-bold text-3xl">4.9</div>
              <div className="text-sm font-medium opacity-90">★★★★★ Google</div>
            </div>
            {/* Accent border */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#4CAF6E]/30 rounded-2xl" />
          </motion.div>

          {/* Right: content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block text-[#4CAF6E] text-xs font-semibold tracking-widest uppercase mb-4"
            >
              ¿Quiénes somos?
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight mb-6"
            >
              Expertos en
              <span className="text-[#4CAF6E]"> proteger</span>
              <br />lo que más importa.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/60 text-lg leading-relaxed mb-10"
            >
              En Vector Control Panamá nos especializamos en el control profesional de plagas
              para hogares, empresas y locales comerciales. Utilizamos productos de última generación,
              sin olor y de larga duración, garantizando resultados que nuestros clientes comprueban
              mes tras mes.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex gap-3 items-start p-4 bg-white/5 rounded-xl border border-white/10 hover:border-[#4CAF6E]/30 transition-colors"
                >
                  <span className="text-2xl flex-shrink-0">{f.icon}</span>
                  <div>
                    <div className="font-semibold text-white text-sm mb-0.5">{f.title}</div>
                    <div className="text-white/50 text-xs leading-relaxed">{f.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
