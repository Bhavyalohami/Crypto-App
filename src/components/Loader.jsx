import { Spinner, Text, VStack } from "@chakra-ui/react";
import React from "react";

const Loader = () => {
  return (
    <VStack minH="55vh" justifyContent="center" spacing="4">
      <Spinner thickness="3px" speed="0.65s" emptyColor="whiteAlpha.200" color="mint.300" size="xl" />
      <Text color="whiteAlpha.700">Syncing market data...</Text>
    </VStack>
  );
};

export default Loader;
