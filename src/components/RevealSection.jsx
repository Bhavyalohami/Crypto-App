import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";
import React from "react";
import { useInView } from "react-intersection-observer";

const MotionBox = motion(Box);

const variants = {
  rise: { hidden: { opacity: 0.78, y: 34, scale: 0.99 }, visible: { opacity: 1, y: 0, scale: 1 } },
  left: { hidden: { opacity: 0.78, x: -38 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0.78, x: 38 }, visible: { opacity: 1, x: 0 } },
  zoom: { hidden: { opacity: 0.78, scale: 0.94 }, visible: { opacity: 1, scale: 1 } },
};

const RevealSection = ({ children, variant = "rise", delay = 0, ...props }) => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.03, rootMargin: "80px 0px" });

  return (
    <MotionBox
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants[variant] || variants.rise}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay }}
      willChange="transform, opacity"
      {...props}
    >
      {children}
    </MotionBox>
  );
};

export default RevealSection;
