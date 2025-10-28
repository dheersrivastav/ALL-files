




import React from 'react'
import{ easeInOut, motion} from 'framer-motion'

export default function AnimatedCircleCarouse  () {
  return (
  <>
<motion.div  

drag
whileDrag={{
  scale:0.8
}}
dragConstraints={{
  left:0,
  right:0,
  top:0,
  bottom:0
}}
// dragDirectionLock='true'
initial={{
  x:0
}}
animate={{
x:[0,600,600,0,0],
y:[0,0,300,300,0],
rotate:[0,360,0,-360,0]
}}
transition={{
  duration:2,
  delay:1,
  repeat:2
}}
className ='border h-30 w-30 bg-red-600'
>
  </motion.div>

   <motion.div
    className=' rounded-full h-32 w-32   bg-black'
   initial={{
    opacity:0,y:0
   }}
   animate={{
   
    x:800,
    skew:1.5,
    rotate:360
   }}
   transition={{
    duration:4,
    repeat:2,
    delay:7
   }}
>
    
     </motion.div>


     <motion.div
     className='h-40 w-40  rounded-md bg-black'
      animate={{
        scale:[1,5,5,1,1],
        rotate:[0,0,180,180,0],
        borderRadius:["0%","0%","50%","50%","0%"]
      }}
      transition={{
        duration:2,
        ease:easeInOut,
        repeat:1,
        delay:1
      }}
     >


     </motion.div>

<motion.div
className='bg-red-500 h-40 w-40'
animate={{
    //  x:[0,0,200,200,0],
    //  y:[0,0,100,100,0],
     rotate:[0,0,180,180,0],
     scale:[1,5,5,1,1],
     borderRadius:["0%","0%","50%","50%","0%"]

}}

transition={{
      delay:1,
      repeat:1,
      duration:2
}}

>
  <button>CLICKN ME</button>
</motion.div>







     {/* <div className="flex items-center justify-center min-h-screen bg-black"> */}
      {/* <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <motion.path
          d="M 50 100 L 100 50 L 150 100 L 100 150 Z"
          fill="url(#gradient)"
          stroke="white"
          strokeWidth="5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          // transition={transition}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff416c" />
            <stop offset="100%" stopColor="#ff4b2b" />
          </linearGradient>
        </defs>
      </svg>
    </div> */}
   </>
  )
}






















// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const images = [
//   { src: '/src/assets/download.jpeg', label: 'Footballer' },
//   { src: '/src/assets/images (1).jpeg', label: 'Singer' },
//   { src: '/src/assets/images.jpeg', label: 'Dancer' },
// ];

// const variants = {
//   enter: (direction) => ({
//     y: 200, // Starts lower
//     x: direction > 0 ? 100 : -100, // Adds angled movement
//     opacity: 0,
//     scale: 0.8,
//     rotate: direction > 0 ? -10 : 10, // Adds slight rotation
//   }),
//   center: { y: 0, x: 0, opacity: 1, scale: 1, rotate: 0 },
//   exit: (direction) => ({
//     y: -200, // Moves upward smoothly
//     x: direction > 0 ? -100 : 100, // Exits at an angle
//     opacity: 0,
//     scale: 0.8,
//     rotate: direction > 0 ? 10 : -10, // Rotates out
//   }),
// };

// export default function AnimatedCircleCarousel() {
//   const [[index, direction], setIndex] = useState([0, 0]);

//   const paginate = (dir) => {
//     setIndex(([prevIndex]) => {
//       const newIndex = (prevIndex + dir + images.length) % images.length;
//       return [newIndex, dir];
//     });
//   };

//   return (
//     <div className="flex flex-row items-center justify-center min-h-screen bg-gray-100">
//       {/* Image Container */}
//       <div
//         className="relative w-96 h-96 rounded-full overflow-hidden border-4 border-gray-400 cursor-pointer"
//         onClick={() => paginate(1)}
//       >
//         <AnimatePresence initial={false} custom={direction}>
//           <motion.img
//             key={images[index].src}
//             src={images[index].src}
//             custom={direction}
//             variants={variants}
//             initial="enter"
//             animate="center"
//             exit="exit"
//             transition={{ duration: 2, ease: "easeInOut" }} // Slower transition
//             className="absolute w-full h-full object-cover rounded-full"
//           />
//         </AnimatePresence>
//       </div>

//       {/* Label Container */}
//       <div className="ml-6 h-10 overflow-hidden relative">
//         <AnimatePresence mode="wait">
//           <motion.p
//             key={images[index].label}
//             initial={{ x: 20, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             exit={{ x: -20, opacity: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-4xl font-semibold"
//           >
//             {images[index].label}
//           </motion.p>
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }
