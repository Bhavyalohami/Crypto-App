import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  GridItem,
  HStack,
  Heading,
  Image,
  Input,
  NumberInput,
  NumberInputField,
  Progress,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiPlus, FiTarget, FiTrash2 } from "react-icons/fi";
import { formatCurrency } from "../utils/formatters";
import portfolioArt from "../assets/portfolio-console.svg";
import RevealSection from "./RevealSection";
import PulseField from "./PulseField";

const starterRows = [
  { name: "Bitcoin", ticker: "BTC", amount: 4200, target: 45 },
  { name: "Ethereum", ticker: "ETH", amount: 2600, target: 30 },
  { name: "Solana", ticker: "SOL", amount: 900, target: 15 },
];

const PortfolioLab = () => {
  const [rows, setRows] = useState(starterRows);

  const total = useMemo(() => rows.reduce((sum, row) => sum + Number(row.amount || 0), 0), [rows]);
  const targetTotal = useMemo(() => rows.reduce((sum, row) => sum + Number(row.target || 0), 0), [rows]);

  const updateRow = (index, key, value) => {
    setRows((current) => current.map((row, rowIndex) => (rowIndex === index ? { ...row, [key]: value } : row)));
  };

  const addRow = () => {
    setRows((current) => [...current, { name: "New asset", ticker: "COIN", amount: 0, target: 0 }]);
  };

  const removeRow = (index) => {
    setRows((current) => current.filter((_, rowIndex) => rowIndex !== index));
  };

  return (
    <Container maxW="7xl" py={{ base: "8", md: "12" }}>
      <VStack align="stretch" spacing="6">
        <HStack justify="space-between" align={{ base: "flex-start", lg: "flex-end" }} flexDir={{ base: "column", lg: "row" }}>
          <Box>
            <Text color="mint.300" fontWeight="800">Portfolio lab</Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="0">Plan allocation before buying</Heading>
            <Text color="whiteAlpha.700" mt="3" maxW="2xl">
              A simple workspace for allocation targets, current balances, and rebalancing decisions.
            </Text>
          </Box>
          <Button leftIcon={<FiPlus />} bg="mint.300" color="ink.900" onClick={addRow} _hover={{ bg: "mint.400" }}>
            Add asset
          </Button>
        </HStack>

        <RevealSection variant="left">
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="6" alignItems="stretch">
          <Box bg="#1d1d24" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "7" }} position="relative" overflow="hidden">
            <PulseField density={10} />
            <Box position="relative" zIndex="1">
            <Text color="amber.300" fontWeight="900">Allocation cockpit</Text>
            <Heading size="xl" mt="2">Know what to add, trim, and protect.</Heading>
            <Text color="whiteAlpha.700" mt="4" lineHeight="1.8">
              Portfolio competitors usually stop at balances. This lab makes target weights visible so every asset has a job.
            </Text>
            </Box>
          </Box>
          <Image src={portfolioArt} alt="Portfolio allocation generated graphic" w="full" h="full" objectFit="cover" border="1px solid" borderColor="whiteAlpha.200" />
        </SimpleGrid>
        </RevealSection>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing="4">
          <Summary label="Portfolio value" value={formatCurrency(total, "usd")} />
          <Summary label="Assets" value={rows.length} />
          <Summary label="Target coverage" value={`${targetTotal}%`} />
        </SimpleGrid>

        <RevealSection>
        <Grid templateColumns={{ base: "1fr", xl: "1.5fr 0.85fr" }} gap="6">
          <GridItem bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "4", md: "6" }}>
            <VStack align="stretch" spacing="3">
              {rows.map((row, index) => {
                const weight = total ? (Number(row.amount || 0) / total) * 100 : 0;
                const gap = weight - Number(row.target || 0);

                return (
                  <Box key={`${row.ticker}-${index}`} bg="whiteAlpha.100" p="4" border="1px solid" borderColor="whiteAlpha.100">
                    <Grid templateColumns={{ base: "1fr", md: "1.1fr .8fr .8fr auto" }} gap="3" alignItems="center">
                      <HStack>
                        <Input value={row.name} onChange={(event) => updateRow(index, "name", event.target.value)} bg="ink.900" borderColor="whiteAlpha.200" />
                        <Input value={row.ticker} onChange={(event) => updateRow(index, "ticker", event.target.value.toUpperCase())} bg="ink.900" borderColor="whiteAlpha.200" maxW="100px" />
                      </HStack>
                      <NumberInput value={row.amount} min={0} onChange={(value) => updateRow(index, "amount", value)}>
                        <NumberInputField bg="ink.900" borderColor="whiteAlpha.200" />
                      </NumberInput>
                      <NumberInput value={row.target} min={0} max={100} onChange={(value) => updateRow(index, "target", value)}>
                        <NumberInputField bg="ink.900" borderColor="whiteAlpha.200" />
                      </NumberInput>
                      <Button aria-label="Remove asset" onClick={() => removeRow(index)} variant="ghost" color="red.300">
                        <FiTrash2 />
                      </Button>
                    </Grid>
                    <HStack justify="space-between" mt="4" color="whiteAlpha.700" fontSize="sm">
                      <Text>Current weight {weight.toFixed(1)}%</Text>
                      <Text color={gap > 0 ? "amber.300" : "mint.300"}>{gap >= 0 ? "+" : ""}{gap.toFixed(1)}% vs target</Text>
                    </HStack>
                    <Progress value={weight} h="7px" mt="2" bg="whiteAlpha.200" colorScheme={gap > 0 ? "orange" : "green"} />
                  </Box>
                );
              })}
            </VStack>
          </GridItem>

          <GridItem bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p={{ base: "5", md: "6" }}>
            <HStack color="mint.300" mb="4">
              <FiTarget />
              <Heading size="md" color="white">Rebalance notes</Heading>
            </HStack>
            <VStack align="stretch" spacing="4">
              {rows.map((row, index) => {
                const weight = total ? (Number(row.amount || 0) / total) * 100 : 0;
                const targetValue = total * (Number(row.target || 0) / 100);
                const delta = targetValue - Number(row.amount || 0);
                return (
                  <HStack key={`${row.ticker}-note-${index}`} justify="space-between" borderBottom="1px solid" borderColor="whiteAlpha.100" pb="3">
                    <Box>
                      <Text fontWeight="900">{row.ticker}</Text>
                      <Text color="whiteAlpha.600" fontSize="sm">{weight.toFixed(1)}% current</Text>
                    </Box>
                    <Text color={delta >= 0 ? "mint.300" : "red.300"} fontWeight="900">
                      {delta >= 0 ? "Add " : "Trim "}
                      {formatCurrency(Math.abs(delta), "usd")}
                    </Text>
                  </HStack>
                );
              })}
            </VStack>
          </GridItem>
        </Grid>
        </RevealSection>
      </VStack>
    </Container>
  );
};

const Summary = ({ label, value }) => (
  <Stat bg="ink.800" border="1px solid" borderColor="whiteAlpha.200" p="5">
    <StatLabel color="whiteAlpha.600">{label}</StatLabel>
    <StatNumber>{value}</StatNumber>
  </Stat>
);

export default PortfolioLab;
