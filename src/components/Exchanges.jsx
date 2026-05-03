import React, { useEffect, useState } from "react";
import {
  Badge,
  Box,
  Container,
  HStack,
  Heading,
  Image,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiExternalLink, FiShield } from "react-icons/fi";
import Loader from "./Loader";
import Error from "./Error";
import { formatCompact } from "../utils/formatters";
import exchangeArt from "../assets/exchange-vault.svg";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchExchanges as fetchExchangeMarkets } from "../utils/api";

const Exchanges = () => {
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadExchanges = async () => {
      try {
        const data = await fetchExchangeMarkets(24);
        setExchanges(data);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    loadExchanges();
  }, []);

  if (error) return <Error />;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <HStack justify="space-between" align={{ base: "flex-start", md: "flex-end" }} flexDir={{ base: "column", md: "row" }}>
          <Box>
            <Text color="mint.300" fontWeight="800">Exchange intelligence</Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0">Find trusted liquidity</Heading>
            <Text color="whiteAlpha.700" mt="3" maxW="2xl">
              Compare ranked exchanges by API health, trade volume, and market coverage.
            </Text>
          </Box>
          <HStack bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="4">
            <FiShield color="#8ee7c7" />
            <Text color="whiteAlpha.700">Powered by CoinPaprika exchange data</Text>
          </HStack>
        </HStack>

        <RevealSection variant="left">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={10} />
            <Box position="relative" zIndex="1">
            <Text color="mint.300" fontWeight="900">Liquidity vault</Text>
            <Heading size="xl" mt="2">Trust rank matters when volume gets loud.</Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              Exchange discovery now emphasizes trust score, rank, geography, and reported BTC volume so the page feels more like due diligence.
            </Text>
            </Box>
          </Box>
          <Image src={exchangeArt} alt="Exchange trust generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        {loading ? (
          <Loader />
        ) : (
          <RevealSection>
          <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing="4">
            {exchanges.map((exchange) => (
              <Box
                as="a"
                key={exchange.id}
                href={exchange.url}
                target="_blank"
                rel="noreferrer"
                bg="ink.800"
                border="1px solid"
                borderColor="whiteAlpha.200"
                p="5"
                transition="all 0.2s ease"
                _hover={{ transform: "translateY(-4px)", borderColor: "mint.300", bg: "ink.700" }}
              >
                <VStack align="stretch" spacing="5">
                  <HStack justify="space-between">
                    <HStack>
                      <Image src={exchange.image} boxSize="11" objectFit="contain" alt={exchange.name} />
                      <Box>
                        <Heading size="md" noOfLines={1}>{exchange.name}</Heading>
                        <Text color="whiteAlpha.600" fontSize="sm">{exchange.country || "Global"}</Text>
                      </Box>
                    </HStack>
                    <FiExternalLink color="#8ee7c7" />
                  </HStack>
                  <SimpleGrid columns={3} spacing="3">
                    <StatCard label="Rank" value={`#${exchange.trust_score_rank}`} />
                    <StatCard label="Trust" value={`${exchange.trust_score}/10`} />
                    <StatCard label="Volume" value={formatCompact(exchange.trade_volume_24h_btc)} />
                  </SimpleGrid>
                  <HStack justify="space-between">
                    <Text color="whiteAlpha.600" fontSize="sm">24h BTC volume</Text>
                    <Badge colorScheme={exchange.trust_score >= 8 ? "green" : "orange"}>{formatCompact(exchange.trade_volume_24h_btc)} BTC</Badge>
                  </HStack>
                </VStack>
              </Box>
            ))}
          </SimpleGrid>
          </RevealSection>
        )}
      </VStack>
    </Container>
  );
};

const StatCard = ({ label, value }) => (
  <Stat bg="whiteAlpha.100" p="3">
    <StatLabel color="whiteAlpha.600" fontSize="xs">{label}</StatLabel>
    <StatNumber fontSize="lg">{value}</StatNumber>
  </Stat>
);

export default Exchanges;
