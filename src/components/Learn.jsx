import React from "react";
import { Badge, Box, Container, HStack, Heading, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { FiBookOpen, FiLayers, FiLock, FiRefreshCw, FiShield, FiZap } from "react-icons/fi";
import learningArt from "../assets/learning-orbit.svg";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";

const lessons = [
  {
    icon: FiLayers,
    title: "Market cap",
    text: "Market cap is price multiplied by circulating supply. It helps compare asset size better than price alone.",
  },
  {
    icon: FiRefreshCw,
    title: "Volume",
    text: "Volume shows how much value changed hands over a period. Strong moves with weak volume deserve extra caution.",
  },
  {
    icon: FiShield,
    title: "Exchange trust",
    text: "Trust scores combine liquidity, trading activity, cybersecurity signals, and operational transparency.",
  },
  {
    icon: FiLock,
    title: "Self custody",
    text: "Holding assets in your own wallet reduces exchange counterparty risk, but makes key management your responsibility.",
  },
  {
    icon: FiZap,
    title: "Volatility",
    text: "Crypto can move sharply in both directions. Position sizing matters more than chasing the perfect entry.",
  },
  {
    icon: FiBookOpen,
    title: "Research loop",
    text: "Start with price, volume, market cap, supply, exchange quality, and project fundamentals before forming a view.",
  },
];

const checklist = [
  "What is the asset used for?",
  "How concentrated is token supply?",
  "Is daily volume healthy across trusted venues?",
  "Does the chart move with the broader market or independently?",
  "What could make the thesis wrong?",
];

const Learn = () => {
  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <RevealSection variant="right">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "6", md: "8" }} position="relative" overflow="hidden">
            <PulseField density={8} />
            <Box position="relative" zIndex="1">
            <Badge bg="mint.300" color="ink.900" mb="5">Crypto basics</Badge>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0" maxW="3xl">
              Learn the terms that make market screens useful.
            </Heading>
            <Text color="whiteAlpha.700" mt="4" maxW="2xl" lineHeight="1.8">
              XCrypto is built for research, so this page keeps the core concepts close to the data.
            </Text>
            </Box>
          </Box>
          <Image src={learningArt} alt="Crypto learning generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        <RevealSection>
        <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing="4">
          {lessons.map(({ icon: Icon, title, text }) => (
            <Box key={title} bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="5">
              <HStack color="mint.300" mb="4">
                <Icon />
                <Heading size="md" color="white">{title}</Heading>
              </HStack>
              <Text color="whiteAlpha.700" lineHeight="1.8">{text}</Text>
            </Box>
          ))}
        </SimpleGrid>
        </RevealSection>

        <RevealSection variant="zoom">
        <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }}>
          <Heading size="lg" mb="5">A practical research checklist</Heading>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing="3">
            {checklist.map((item, index) => (
              <HStack key={item} bg="whiteAlpha.100" p="4" align="flex-start">
                <Badge bg="mint.300" color="ink.900">{index + 1}</Badge>
                <Text color="whiteAlpha.800">{item}</Text>
              </HStack>
            ))}
          </SimpleGrid>
        </Box>
        </RevealSection>
      </VStack>
    </Container>
  );
};

export default Learn;
