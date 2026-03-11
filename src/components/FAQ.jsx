import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border-b border-white/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left gap-4 group"
      >
        <span className="font-heading font-semibold text-white text-base lg:text-lg group-hover:text-[#4CAF6E] transition-colors">
          {question}
        </span>
        <div className={`w-8 h-8 flex-shrink-0 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${open ? 'bg-[#4CAF6E] border-[#4CAF6E] rotate-45' : 'group-hover:border-[#4CAF6E]'}`}>
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/60 leading-relaxed text-sm lg:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-24 lg:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute inset-0 bg-[#0F2419]" />
      {/* Decorative */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#4CAF6E]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#4CAF6E] text-xs font-semibold tracking-widest uppercase mb-4"
          >
            Preguntas frecuentes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-bold text-4xl lg:text-5xl text-white"
          >
            Resolvemos
            <span className="text-[#4CAF6E]"> tus dudas</span>
          </motion.h2>
        </div>

        <div>
          {siteConfig.faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14 p-8 bg-white/5 border border-white/10 rounded-2xl"
        >
          <p className="text-white/60 mb-4">¿Tienes alguna otra pregunta?</p>
          <a
            href={siteConfig.business.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#4CAF6E] font-semibold hover:text-[#6DD88A] transition-colors"
          >
            Escríbenos por WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
