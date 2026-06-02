import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { PageTransition } from '@/components/motion/PageTransition'

export const NotFound: React.FC = () => {
  const navigate = useNavigate()
  return (
    <PageTransition>
      <div className="min-h-screen bg-mist-100 flex items-center">
        <div className="max-w-container-tight mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-lg lg:text-display-xl font-semibold text-forest-500 leading-tight"
          >
            This source was never indexed.
          </motion.h1>
          <p className="mt-5 text-lg text-mist-500 max-w-[50ch] mx-auto leading-relaxed">
            The page you're after doesn't exist — but most B2B targets don't either. That's what
            we're here to fix.
          </p>
          <div className="mt-9 flex items-center justify-center gap-3">
            <Button onClick={() => navigate('/app')} leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to the campaign
            </Button>
            <Button variant="ghost" onClick={() => navigate('/')}>
              Or visit the landing page
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
