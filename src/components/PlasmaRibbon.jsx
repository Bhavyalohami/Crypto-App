import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";
import React from "react";

const MotionPath = motion.path;
const MotionCircle = motion.circle;

const PlasmaRibbon = ({ flipped = false }) => {
  return (
    <Box
      position="relative"
      h={{ base: "88px", md: "130px" }}
      mx={{ base: "-6", md: "-10" }}
      my={{ base: "2", md: "5" }}
      overflow="hidden"
      transform={flipped ? "scaleY(-1)" : "none"}
    >
      <svg width="100%" height="100%" viewBox="0 0 1440 160" preserveAspectRatio="none">
        <MotionPath
          d="M-40 78C142 14 280 20 457 84C660 158 842 144 1036 72C1200 11 1324 28 1485 94V178H-40V78Z"
          fill="#ff7a1a"
          fillOpacity="0.88"
          animate={{ d: [
            "M-40 78C142 14 280 20 457 84C660 158 842 144 1036 72C1200 11 1324 28 1485 94V178H-40V78Z",
            "M-40 96C144 42 298 55 474 91C660 130 825 118 1030 54C1221 -6 1347 58 1485 76V178H-40V96Z",
            "M-40 78C142 14 280 20 457 84C660 158 842 144 1036 72C1200 11 1324 28 1485 94V178H-40V78Z",
          ] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <MotionPath
          d="M-40 102C168 56 313 72 493 111C681 152 842 125 1048 92C1244 60 1354 71 1485 121V178H-40V102Z"
          fill="#19c8ff"
          fillOpacity="0.72"
          animate={{ x: [0, -34, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        {Array.from({ length: 18 }).map((_, index) => (
          <MotionCircle
            key={index}
            cx={80 + index * 82}
            cy={64 + (index % 3) * 28}
            r={index % 2 ? 8 : 5}
            fill={index % 2 ? "#09060f" : "#b6ff3b"}
            animate={{ y: [0, index % 2 ? 12 : -10, 0], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.8 + index * 0.08, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </Box>
  );
};

export default PlasmaRibbon;
