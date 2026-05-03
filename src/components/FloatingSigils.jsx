import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";
import React from "react";

const MotionBox = motion(Box);

const FloatingSigils = () => {
  const items = [
    { label: "BTC", top: "12%", left: "8%", color: "plasma.400" },
    { label: "ETH", top: "72%", left: "18%", color: "flare.500" },
    { label: "AI", top: "18%", right: "14%", color: "mint.300" },
    { label: "RWA", top: "68%", right: "6%", color: "amber.300" },
  ];

  return (
    <Box position="absolute" inset="0" pointerEvents="none" display={{ base: "none", md: "block" }}>
      {items.map((item, index) => (
        <MotionBox
          key={item.label}
          position="absolute"
          {...item}
          color={item.color}
          border="1px solid"
          borderColor="currentColor"
          px="3"
          py="2"
          fontWeight="900"
          fontSize="xs"
          letterSpacing="2px"
          bg="rgba(9,6,15,.62)"
          boxShadow="0 0 28px currentColor"
          animate={{ y: [0, index % 2 ? 18 : -18, 0], rotate: [0, index % 2 ? 4 : -4, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
        >
          {item.label}
        </MotionBox>
      ))}
    </Box>
  );
};

export default FloatingSigils;
