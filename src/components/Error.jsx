import { Alert, AlertIcon, AlertTitle, Container } from "@chakra-ui/react";
import React from "react";

const Error = () => {
  return (
    <Container maxW="7xl" py="16">
      <Alert status="error" bg="red.900" color="white" border="1px solid" borderColor="red.400">
        <AlertIcon />
        <AlertTitle>Market data is unavailable right now. Please try again in a moment.</AlertTitle>
      </Alert>
    </Container>
  );
};

export default Error;
