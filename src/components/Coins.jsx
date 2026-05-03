import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Container,
  HStack,
  Heading,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiChevronLeft, FiChevronRight, FiSearch } from "react-icons/fi";
import Loader from "./Loader";
import CoinCard from "./CoinCard";
import Error from "./Error";
import heatmapArt from "../assets/market-heatmap.svg";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchCoins as fetchCoinMarkets } from "../utils/api";

const currencies = ["inr", "usd", "eur"];

const Coins = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [currency, setCurrency] = useState("inr");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const loadCoins = async () => {
      try {
        setLoading(true);
        const data = await fetchCoinMarkets({ currency, page, perPage: 24 });
        setCoins(data);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };
    loadCoins();
  }, [currency, page]);

  const filteredCoins = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return coins;
    return coins.filter((coin) => `${coin.name} ${coin.symbol}`.toLowerCase().includes(normalized));
  }, [coins, query]);

  if (error) return <Error />;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <HStack justify="space-between" align={{ base: "flex-start", md: "flex-end" }} flexDir={{ base: "column", md: "row" }}>
          <Box>
            <Text color="mint.300" fontWeight="800">Coin market</Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0">Browse live assets</Heading>
            <Text color="whiteAlpha.700" mt="3" maxW="2xl">
              Rank, price, market cap, and daily movement for the largest crypto assets.
            </Text>
          </Box>
          <HStack bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="1">
            {currencies.map((item) => (
              <Button
                key={item}
                size="sm"
                onClick={() => setCurrency(item)}
                bg={currency === item ? "mint.300" : "transparent"}
                color={currency === item ? "ink.900" : "whiteAlpha.800"}
                _hover={{ bg: currency === item ? "mint.300" : "whiteAlpha.100" }}
                textTransform="uppercase"
              >
                {item}
              </Button>
            ))}
          </HStack>
        </HStack>

        <RevealSection variant="right">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={9} />
            <Box position="relative" zIndex="1">
            <Text color="mint.300" fontWeight="900">Screener-grade browsing</Text>
            <Heading size="xl" mt="2">Search, star, rank, and move fast.</Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              The coin browser now behaves like a research board with currency switching, watchlist actions, and market metrics on every card.
            </Text>
            </Box>
          </Box>
          <Image src={heatmapArt} alt="Coin market generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        <InputGroup maxW={{ base: "full", md: "420px" }}>
          <InputLeftElement pointerEvents="none">
            <FiSearch color="#8ee7c7" />
          </InputLeftElement>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search coin or ticker"
            bg="ink.800"
            borderColor="whiteAlpha.300"
            _placeholder={{ color: "whiteAlpha.500" }}
          />
        </InputGroup>

        {loading ? (
          <Loader />
        ) : (
          <>
            <RevealSection>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="4">
              {filteredCoins.map((coin) => (
                <CoinCard
                  id={coin.id}
                  key={coin.id}
                  name={coin.name}
                  price={coin.current_price}
                  img={coin.image}
                  symbol={coin.symbol}
                  currency={currency}
                  rank={coin.market_cap_rank}
                  change={coin.price_change_percentage_24h}
                  marketCap={coin.market_cap}
                />
              ))}
            </SimpleGrid>
            </RevealSection>
            <HStack justify="space-between" bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="4">
              <Button leftIcon={<FiChevronLeft />} onClick={() => setPage((value) => Math.max(value - 1, 1))} isDisabled={page === 1}>
                Previous
              </Button>
              <Text color="whiteAlpha.700">Page {page}</Text>
              <Button rightIcon={<FiChevronRight />} onClick={() => setPage((value) => value + 1)}>
                Next
              </Button>
            </HStack>
          </>
        )}
      </VStack>
    </Container>
  );
};

export default Coins;
