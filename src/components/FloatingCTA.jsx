import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Zap } from 'lucide-react'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col gap-2"
        >
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-energie text-blanc font-sans text-[10px] md:text-xs font-semibold tracking-wider uppercase px-3 py-2 md:px-5 md:py-2.5 shadow-lg shadow-energie/25 hover:bg-energie-dark transition-colors duration-200"
          >
            <Zap size={12} />
            Essai Gratuit
          </Link>
          <Link
            to="/cours#planning"
            className="flex items-center gap-2 bg-acier text-blanc font-sans text-[10px] md:text-xs font-semibold tracking-wider uppercase px-3 py-2 md:px-5 md:py-2.5 hover:bg-acier-clair transition-colors duration-200"
          >
            <Calendar size={12} />
            Planning
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
