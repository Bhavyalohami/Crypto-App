import React, { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Container,
  Grid,
  GridItem,
  HStack,
  Heading,
  Image,
  SimpleGrid,
  Stat,
  StatArrow,
  StatHelpText,
  StatNumber,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiBarChart2, FiColumns, FiGlobe, FiLayers, FiPieChart, FiShield, FiStar, FiThermometer, FiTrendingUp } from "react-icons/fi";
import { motion } from "framer-motion";
import Loader from "./Loader";
import Error from "./Error";
import heroSentinel from "../assets/hero-sentinel.svg";
import heatmapArt from "../assets/market-heatmap.svg";
import { formatCompact, formatCurrency, formatPercent } from "../utils/formatters";
import ThreeMarketCore from "./ThreeMarketCore";
import PlasmaRibbon from "./PlasmaRibbon";
import FloatingSigils from "./FloatingSigils";
import RevealSection from "./RevealSection";
import { fetchCoins, fetchExchanges, fetchGlobal } from "../utils/api";

const MotionBox = motion(Box);

const Home = () => {
  const [coins, setCoins] = useState([]);
  const [global, setGlobal] = useState(null);
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [coinsData, globalData, exchangesData] = await Promise.all([
          fetchCoins({ currency: "usd", perPage: 8 }),
          fetchGlobal(),
          fetchExchanges(5),
        ]);

        setCoins(coinsData);
        setGlobal(globalData);
        setExchanges(exchangesData);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const leadCoin = coins[0];
  const marketCap = global?.total_market_cap?.usd;
  const volume = global?.total_volume?.usd;
  const btcDominance = global?.market_cap_percentage?.btc;
  const activeCoins = global?.active_cryptocurrencies;

  const movers = useMemo(
    () =>
      [...coins]
        .sort((a, b) => Math.abs(b.price_change_percentage_24h || 0) - Math.abs(a.price_change_percentage_24h || 0))
        .slice(0, 4),
    [coins]
  );

  if (loading) return <Loader />;
  if (error) return <Error />;

  return (
    <Box>
      <Container maxW="7xl" py={{ base: "7", md: "12" }} px={{ base: "4", md: "6" }}>
        <RevealSection>
        <Grid templateColumns={{ base: "1fr", lg: "1.18fr 0.82fr" }} gap="6" alignItems="stretch">
          <GridItem
            minH={{ base: "760px", md: "720px", lg: "680px" }}
            bg="ink.800"
            border="1px solid"
            borderColor="whiteAlpha.200"
            p={{ base: "6", md: "8" }}
            overflow="hidden"
            position="relative"
            boxShadow="0 30px 90px rgba(255, 79, 31, 0.16)"
          >
            <Box position="absolute" inset="0" bg="radial-gradient(circle at 73% 24%, rgba(122,53,255,.42), transparent 31%), radial-gradient(circle at 12% 18%, rgba(255,122,26,.24), transparent 28%), linear-gradient(135deg, #09060f, #170d26 58%, #09060f)" />
            <ThreeMarketCore />
            <FloatingSigils />
            <Text
              position="absolute"
              top={{ base: "88px", md: "56px" }}
              left={{ base: "18px", md: "34px" }}
              fontFamily="'Bebas Neue', Impact, sans-serif"
              fontSize={{ base: "4.8rem", sm: "6.5rem", md: "10rem", xl: "12rem" }}
              lineHeight=".78"
              color="whiteAlpha.300"
              pointerEvents="none"
            >
              MARKET
            </Text>
            <Text
              position="absolute"
              top={{ base: "170px", md: "172px", xl: "190px" }}
              left={{ base: "18px", md: "34px" }}
              fontFamily="'Bebas Neue', Impact, sans-serif"
              fontSize={{ base: "3.8rem", sm: "5rem", md: "8rem", xl: "10rem" }}
              lineHeight=".78"
              color="transparent"
              pointerEvents="none"
              sx={{ WebkitTextStroke: "2px rgba(255,122,26,.72)" }}
            >
              HUNTER
            </Text>
            <VStack align="flex-start" spacing="6" position="relative" zIndex="1" maxW="2xl">
              <Badge bg="flare.500" color="white" px="3" py="1">Plasma crypto terminal</Badge>
              <Box pt={{ base: "255px", sm: "230px", md: "260px", lg: "245px" }}>
                <Heading fontSize={{ base: "3xl", sm: "4xl", md: "6xl" }} lineHeight="0.94" letterSpacing="0">
                  Hunt signal across every market cycle.
                </Heading>
                <Text mt="5" color="whiteAlpha.700" fontSize={{ base: "sm", md: "lg" }} maxW="2xl">
                  XCrypto combines prices, heatmaps, categories, watchlists, comparisons, exchange trust, and portfolio planning in one premium research suite.
                </Text>
              </Box>
              <HStack spacing="3" flexWrap="wrap" w="full">
                <Button as={Link} to="/coins" bg="mint.300" color="ink.900" rightIcon={<FiArrowRight />} _hover={{ bg: "mint.400" }} size={{ base: "sm", md: "md" }}>
                  Explore coins
                </Button>
                <Button as={Link} to="/heatmap" variant="outline" borderColor="whiteAlpha.300" color="white" rightIcon={<FiShield />} _hover={{ bg: "whiteAlpha.100" }} size={{ base: "sm", md: "md" }}>
                  Open heatmap
                </Button>
              </HStack>
              <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing="3" w="full">
                <Metric icon={FiGlobe} label="Market cap" value={formatCompact(marketCap)} />
                <Metric icon={FiBarChart2} label="24h volume" value={formatCompact(volume)} />
                <Metric icon={FiTrendingUp} label="BTC dominance" value={formatPercent(btcDominance)} />
                <Metric icon={FiShield} label="Active assets" value={formatCompact(activeCoins)} />
              </SimpleGrid>
            </VStack>
            <MotionBox
              position="absolute"
              right={{ base: "-205px", sm: "-150px", md: "-88px", xl: "-40px" }}
              bottom={{ base: "-125px", md: "-205px" }}
              w={{ base: "390px", sm: "430px", md: "560px", xl: "620px" }}
              opacity={{ base: ".26", sm: ".42", md: ".5" }}
              animate={{ y: [0, -18, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image src={heroSentinel} alt="XCrypto market hunter artwork" />
            </MotionBox>
          </GridItem>

          <GridItem bg="ink.700" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "6" }}>
            <HStack justify="space-between" mb="5">
              <Box>
                <Text color="whiteAlpha.600" fontSize="sm">Market leader</Text>
                <Heading size="lg">{leadCoin?.name}</Heading>
              </Box>
              <Image src={leadCoin?.image} alt={leadCoin?.name} boxSize="12" />
            </HStack>
            <Stat>
              <StatNumber fontSize="4xl">{formatCurrency(leadCoin?.current_price, "usd")}</StatNumber>
              <StatHelpText color={leadCoin?.price_change_percentage_24h >= 0 ? "mint.300" : "red.300"}>
                <StatArrow type={leadCoin?.price_change_percentage_24h >= 0 ? "increase" : "decrease"} />
                {formatPercent(leadCoin?.price_change_percentage_24h)} in 24h
              </StatHelpText>
            </Stat>
            <VStack align="stretch" spacing="3" mt="8">
              {movers.map((coin) => (
                <HStack key={coin.id} as={Link} to={`/coin/${coin.id}`} p="4" bg="whiteAlpha.100" justify="space-between" _hover={{ bg: "whiteAlpha.200" }}>
                  <HStack>
                    <Image src={coin.image} alt={coin.name} boxSize="8" />
                    <Box>
                      <Text fontWeight="700">{coin.name}</Text>
                      <Text color="whiteAlpha.600" textTransform="uppercase" fontSize="xs">{coin.symbol}</Text>
                    </Box>
                  </HStack>
                  <Text color={coin.price_change_percentage_24h >= 0 ? "mint.300" : "red.300"} fontWeight="800">
                    {formatPercent(coin.price_change_percentage_24h)}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </GridItem>
        </Grid>
        </RevealSection>

        <RevealSection delay={0.05}>
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" mt="6">
          <Panel title="Top coins">
            <VStack align="stretch" spacing="0">
              {coins.slice(0, 6).map((coin, index) => (
                <MarketRow key={coin.id} coin={coin} index={index + 1} />
              ))}
            </VStack>
          </Panel>
          <Panel title="Trusted exchanges">
            <VStack align="stretch" spacing="0">
              {exchanges.map((exchange) => (
                <HStack key={exchange.id} as="a" href={exchange.url} target="_blank" rel="noreferrer" py="4" borderBottom="1px solid" borderColor="whiteAlpha.100" justify="space-between">
                  <HStack>
                    <Image src={exchange.image} alt={exchange.name} boxSize="9" />
                    <Box>
                      <Text fontWeight="800">{exchange.name}</Text>
                      <Text color="whiteAlpha.600" fontSize="sm">Trust rank #{exchange.trust_score_rank}</Text>
                    </Box>
                  </HStack>
                  <Badge colorScheme={exchange.trust_score >= 8 ? "green" : "orange"}>{exchange.trust_score}/10</Badge>
                </HStack>
              ))}
            </VStack>
          </Panel>
        </SimpleGrid>
        </RevealSection>

        <PlasmaRibbon />

        <RevealSection variant="left">
        <Grid templateColumns={{ base: "1fr", lg: "0.95fr 1.05fr" }} gap="6" mt="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} overflow="hidden">
            <Badge bg="flare.500" color="white" mb="5">Heatmap scanner</Badge>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} lineHeight=".96" letterSpacing="0">
              Visual market pressure, not another flat table.
            </Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              Inspired by competitor heatmaps, XCrypto now gives you a color-coded market map for spotting leaders, laggards, and sector shifts quickly.
            </Text>
            <Button as={Link} to="/heatmap" mt="6" bg="flare.500" color="white" rightIcon={<FiArrowRight />} _hover={{ bg: "flare.400" }}>
              Launch heatmap
            </Button>
          </Box>
          <Image src={heatmapArt} alt="Crypto heatmap generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </Grid>
        </RevealSection>

        <PlasmaRibbon flipped />

        <RevealSection variant="zoom">
        <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} mt="6">
          <HStack justify="space-between" align={{ base: "flex-start", md: "center" }} flexDir={{ base: "column", md: "row" }} mb="5">
            <Box>
              <Text color="mint.300" fontWeight="800">Research toolkit</Text>
              <Heading size="lg">Go beyond a price table</Heading>
            </Box>
            <Button as={Link} to="/insights" rightIcon={<FiArrowRight />} bg="mint.300" color="ink.900" _hover={{ bg: "mint.400" }}>
              Open insights
            </Button>
          </HStack>
          <SimpleGrid columns={{ base: 1, md: 2, xl: 5 }} spacing="4">
            <ToolCard icon={FiStar} title="Watchlist" text="Save assets and keep your shortlist close." to="/watchlist" />
            <ToolCard icon={FiThermometer} title="Heatmap" text="Spot market pressure by size and color." to="/heatmap" />
            <ToolCard icon={FiLayers} title="Categories" text="Scan sectors, narratives, and market-cap concentration." to="/categories" />
            <ToolCard icon={FiColumns} title="Compare" text="Put three assets side by side before forming a view." to="/compare" />
            <ToolCard icon={FiPieChart} title="Portfolio Lab" text="Plan allocation targets and rebalance gaps." to="/portfolio" />
          </SimpleGrid>
        </Box>
        </RevealSection>
      </Container>
    </Box>
  );
};

const Metric = ({ icon: Icon, label, value }) => (
  <Box bg="rgba(255,255,255,0.08)" border="1px solid" borderColor="whiteAlpha.200" p="4">
    <HStack color="mint.300" mb="3">
      <Icon />
      <Text fontSize="sm">{label}</Text>
    </HStack>
    <Text fontSize="2xl" fontWeight="900">{value}</Text>
  </Box>
);

const Panel = ({ title, children }) => (
  <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "6" }}>
    <Heading size="md" mb="3">{title}</Heading>
    {children}
  </Box>
);

