import React, { useEffect, useState } from "react";
import { Box, Button, Container, HStack, Heading, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiActivity, FiPlus, FiStar } from "react-icons/fi";
import CoinCard from "./CoinCard";
import Error from "./Error";
import Loader from "./Loader";
import { getWatchlist } from "../utils/watchlist";
import portfolioArt from "../assets/portfolio-console.svg";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchCoins } from "../utils/api";

const Watchlist = () => {
  const [ids, setIds] = useState(getWatchlist());
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(Boolean(ids.length));
  const [error, setError] = useState(false);

  useEffect(() => {
    const sync = () => setIds(getWatchlist());
    window.addEventListener("watchlist-change", sync);
    return () => window.removeEventListener("watchlist-change", sync);
  }, []);

  useEffect(() => {
    const fetchWatchlist = async () => {
      if (!ids.length) {
        setCoins([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await fetchCoins({ currency: "usd", ids });
        setCoins(data);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    fetchWatchlist();
  }, [ids]);

  if (error) return <Error />;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <HStack justify="space-between" align={{ base: "flex-start", md: "flex-end" }} flexDir={{ base: "column", md: "row" }}>
          <Box>
            <Text color="mint.300" fontWeight="800">Watchlist</Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0">Your market shortlist</Heading>
            <Text color="whiteAlpha.700" mt="3" maxW="2xl">
              Save assets from the coin browser or detail pages and monitor them in one focused view.
            </Text>
          </Box>
          <Button as={Link} to="/coins" leftIcon={<FiPlus />} bg="mint.300" color="ink.900" _hover={{ bg: "mint.400" }}>
            Add coins
          </Button>
        </HStack>

        <RevealSection variant="left">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={8} />
            <Box position="relative" zIndex="1">
            <Text color="amber.300" fontWeight="900">Personal market radar</Text>
            <Heading size="xl" mt="2">Skip the noise and watch what matters.</Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              Like the major trackers, your favorite assets stay local to this browser so you can return to them instantly.
            </Text>
            </Box>
          </Box>
          <Image src={portfolioArt} alt="Watchlist generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        {loading ? (
          <Loader />
        ) : coins.length ? (
          <RevealSection>
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="4">
            {coins.map((coin) => (
              <CoinCard
                id={coin.id}
                key={coin.id}
                name={coin.name}
                price={coin.current_price}
                img={coin.image}
                symbol={coin.symbol}
                currency="usd"
                rank={coin.market_cap_rank}
                change={coin.price_change_percentage_24h}
                marketCap={coin.market_cap}
              />
            ))}
          </SimpleGrid>
          </RevealSection>
        ) : (
          <Box bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "6", md: "10" }}>
            <HStack color="mint.300" mb="4">
              <FiStar />
              <Heading size="lg" color="white">No watched assets yet</Heading>
            </HStack>
            <Text color="whiteAlpha.700" maxW="2xl" mb="6">
              Use the star button on coin cards or asset detail pages to build a personal market radar.
            </Text>
            <Button as={Link} to="/coins" leftIcon={<FiActivity />} bg="mint.300" color="ink.900" _hover={{ bg: "mint.400" }}>
              Browse coins
            </Button>
          </Box>
        )}
      </VStack>
    </Container>
  );
};

export default Watchlist;
