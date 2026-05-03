import React from "react";
import { Box, Button, Container, Divider, HStack, Image, Link, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FiArrowRight, FiBookOpen, FiDatabase, FiPieChart, FiShield, FiTrendingUp, FiZap } from "react-icons/fi";
import logo from "../assets/xcrypto-logo.svg";

const productLinks = [
  { label: "Market dashboard", to: "/" },
  { label: "Coin browser", to: "/coins" },
  { label: "Exchange rankings", to: "/exchanges" },
  { label: "Insights", to: "/insights" },
  { label: "Watchlist", to: "/watchlist" },
  { label: "Heatmap", to: "/heatmap" },
  { label: "Categories", to: "/categories" },
  { label: "Compare", to: "/compare" },
  { label: "Portfolio lab", to: "/portfolio" },
  { label: "Learn", to: "/learn" },
];

const Footer = () => {
  return (
    <Box as="footer" borderTop="1px solid" borderColor="whiteAlpha.200" bg="ink.800">
      <Container maxW="7xl" py={{ base: "10", md: "14" }}>
        <SimpleGrid columns={{ base: 1, lg: 4 }} spacing="8">
          <VStack align="flex-start" spacing="5" gridColumn={{ base: "auto", lg: "span 2" }}>
            <Image src={logo} alt="XCrypto" h="54px" />
            <Text color="whiteAlpha.700" maxW="lg" lineHeight="1.8">
              A focused crypto research workspace for prices, exchange quality, market signals, allocation planning, and plain-English learning.
            </Text>
            <HStack spacing="3" flexWrap="wrap">
              <Button as={RouterLink} to="/insights" rightIcon={<FiArrowRight />} bg="mint.300" color="ink.900" _hover={{ bg: "mint.400" }}>
                Read market signals
              </Button>
              <Button as={RouterLink} to="/portfolio" leftIcon={<FiPieChart />} variant="outline" borderColor="whiteAlpha.300" color="white" _hover={{ bg: "whiteAlpha.100" }}>
                Plan portfolio
              </Button>
            </HStack>
          </VStack>

          <VStack align="flex-start" spacing="3">
            <HStack color="mint.300">
              <FiZap />
              <Text color="white" fontWeight="800">Product</Text>
            </HStack>
            {productLinks.map((item) => (
              <Link as={RouterLink} to={item.to} key={item.to} color="whiteAlpha.700" _hover={{ color: "mint.300" }}>
                {item.label}
              </Link>
            ))}
          </VStack>

          <VStack align="flex-start" spacing="4">
            <HStack color="mint.300">
              <FiDatabase />
              <Text color="white" fontWeight="800">Data and trust</Text>
            </HStack>
            <HStack align="flex-start" color="whiteAlpha.700">
              <FiTrendingUp />
              <Text>Market data is fetched from CoinPaprika public endpoints.</Text>
            </HStack>
            <HStack align="flex-start" color="whiteAlpha.700">
              <FiShield />
              <Text>Exchange pages surface API health, rank, and reported USD volume.</Text>
            </HStack>
            <HStack align="flex-start" color="whiteAlpha.700">
              <FiBookOpen />
              <Text>Learning content is educational, not financial advice.</Text>
            </HStack>
          </VStack>
        </SimpleGrid>

        <Divider borderColor="whiteAlpha.200" my="8" />
        <HStack justify="space-between" align={{ base: "flex-start", md: "center" }} flexDir={{ base: "column", md: "row" }} color="whiteAlpha.600">
          <Text>© 2026 XCrypto. Built for market curiosity.</Text>
          <Link href="https://coinpaprika.com/api/" isExternal color="mint.300">
            CoinPaprika data source
          </Link>
        </HStack>
      </Container>
    </Box>
  );
};

export default Footer;
