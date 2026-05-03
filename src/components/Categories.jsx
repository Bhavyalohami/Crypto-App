import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Container,
  HStack,
  Heading,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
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
import { FiLayers, FiSearch } from "react-icons/fi";
import Error from "./Error";
import Loader from "./Loader";
import { formatCompact, formatCurrency, formatPercent } from "../utils/formatters";
import categoryArt from "../assets/category-rings.svg";
import PlasmaRibbon from "./PlasmaRibbon";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";
import { fetchCategories as fetchMarketCategories } from "../utils/api";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchMarketCategories();
        setCategories(data);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return categories;
    return categories.filter((category) => category.name.toLowerCase().includes(value));
  }, [categories, query]);

  const maxMarketCap = categories[0]?.market_cap || 1;

  if (error) return <Error />;

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <HStack justify="space-between" align={{ base: "flex-start", md: "flex-end" }} flexDir={{ base: "column", md: "row" }}>
          <Box>
            <Text color="mint.300" fontWeight="800">Crypto sectors</Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0">Discover narratives by category</Heading>
            <Text color="whiteAlpha.700" mt="3" maxW="2xl">
              Track sector-level market cap, daily volume, top coins, and short-term performance.
            </Text>
          </Box>
          <InputGroup maxW={{ base: "full", md: "340px" }}>
            <InputLeftElement pointerEvents="none">
              <FiSearch color="#8ee7c7" />
            </InputLeftElement>
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search sectors"
              bg="ink.800"
              borderColor="whiteAlpha.300"
            />
          </InputGroup>
        </HStack>

        <RevealSection variant="left">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={10} />
            <Box position="relative" zIndex="1">
            <Text color="mint.300" fontWeight="900">Narrative radar</Text>
            <Heading size="xl" mt="2">Sectors reveal where attention is rotating.</Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              Browse market-cap-weighted categories for AI, RWA, DeFi, gaming, Layer 2, and other crypto narratives.
            </Text>
            </Box>
          </Box>
          <Image src={categoryArt} alt="Crypto category generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        <PlasmaRibbon />

        {loading ? (
          <Loader />
        ) : (
          <RevealSection>
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="4">
            {filtered.map((category, index) => {
              const change = category.market_cap_change_24h;
              return (
                <Box key={category.id} bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="5">
                  <HStack justify="space-between" mb="5" align="flex-start">
                    <HStack>
                      <Box w="10" h="10" display="grid" placeItems="center" bg="whiteAlpha.100" color="mint.300">
                        <FiLayers />
                      </Box>
                      <Box>
                        <Heading size="md">{category.name}</Heading>
                        <Text color="whiteAlpha.600" fontSize="sm">Sector rank #{index + 1}</Text>
                      </Box>
                    </HStack>
                    <Stat w="auto" textAlign="right">
                      <StatHelpText color={change >= 0 ? "mint.300" : "red.300"} m="0">
                        <StatArrow type={change >= 0 ? "increase" : "decrease"} />
                        {formatPercent(change)}
                      </StatHelpText>
                    </Stat>
                  </HStack>
                  <SimpleGrid columns={{ base: 1, sm: 3 }} spacing="3" mb="4">
                    <Metric label="Market cap" value={formatCurrency(category.market_cap, "usd")} />
                    <Metric label="24h volume" value={formatCurrency(category.volume_24h, "usd")} />
                    <Metric label="Coins" value={formatCompact(category.coins_count)} />
                  </SimpleGrid>
                  <HStack justify="space-between" color="whiteAlpha.600" fontSize="sm" mb="2">
                    <Text>Relative sector size</Text>
                    <Text>{formatPercent((category.market_cap / maxMarketCap) * 100)}</Text>
                  </HStack>
                  <Progress value={(category.market_cap / maxMarketCap) * 100} bg="whiteAlpha.200" colorScheme="green" h="8px" />
                  <Text color="whiteAlpha.600" mt="4" fontSize="sm" noOfLines={1}>
                    Top coins: {category.top_3_coins_id?.join(", ") || "Unavailable"}
                  </Text>
                </Box>
              );
            })}
          </SimpleGrid>
          </RevealSection>
        )}
      </VStack>
    </Container>
  );
};

const Metric = ({ label, value }) => (
  <Stat bg="whiteAlpha.100" p="3">
    <StatLabel color="whiteAlpha.600" fontSize="xs">{label}</StatLabel>
    <StatNumber fontSize="lg">{value}</StatNumber>
  </Stat>
);

export default Categories;
