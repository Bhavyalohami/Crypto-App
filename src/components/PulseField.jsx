import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";
import React from "react";

const MotionCircle = motion.circle;
const MotionPath = motion.path;

const PulseField = ({ density = 14 }) => {
  return (
    <Box position="absolute" inset="0" pointerEvents="none" overflow="hidden" opacity="0.8">
      <svg width="100%" height="100%" viewBox="0 0 900 520" preserveAspectRatio="none">
        <MotionPath
          d="M32 380C186 138 376 118 522 286C662 447 766 290 876 112"
          fill="none"
          stroke="#19c8ff"
          strokeWidth="2"
          strokeOpacity=".55"
          animate={{ pathLength: [0.15, 1, 0.15], opacity: [0.25, 0.85, 0.25] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <MotionPath
          d="M18 112C208 266 338 334 512 214C656 116 742 186 882 354"
          fill="none"
          stroke="#ff7a1a"
          strokeWidth="2"
          strokeOpacity=".55"
          animate={{ pathLength: [1, 0.25, 1], opacity: [0.8, 0.25, 0.8] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {Array.from({ length: density }).map((_, index) => (
          <MotionCircle
            key={index}
            cx={70 + ((index * 137) % 760)}
            cy={70 + ((index * 83) % 380)}
            r={index % 3 === 0 ? 9 : 5}
            fill={index % 2 ? "#b6ff3b" : "#ff7a1a"}
            animate={{
              y: [0, index % 2 ? 24 : -24, 0],
              x: [0, index % 3 ? -18 : 18, 0],
              opacity: [0.32, 0.95, 0.32],
            }}
            transition={{ duration: 4 + index * 0.22, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </Box>
  );
};

export default PulseField;
