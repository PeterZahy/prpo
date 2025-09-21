'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function ProfilePhoto() {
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
      {/* Profile Photo Container */}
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
        {/* Main Profile Photo */}
        <motion.div
          className="relative w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-transparent bg-gradient-to-r from-violet via-magenta to-yellow p-1"
          whileHover={{ 
            scale: 1.05,
            borderColor: ['#8B5CF6', '#EC4899', '#EAB308', '#8B5CF6'],
            transition: { duration: 2, repeat: Infinity }
          }}
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-gray-200">
            <Image
              src="https://z-cdn-media.chatglm.cn/files/da4b6c14-e01b-44ae-9944-fe10dc33d357_Profile%20Photo%202%20After%20Rim%20Light.png?auth_key=1789973118-f5d322b58aec4947b27f6f03ab0bac1f-0-5fbf2e490986fec615c34f01e9c75fe9"
              alt="Peter Designs Profile"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
        
        {/* Floating Design Elements */}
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
        className="absolute inset-0 bg-gradient-to-r from-violet/20 via-magenta/20 to-yellow/20 rounded-full blur-xl"
      ></motion.div>
      
      {/* Animated Ring */}
      <motion.div
        animate={{ 
          rotate: 360,
          borderColor: ['#8B5CF6', '#EC4899', '#EAB308', '#8B5CF6'],
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute inset-0 w-80 h-80 rounded-full border-4 border-transparent"
        style={{
          background: 'linear-gradient(45deg, #8B5CF6, #EC4899, #EAB308)',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '2px'
        }}
      />
    </motion.div>
  )
}