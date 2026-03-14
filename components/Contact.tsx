import { motion } from 'framer-motion'

const contactItems = [
  { icon: '📍', title: 'Location', content: 'Jetpur, Gujarat, India', link: null },
  { icon: '📞', title: 'Phone', content: '+91 81286 24071', link: 'tel:+918128624071' },
  { icon: '🕐', title: 'Business Hours', content: 'Mon–Sat: 9 AM – 7 PM\nSunday: 10 AM – 4 PM', link: null },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-8 md:px-14" style={{ background: '#0E0E0E' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="inline-flex items-center gap-2 mb-3 justify-center" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#E10000' }}>
            <span className="h-px w-8 bg-red-600 opacity-40" />Get In Touch<span className="h-px w-8 bg-red-600 opacity-40" />
          </p>
          <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(42px,6vw,72px)', lineHeight: 0.95 }}>
            Contact <span style={{ color: '#E10000' }}>Us</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <motion.div
            className="overflow-hidden"
            style={{ border: '1px solid rgba(225,0,0,0.2)' }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29641.69737082671!2d70.60965655!3d21.7571659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3958241e3e7e7a33%3A0xd2d1d9d5fb8c3e6!2sJetpur%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%" height="400"
              style={{ display: 'block', border: 0, filter: 'grayscale(80%) invert(90%) contrast(85%)' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="Jetpur Gujarat Map"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {contactItems.map((item, i) => (
              <motion.div
                key={item.title}
                className="flex gap-4 items-start pb-6"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i + 0.2 }}
              >
                <motion.div
                  className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-xl"
                  style={{ background: 'rgba(225,0,0,0.1)', border: '1px solid rgba(225,0,0,0.3)' }}
                  whileHover={{ background: 'rgba(225,0,0,0.2)', scale: 1.05 }}
                >
                  {item.icon}
                </motion.div>
                <div>
                  <strong className="block mb-1" style={{ fontFamily: 'Rajdhani', fontSize: 16 }}>{item.title}</strong>
                  {item.link ? (
                    <a href={item.link} className="text-sm hover:text-red-500 transition-colors" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>
                      {item.content}
                    </a>
                  ) : (
                    <span className="text-sm whitespace-pre-line" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.content}</span>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.a
              href="https://wa.me/918128624071?text=Hello%2C%20I%20am%20interested%20in%20a%20car%20from%20Jay%20Alkhdhani%20Car%20World."
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 no-underline"
              style={{
                background: '#25D366', color: '#fff', padding: '14px 28px', width: 'fit-content',
                fontFamily: 'Rajdhani', fontSize: 15, letterSpacing: 1,
                clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
              }}
              whileHover={{ filter: 'brightness(1.12)', y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
