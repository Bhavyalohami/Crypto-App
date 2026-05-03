import { Badge, Box, HStack, IconButton, Image, Stat, StatArrow, Text, VStack } from "@chakra-ui/react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiStar } from "react-icons/fi";
import { formatCurrency, formatPercent } from "../utils/formatters";
import { isWatched, toggleWatchlist } from "../utils/watchlist";

const CoinCard = ({ id, name, img, symbol, price, currency = "inr", rank, change, marketCap }) => {
  const navigate = useNavigate();
  const [watched, setWatched] = useState(isWatched(id));

  const handleWatch = (event) => {
    event.stopPropagation();
    const next = toggleWatchlist(id);
    setWatched(next.includes(id));
  };

  return (
    <Box
      role="button"
      tabIndex="0"
      onClick={() => navigate(`/coin/${id}`)}
      onKeyDown={(event) => event.key === "Enter" && navigate(`/coin/${id}`)}
      bg="ink.800"
      border="1px solid"
      borderColor="whiteAlpha.200"
      p="5"
      transition="all 0.2s ease"
      _hover={{ transform: "translateY(-4px)", borderColor: "mint.300", bg: "ink.700" }}
      minH="190px"
      cursor="pointer"
    >
      <VStack align="stretch" spacing="5" h="full">
        <HStack justify="space-between" align="flex-start">
          <HStack>
            <Image src={img} boxSize="11" objectFit="contain" alt={name} />
            <Box>
              <Text fontWeight="900" noOfLines={1}>{name}</Text>
              <Text color="whiteAlpha.600" textTransform="uppercase" fontSize="xs">{symbol}</Text>
            </Box>
          </HStack>
          <HStack>
            {rank && <Badge bg="whiteAlpha.200" color="white">#{rank}</Badge>}
            <IconButton
              aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
              icon={<FiStar fill={watched ? "#8ee7c7" : "transparent"} />}
              size="sm"
              variant="ghost"
              color={watched ? "mint.300" : "whiteAlpha.700"}
              onClick={handleWatch}
              _hover={{ bg: "whiteAlpha.200" }}
            />
          </HStack>
        </HStack>
        <Box>
          <Text color="whiteAlpha.600" fontSize="sm">Price</Text>
          <Text fontSize="2xl" fontWeight="900">{formatCurrency(price, currency)}</Text>
        </Box>
        <HStack justify="space-between" mt="auto">
          <Text color="whiteAlpha.600" fontSize="sm">MCap {marketCap ? formatCurrency(marketCap, currency) : "NA"}</Text>
          <HStack color={change >= 0 ? "mint.300" : "red.300"} fontWeight="800" spacing="1">
            <Stat w="auto">
              <StatArrow type={change >= 0 ? "increase" : "decrease"} />
            </Stat>
            <Text>{formatPercent(change)}</Text>
          </HStack>
        </HStack>
      </VStack>
    </Box>
  );
};

export default CoinCard;
