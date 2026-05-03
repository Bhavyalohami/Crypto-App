import React, { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Container,
  HStack,
  Heading,
  Image,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiMaximize2, FiThermometer } from "react-icons/fi";
import Error from "./Error";
import Loader from "./Loader";
import { formatCurrency, formatPercent } from "../utils/formatters";
import heatmapArt from "../assets/market-heatmap.svg";
import PlasmaRibbon from "./PlasmaRibbon";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchCoins } from "../utils/api";

const Heatmap = () => {
  const [coins, setCoins] = useState([]);
  const [mode, setMode] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchHeatmap = async () => {
      try {
        const data = await fetchCoins({ currency: "usd", perPage: 60 });
        setCoins(data);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchHeatmap();
  }, []);

  const filtered = useMemo(() => {
    if (mode === "gainers") return coins.filter((coin) => coin.price_change_percentage_24h >= 0);
    if (mode === "decliners") return coins.filter((coin) => coin.price_change_percentage_24h < 0);
    return coins;
  }, [coins, mode]);

  const maxCap = Math.max(...coins.map((coin) => coin.market_cap || 0), 1);

  if (error) return <Error />;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <RevealSection variant="zoom">
        <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "8" }} overflow="hidden" position="relative">
          <Box position="absolute" inset="0" bg="radial-gradient(circle at 76% 20%, rgba(255,122,26,.28), transparent 30%), radial-gradient(circle at 16% 80%, rgba(25,200,255,.22), transparent 28%)" />
          <PulseField density={16} />
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="8" alignItems="center">
            <Box position="relative" zIndex="1">
              <Badge bg="flare.500" color="white" mb="5">Market heatmap</Badge>
              <Heading fontSize={{ base: "4xl", md: "6xl" }} lineHeight=".92" letterSpacing="0">
                See market pressure in one scan.
              </Heading>
              <Text color="whiteAlpha.700" mt="5" maxW="2xl" fontSize={{ base: "md", md: "lg" }}>
                Competitor-grade heatmap view sized by market cap and colored by 24h performance.
              </Text>
            </Box>
            <Image src={heatmapArt} alt="Crypto market heatmap artwork" w="full" border="1px solid" borderColor="whiteAlpha.200" />
          </SimpleGrid>
        </Box>
        </RevealSection>

        <PlasmaRibbon />

        <HStack justify="space-between" align={{ base: "flex-start", md: "center" }} flexDir={{ base: "column", md: "row" }}>
          <HStack bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="1">
            {[
              ["all", "All"],
              ["gainers", "Gainers"],
              ["decliners", "Decliners"],
            ].map(([value, label]) => (
              <Button
                key={value}
                onClick={() => setMode(value)}
                bg={mode === value ? "mint.300" : "transparent"}
                color={mode === value ? "ink.900" : "whiteAlpha.800"}
                _hover={{ bg: mode === value ? "mint.300" : "whiteAlpha.100" }}
                size="sm"
              >
                {label}
              </Button>
            ))}
          </HStack>
          <HStack color="whiteAlpha.700">
            <FiThermometer color="#8ee7c7" />
            <Text>Block size follows market cap</Text>
          </HStack>
        </HStack>

        {loading ? (
          <Loader />
        ) : (
          <RevealSection>
          <Box display="grid" gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)", xl: "repeat(6, 1fr)" }} gap="3">
            {filtered.map((coin) => {
              const positive = coin.price_change_percentage_24h >= 0;
              const size = Math.max(130, Math.min(260, 110 + (coin.market_cap / maxCap) * 190));
              return (
                <Box
                  as={Link}
                  to={`/coin/${coin.id}`}
                  key={coin.id}
                  minH={`${size}px`}
                  bg={positive ? "rgba(142, 231, 199, 0.92)" : "rgba(255, 77, 53, 0.9)"}
                  color={positive ? "ink.900" : "white"}
                  p="4"
                  display="flex"
                  flexDir="column"
                  justifyContent="space-between"
                  _hover={{ transform: "translateY(-4px)", boxShadow: "0 18px 40px rgba(0,0,0,.32)" }}
                  transition="all .2s ease"
                >
                  <HStack justify="space-between">
                    <Image src={coin.image} alt={coin.name} boxSize="8" />
                    <FiMaximize2 />
                  </HStack>
                  <Box>
                    <Text fontWeight="900" fontSize="xl" noOfLines={1}>{coin.symbol.toUpperCase()}</Text>
                    <Text fontWeight="900" fontSize="2xl">{formatPercent(coin.price_change_percentage_24h)}</Text>
                    <Text opacity=".78" fontSize="sm">{formatCurrency(coin.current_price, "usd")}</Text>
                  </Box>
                </Box>
              );
            })}
          </Box>
          </RevealSection>
        )}
      </VStack>
    </Container>
  );
};

export default Heatmap;
