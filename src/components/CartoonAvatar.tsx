'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

export default function CartoonAvatar() {
  const { language } = useLanguage()

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        duration: 1.2, 
        type: "spring", 
        stiffness: 100,
        damping: 15 
      }}
      className="relative w-80 h-80 mx-auto"
    >
      {/* Avatar Container */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 2, -2, 0]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="relative w-full h-full"
      >
        {/* Head */}
        <motion.div
          className="absolute top-8 left-1/2 transform -translate-x-1/2 w-48 h-48 bg-gradient-to-b from-yellow-300 to-yellow-400 rounded-full border-4 border-yellow-500"
          animate={{ 
            scale: [1, 1.02, 1],
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          {/* Face Features */}
          {/* Eyes */}
          <div className="absolute top-16 left-8 w-6 h-8 bg-white rounded-full">
            <div className="absolute top-2 left-2 w-3 h-3 bg-black rounded-full animate-pulse"></div>
          </div>
          <div className="absolute top-16 right-8 w-6 h-8 bg-white rounded-full">
            <div className="absolute top-2 left-2 w-3 h-3 bg-black rounded-full animate-pulse"></div>
          </div>
          
          {/* Glasses */}
          <motion.div
            className="absolute top-14 left-4 w-14 h-10 border-4 border-gray-800 rounded-full"
            animate={{ 
              rotate: [0, 1, -1, 0],
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          ></motion.div>
          <motion.div
            className="absolute top-14 right-4 w-14 h-10 border-4 border-gray-800 rounded-full"
            animate={{ 
              rotate: [0, -1, 1, 0],
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          ></motion.div>
          <div className="absolute top-18 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gray-800"></div>
          
          {/* Nose */}
          <div className="absolute top-24 left-1/2 transform -translate-x-1/2 w-4 h-6 bg-yellow-400 rounded-full"></div>
          
          {/* Mouth */}
          <motion.div
            className="absolute top-32 left-1/2 transform -translate-x-1/2 w-12 h-6 border-b-4 border-gray-800 rounded-full"
            animate={{ 
              width: [12, 16, 12],
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          ></motion.div>
          
          {/* Hair */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-52 h-16 bg-gradient-to-b from-gray-800 to-gray-900 rounded-full"></div>
        </motion.div>
        
        {/* Body */}
        <div className="absolute top-52 left-1/2 transform -translate-x-1/2 w-40 h-32 bg-gradient-to-b from-violet-500 to-violet-600 rounded-t-3xl">
          {/* Shirt collar */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-8 bg-violet-400 rounded-t-full"></div>
        </div>
        
        {/* Arms */}
        <motion.div
          className="absolute top-56 left-8 w-8 h-20 bg-gradient-to-b from-yellow-300 to-yellow-400 rounded-full transform rotate-12 origin-top"
          animate={{ 
            rotate: [12, 20, 12],
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        ></motion.div>
        <motion.div
          className="absolute top-56 right-8 w-8 h-20 bg-gradient-to-b from-yellow-300 to-yellow-400 rounded-full transform -rotate-12 origin-top"
          animate={{ 
            rotate: [-12, -20, -12],
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        ></motion.div>
        
        {/* Creative Tools Floating Around */}
        <motion.div
          animate={{ 
            x: [0, 20, 0],
            y: [0, -20, 0],
            rotate: [0, 360, 0],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-4 left-4 text-3xl"
        >
          🎨
        </motion.div>
        
        <motion.div
          animate={{ 
            x: [0, -15, 0],
            y: [0, 15, 0],
            rotate: [0, -360, 0],
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-8 right-4 text-2xl"
        >
          ✏️
        </motion.div>
        
        <motion.div
          animate={{ 
            x: [0, 10, 0],
            y: [0, -10, 0],
            rotate: [0, 180, 0],
          }}
          transition={{ 
            duration: 7, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-4 left-8 text-2xl"
        >
          🖌️
        </motion.div>
        
        <motion.div
          animate={{ 
            x: [0, -10, 0],
            y: [0, 10, 0],
            rotate: [0, -180, 0],
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-8 right-8 text-3xl"
        >
          📐
        </motion.div>
      </motion.div>
      
      {/* Glowing Effect */}
      <motion.div
        animate={{ 
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute inset-0 bg-gradient-to-r from-violet/20 to-magenta/20 rounded-full blur-xl"
      ></motion.div>
    </motion.div>
  )
}