import React, { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'

const MenuButton = () => {
    return (
        <div className='grid h-screen place-content-center bg-gradient-to-br from-violet-500 to-indigo-500'>
            <AnimatedHamburgerButton />
        </div>
    )
}

const AnimatedHamburgerButton = () => {
    const [active, setActive] = useState(false);

    return (
       <MotionConfig transition={{duration:0.6,ease:"easeInOut"}}>
        <motion.button initial={false} onClick={() => setActive((pv) => !pv)} animate={active ? "open" : "closed"}
        className='relative h-20 w-20 bg-white/40 transition-colors rounded-full hover:bg-white/20' >
            <motion.span style={{ left: "50%", top: "35%", x: "-50%", y: "-50%" }}
                 
                className='absolute h-1 w-10 bg-white'
                variants={{open:{rotate:["0deg","0deg","45deg"],top:["35%","50%","50%"]},
                closed:{rotate:["45deg","0deg","0deg"],top:["50%","50%","35%"]}}}
                
                ></motion.span>

            <motion.span style={{ left: "50%", top: "50%", x: "-50%", y: "-50%" }}
                className='absolute h-1 w-10 bg-white'
                variants={{open:{rotate:["0deg","0deg","-45deg"]},closed:{rotate:["-45deg","0deg","0deg"]}}}
                ></motion.span>

            <motion.span style={{ left: "calc(50% + 10px)", bottom: "35%", x: "-50%", y: "50%" }}
                className='absolute h-1 w-5 bg-white'
                variants={{open:{rotate:["0deg","0deg","45deg"],left:"50%",bottom:["35%","50%","50%"]},closed:{rotate:["45deg","0deg","0deg"],left:"calc(50% + 10px)",bottom:["50%","50%","35%"]}}}
                ></motion.span>
        </motion.button>
        </MotionConfig>
    )

}

export default MenuButton