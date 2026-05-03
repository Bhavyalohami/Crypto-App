import React, { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Box,
  Container,
  Grid,
  GridItem,
  HStack,
  Heading,
  Image,
  Progress,
  SimpleGrid,
  Stat,
  StatArrow,
  StatHelpText,
  StatLabel,
  StatNumber,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiActivity, FiCompass, FiGlobe, FiTrendingUp } from "react-icons/fi";
import Error from "./Error";
import Loader from "./Loader";
import { formatCompact, formatCurrency, formatPercent } from "../utils/formatters";
import categoryArt from "../assets/category-rings.svg";
import PlasmaRibbon from "./PlasmaRibbon";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchCoins, fetchGlobal, fetchTrending } from "../utils/api";

const Insights = () => {
  const [global, setGlobal] = useState(null);
  const [trending, setTrending] = useState([]);
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const [globalData, trendingData, coinsData] = await Promise.all([
          fetchGlobal(),
          fetchTrending(),
          fetchCoins({ currency: "usd", order: "volume_desc", perPage: 10 }),
        ]);

        setGlobal(globalData);
        setTrending(trendingData || []);
        setCoins(coinsData);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  const dominance = useMemo(() => {
    const percentages = global?.market_cap_percentage || {};
    return Object.entries(percentages)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6);
  }, [global]);

  if (error) return <Error />;
  if (loading) return <Loader />;

  const capChange = global?.market_cap_change_percentage_24h_usd;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <HStack justify="space-between" align={{ base: "flex-start", lg: "flex-end" }} flexDir={{ base: "column", lg: "row" }}>
          <Box>
            <Text color="mint.300" fontWeight="800">Market insights</Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0">Signals worth checking first</Heading>
            <Text color="whiteAlpha.700" mt="3" maxW="2xl">
              A concise read on global crypto conditions, trending assets, and where trading activity is clustering.
            </Text>
          </Box>
          <HStack bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="4">
            <FiCompass color="#8ee7c7" />
            <Text color="whiteAlpha.700">Live data, refreshed on page load</Text>
          </HStack>
        </HStack>

        <RevealSection variant="right">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={12} />
            <Box position="relative" zIndex="1">
            <Text color="flare.500" fontWeight="900">Signal board</Text>
            <Heading size="xl" mt="2">Trending, dominance, and volume in one pass.</Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              Competitor homepages surface trending coins and market pulse panels. XCrypto packages those signals into a dedicated insights workspace.
            </Text>
            </Box>
          </Box>
          <Image src={categoryArt} alt="Market insights generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        <PlasmaRibbon />

        <RevealSection>
        <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing="4">
          <Signal icon={FiGlobe} label="Total market cap" value={formatCurrency(global?.total_market_cap?.usd, "usd")} />
          <Signal icon={FiActivity} label="24h volume" value={formatCurrency(global?.total_volume?.usd, "usd")} />
          <Signal icon={FiTrendingUp} label="Market cap change" value={formatPercent(capChange)} tone={capChange >= 0 ? "green" : "red"} />
          <Signal icon={FiCompass} label="Markets tracked" value={formatCompact(global?.markets)} />
        </SimpleGrid>
        </RevealSection>

        <Grid templateColumns={{ base: "1fr", xl: "1.15fr 0.85fr" }} gap="6">
          <GridItem bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "6" }}>
            <Heading size="md" mb="5">Trending searches</Heading>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing="3">
              {trending.map(({ item }, index) => (
                <HStack
                  as={Link}
                  to={`/coin/${item.id}`}
                  key={item.id}
                  bg="whiteAlpha.100"
                  border="1px solid"
                  borderColor="whiteAlpha.100"
                  p="4"
                  justify="space-between"
                  _hover={{ borderColor: "mint.300", bg: "whiteAlpha.200" }}
                >
                  <HStack>
                    <Text color="whiteAlpha.500" w="7">#{index + 1}</Text>
                    <Image src={item.small} alt={item.name} boxSize="8" />
                    <Box>
                      <Text fontWeight="900">{item.name}</Text>
                      <Text textTransform="uppercase" color="whiteAlpha.600" fontSize="xs">{item.symbol}</Text>
                    </Box>
                  </HStack>
                  <Badge bg="mint.300" color="ink.900">Rank {item.market_cap_rank || "NA"}</Badge>
                </HStack>
              ))}
            </SimpleGrid>
          </GridItem>

          <GridItem bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "6" }}>
            <Heading size="md" mb="5">Dominance map</Heading>
            <VStack align="stretch" spacing="5">
              {dominance.map(([symbol, value]) => (
                <Box key={symbol}>
                  <HStack justify="space-between" mb="2">
                    <Text textTransform="uppercase" fontWeight="800">{symbol}</Text>
                    <Text color="mint.300">{formatPercent(value)}</Text>
                  </HStack>
                  <Progress value={value} h="8px" bg="whiteAlpha.200" colorScheme="green" />
                </Box>
              ))}
            </VStack>
          </GridItem>
        </Grid>

        <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "6" }}>
          <Heading size="md" mb="5">High-volume assets</Heading>
          <VStack align="stretch" spacing="0">
            {coins.map((coin) => (
              <HStack key={coin.id} as={Link} to={`/coin/${coin.id}`} py="4" borderBottom="1px solid" borderColor="whiteAlpha.100" justify="space-between">
                <HStack>
                  <Image src={coin.image} alt={coin.name} boxSize="9" />
                  <Box>
                    <Text fontWeight="900">{coin.name}</Text>
                    <Text color="whiteAlpha.600" textTransform="uppercase" fontSize="xs">{coin.symbol}</Text>
                  </Box>
                </HStack>
                <HStack spacing={{ base: "4", md: "10" }}>
                  <Box textAlign="right">
                    <Text color="whiteAlpha.600" fontSize="sm">Volume</Text>
                    <Text fontWeight="800">{formatCurrency(coin.total_volume, "usd")}</Text>
                  </Box>
                  <Stat w="24" textAlign="right">
                    <StatHelpText color={coin.price_change_percentage_24h >= 0 ? "mint.300" : "red.300"} m="0">
                      <StatArrow type={coin.price_change_percentage_24h >= 0 ? "increase" : "decrease"} />
                      {formatPercent(coin.price_change_percentage_24h)}
                    </StatHelpText>
                  </Stat>
                </HStack>
              </HStack>
            ))}
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

const Signal = ({ icon: Icon, label, value, tone }) => (
  <Stat bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="5">
    <HStack color={tone === "red" ? "red.300" : "mint.300"} mb="3">
      <Icon />
      <StatLabel color="whiteAlpha.700">{label}</StatLabel>
    </HStack>
    <StatNumber fontSize="2xl">{value}</StatNumber>
  </Stat>
);

export default Insights;
