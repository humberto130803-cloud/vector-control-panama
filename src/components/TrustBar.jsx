import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#1A3A2A] border-y border-[#4CAF6E]/20 py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.trustItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center lg:border-r lg:border-white/10 last:border-0 py-2"
            >
              <span className="font-heading font-bold text-2xl lg:text-3xl text-[#4CAF6E]">{item.value}</span>
              <span className="text-white/50 text-xs mt-1 tracking-wide uppercase">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
