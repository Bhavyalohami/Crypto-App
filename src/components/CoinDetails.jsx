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
import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import { FiStar } from "react-icons/fi";
import Loader from "./Loader";
import Error from "./Error";
import Chart from "./Chart";
import { currencySymbols, formatCompact, formatCurrency, formatPercent, stripHtml } from "../utils/formatters";
import { isWatched, toggleWatchlist } from "../utils/watchlist";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchCoinDetails } from "../utils/api";

const ranges = ["24h", "7d", "14d", "30d", "60d", "365d", "max"];
const currencies = ["inr", "usd", "eur"];

const CoinDetails = () => {
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currency, setCurrency] = useState("inr");
  const [days, setDays] = useState("24h");
  const [chartArray, setChartArray] = useState([]);
  const [watched, setWatched] = useState(false);
  const params = useParams();

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        setLoading(true);
        const data = await fetchCoinDetails(params.id, currency, days);
        setCoin(data.coin);
        setChartArray(data.chart);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchCoin();
  }, [params.id, currency, days]);

  useEffect(() => {
    setWatched(isWatched(params.id));
  }, [params.id]);

  const rangeValue = useMemo(() => {
    if (!coin?.market_data) return 50;
    const low = coin.market_data.low_24h?.[currency];
    const high = coin.market_data.high_24h?.[currency];
    const current = coin.market_data.current_price?.[currency];
    if (!low || !high || high === low) return 50;
    return ((current - low) / (high - low)) * 100;
  }, [coin, currency]);

  if (error) return <Error />;
  if (loading || !coin) return <Loader />;

  const market = coin.market_data;
  const description = stripHtml(coin.description?.en || "").slice(0, 520);
  const updated = market.last_updated ? new Date(market.last_updated).toLocaleString() : "Unavailable";
  const change = market.market_cap_change_percentage_24h;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <Button as={Link} to="/coins" leftIcon={<FiArrowLeft />} alignSelf="flex-start" variant="ghost" color="whiteAlpha.800">
          Back to coins
        </Button>

        <RevealSection>
        <Grid templateColumns={{ base: "1fr", xl: "0.95fr 1.55fr" }} gap="6">
          <GridItem bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={8} />
            <Box position="relative" zIndex="1">
            <VStack align="stretch" spacing="6">
              <HStack justify="space-between" align="flex-start">
                <HStack align="center" spacing="4">
                  <Image src={coin.image.large} boxSize="16" objectFit="contain" alt={coin.name} />
                  <Box>
                    <HStack flexWrap="wrap">
                      <Heading size="xl">{coin.name}</Heading>
                      <Badge bg="mint.300" color="ink.900">#{coin.market_cap_rank}</Badge>
                    </HStack>
                    <Text color="whiteAlpha.600" textTransform="uppercase">{coin.symbol}</Text>
                  </Box>
                </HStack>
                <Button
                  leftIcon={<FiStar fill={watched ? "#07100f" : "transparent"} />}
                  bg={watched ? "mint.300" : "whiteAlpha.100"}
                  color={watched ? "ink.900" : "white"}
                  _hover={{ bg: watched ? "mint.400" : "whiteAlpha.200" }}
                  onClick={() => setWatched(toggleWatchlist(params.id).includes(params.id))}
                >
                  {watched ? "Watched" : "Watch"}
                </Button>
              </HStack>

              <Stat>
                <StatLabel color="whiteAlpha.600">Current price</StatLabel>
                <StatNumber fontSize={{ base: "4xl", md: "5xl" }}>{formatCurrency(market.current_price?.[currency], currency)}</StatNumber>
                <StatHelpText color={change >= 0 ? "mint.300" : "red.300"}>
                  <StatArrow type={change >= 0 ? "increase" : "decrease"} />
                  {formatPercent(change)} market cap change in 24h
                </StatHelpText>
              </Stat>

              <Box>
                <HStack justify="space-between" mb="2">
                  <Badge colorScheme="red">{formatCurrency(market.low_24h?.[currency], currency)}</Badge>
                  <Text color="whiteAlpha.600" fontSize="sm">24h range</Text>
                  <Badge colorScheme="green">{formatCurrency(market.high_24h?.[currency], currency)}</Badge>
                </HStack>
                <Progress value={rangeValue} bg="whiteAlpha.200" colorScheme="green" h="8px" />
              </Box>

              <SimpleGrid columns={{ base: 1, sm: 2 }} spacing="3">
                <Info label="Market cap" value={formatCurrency(market.market_cap?.[currency], currency)} />
                <Info label="24h volume" value={formatCurrency(market.total_volume?.[currency], currency)} />
                <Info label="Circulating" value={formatCompact(market.circulating_supply)} />
                <Info label="Max supply" value={formatCompact(market.max_supply)} />
                <Info label="All-time high" value={formatCurrency(market.ath?.[currency], currency)} />
                <Info label="All-time low" value={formatCurrency(market.atl?.[currency], currency)} />
              </SimpleGrid>
            </VStack>
            </Box>
          </GridItem>

          <GridItem bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }}>
            <VStack align="stretch" spacing="5">
              <HStack justify="space-between" align={{ base: "flex-start", md: "center" }} flexDir={{ base: "column", md: "row" }}>
                <Box>
                  <Text color="whiteAlpha.600">Price history</Text>
                  <Heading size="lg">{currencySymbols[currency]} chart</Heading>
                </Box>
                <HStack bg="whiteAlpha.100" p="1" overflowX="auto">
                  {currencies.map((item) => (
                    <Button
                      key={item}
                      size="sm"
                      onClick={() => setCurrency(item)}
                      bg={currency === item ? "mint.300" : "transparent"}
                      color={currency === item ? "ink.900" : "whiteAlpha.800"}
                      _hover={{ bg: currency === item ? "mint.300" : "whiteAlpha.200" }}
                      textTransform="uppercase"
                    >
                      {item}
                    </Button>
                  ))}
                </HStack>
              </HStack>

              <Box h={{ base: "310px", md: "430px" }}>
                <Chart arr={chartArray} currency={currencySymbols[currency]} days={days} />
              </Box>

              <HStack overflowX="auto" bg="whiteAlpha.100" p="1">
                {ranges.map((range) => (
                  <Button
                    key={range}
                    size="sm"
                    onClick={() => setDays(range)}
                    bg={days === range ? "mint.300" : "transparent"}
                    color={days === range ? "ink.900" : "whiteAlpha.800"}
                    _hover={{ bg: days === range ? "mint.300" : "whiteAlpha.200" }}
                  >
                    {range}
                  </Button>
                ))}
              </HStack>
            </VStack>
          </GridItem>
        </Grid>
        </RevealSection>

        <RevealSection variant="left">
        <Grid templateColumns={{ base: "1fr", lg: "1.2fr 0.8fr" }} gap="6">
          <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }}>
            <Heading size="md" mb="3">Asset briefing</Heading>
            <Text color="whiteAlpha.700" lineHeight="1.8">{description || "No briefing is available for this asset."}</Text>
          </Box>
          <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }}>
            <Heading size="md" mb="4">Reference</Heading>
            <VStack align="stretch" spacing="3">
              <Info label="Genesis date" value={coin.genesis_date || "NA"} />
              <Info label="Hashing" value={coin.hashing_algorithm || "NA"} />
              <Info label="Last updated" value={updated} />
              {coin.links?.homepage?.[0] && (
                <Button as="a" href={coin.links.homepage[0]} target="_blank" rel="noreferrer" rightIcon={<FiExternalLink />} bg="mint.300" color="ink.900" _hover={{ bg: "mint.400" }}>
                  Official website
                </Button>
              )}
            </VStack>
          </Box>
        </Grid>
        </RevealSection>
      </VStack>
    </Container>
  );
};

const Info = ({ label, value }) => (
  <Box bg="whiteAlpha.100" p="4">
    <Text color="whiteAlpha.600" fontSize="sm">{label}</Text>
    <Text fontWeight="800" mt="1" wordBreak="break-word">{value}</Text>
  </Box>
);

export default CoinDetails;
