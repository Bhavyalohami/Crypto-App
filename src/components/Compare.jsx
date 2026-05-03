import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Container,
  Grid,
  HStack,
  Heading,
  Image,
  Progress,
  Select,
  SimpleGrid,
  Stat,
  StatArrow,
  StatHelpText,
  StatLabel,
  StatNumber,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiColumns } from "react-icons/fi";
import Error from "./Error";
import Loader from "./Loader";
import { formatCompact, formatCurrency, formatPercent } from "../utils/formatters";
import compareArt from "../assets/compare-grid.svg";
import PlasmaRibbon from "./PlasmaRibbon";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchCoins as fetchCoinMarkets } from "../utils/api";

const defaultIds = ["btc-bitcoin", "eth-ethereum", "sol-solana"];

const Compare = () => {
  const [coins, setCoins] = useState([]);
  const [selected, setSelected] = useState(defaultIds);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadCoins = async () => {
      try {
        const data = await fetchCoinMarkets({ currency: "usd", perPage: 80 });
        setCoins(data);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    loadCoins();
  }, []);

  const selectedCoins = useMemo(() => selected.map((id) => coins.find((coin) => coin.id === id)).filter(Boolean), [coins, selected]);
  const maxCap = Math.max(...selectedCoins.map((coin) => coin.market_cap || 0), 1);
  const maxVolume = Math.max(...selectedCoins.map((coin) => coin.total_volume || 0), 1);

  const updateSelected = (index, value) => {
    setSelected((current) => current.map((item, itemIndex) => (itemIndex === index ? value : item)));
  };

  if (error) return <Error />;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <HStack justify="space-between" align={{ base: "flex-start", lg: "flex-end" }} flexDir={{ base: "column", lg: "row" }}>
          <Box>
            <Text color="mint.300" fontWeight="800">Compare assets</Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0">Put coins side by side</Heading>
            <Text color="whiteAlpha.700" mt="3" maxW="2xl">
              Compare price, market cap, volume, supply, and short-term movement across major assets.
            </Text>
          </Box>
          <HStack bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="4">
            <FiColumns color="#8ee7c7" />
            <Text color="whiteAlpha.700">Choose any three top assets</Text>
          </HStack>
        </HStack>

        <RevealSection variant="right">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={9} />
            <Box position="relative" zIndex="1">
            <Text color="flare.500" fontWeight="900">Decision grid</Text>
            <Heading size="xl" mt="2">Price is only one column.</Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              Compare market cap, liquidity, supply, all-time highs, and momentum before you choose your next research target.
            </Text>
            </Box>
          </Box>
          <Image src={compareArt} alt="Coin comparison generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        <PlasmaRibbon flipped />

        {loading ? (
          <Loader />
        ) : (
          <>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing="4">
              {selected.map((id, index) => (
                <Select
                  key={`${id}-${index}`}
                  value={id}
                  onChange={(event) => updateSelected(index, event.target.value)}
                  bg="ink.800"
                  borderColor="whiteAlpha.300"
                >
                  {coins.map((coin) => (
                    <option key={`${coin.id}-${index}`} value={coin.id}>
                      {coin.name}
                    </option>
                  ))}
                </Select>
              ))}
            </SimpleGrid>

            <RevealSection>
            <Grid templateColumns={{ base: "1fr", xl: "repeat(3, 1fr)" }} gap="4">
              {selectedCoins.map((coin) => (
                <Box key={coin.id} bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="5">
                  <HStack justify="space-between" align="flex-start" mb="6">
                    <HStack>
                      <Image src={coin.image} alt={coin.name} boxSize="12" />
                      <Box>
                        <Heading size="lg">{coin.name}</Heading>
                        <Text color="whiteAlpha.600" textTransform="uppercase">{coin.symbol}</Text>
                      </Box>
                    </HStack>
                    <Text color="whiteAlpha.500">#{coin.market_cap_rank}</Text>
                  </HStack>
                  <Stat mb="5">
                    <StatLabel color="whiteAlpha.600">Price</StatLabel>
                    <StatNumber fontSize="3xl">{formatCurrency(coin.current_price, "usd")}</StatNumber>
                    <StatHelpText color={coin.price_change_percentage_24h >= 0 ? "mint.300" : "red.300"}>
                      <StatArrow type={coin.price_change_percentage_24h >= 0 ? "increase" : "decrease"} />
                      {formatPercent(coin.price_change_percentage_24h)} 24h
                    </StatHelpText>
                  </Stat>
                  <CompareBar label="Market cap" value={coin.market_cap} max={maxCap} display={formatCurrency(coin.market_cap, "usd")} />
                  <CompareBar label="Volume" value={coin.total_volume} max={maxVolume} display={formatCurrency(coin.total_volume, "usd")} />
                  <Info label="Circulating supply" value={formatCompact(coin.circulating_supply)} />
                  <Info label="Max supply" value={formatCompact(coin.max_supply)} />
                  <Info label="7d change" value={formatPercent(coin.price_change_percentage_7d_in_currency)} tone={coin.price_change_percentage_7d_in_currency >= 0 ? "mint.300" : "red.300"} />
                </Box>
              ))}
            </Grid>
            </RevealSection>
          </>
        )}
      </VStack>
    </Container>
  );
};

const CompareBar = ({ label, value, max, display }) => (
  <Box mb="5">
    <HStack justify="space-between" mb="2">
      <Text color="whiteAlpha.600" fontSize="sm">{label}</Text>
      <Text fontWeight="800">{display}</Text>
    </HStack>
    <Progress value={(value / max) * 100} bg="whiteAlpha.200" colorScheme="green" h="8px" />
  </Box>
);

const Info = ({ label, value, tone = "white" }) => (
  <HStack justify="space-between" borderTop="1px solid" borderColor="whiteAlpha.100" py="3">
    <Text color="whiteAlpha.600">{label}</Text>
    <Text fontWeight="800" color={tone}>{value}</Text>
  </HStack>
);

export default Compare;