const ToolCard = ({ icon: Icon, title, text, to }) => (
  <Box as={Link} to={to} bg="whiteAlpha.100" border="1px solid" borderColor="whiteAlpha.100" p="5" _hover={{ borderColor: "mint.300", bg: "whiteAlpha.200" }}>
    <HStack color="mint.300" mb="4">
      <Icon />
      <Text color="white" fontWeight="900">{title}</Text>
    </HStack>
    <Text color="whiteAlpha.700" lineHeight="1.7">{text}</Text>
  </Box>
);

const MarketRow = ({ coin, index }) => (
  <HStack as={Link} to={`/coin/${coin.id}`} py="4" borderBottom="1px solid" borderColor="whiteAlpha.100" justify="space-between" _hover={{ color: "mint.300" }}>
    <HStack>
      <Text color="whiteAlpha.500" w="7">#{index}</Text>
      <Image src={coin.image} alt={coin.name} boxSize="8" />
      <Box>
        <Text fontWeight="800">{coin.name}</Text>
        <Text color="whiteAlpha.600" textTransform="uppercase" fontSize="xs">{coin.symbol}</Text>
      </Box>
    </HStack>
    <Box textAlign="right">
      <Text fontWeight="800">{formatCurrency(coin.current_price, "usd")}</Text>
      <Text color={coin.price_change_percentage_24h >= 0 ? "mint.300" : "red.300"} fontSize="sm">
        {formatPercent(coin.price_change_percentage_24h)}
      </Text>
    </Box>
  </HStack>
);

export default Home;
