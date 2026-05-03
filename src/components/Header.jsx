import {
  Box,
  Button,
  Container,
  HStack,
  IconButton,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import {
  FiActivity,
  FiBarChart2,
  FiBookOpen,
  FiChevronDown,
  FiColumns,
  FiGrid,
  FiLayers,
  FiMenu,
  FiPieChart,
  FiStar,
  FiThermometer,
  FiTrendingUp,
} from "react-icons/fi";
import React from "react";
import logo from "../assets/xcrypto-logo.svg";

const primaryLinks = [
  { label: "Dashboard", to: "/", icon: FiGrid },
  { label: "Coins", to: "/coins", icon: FiActivity, match: ["/coins", "/coin/"] },
  { label: "Exchanges", to: "/exchanges", icon: FiBarChart2 },
  { label: "Insights", to: "/insights", icon: FiTrendingUp },
];

const toolLinks = [
  { label: "Watchlist", to: "/watchlist", icon: FiStar },
  { label: "Heatmap", to: "/heatmap", icon: FiThermometer },
  { label: "Categories", to: "/categories", icon: FiLayers },
  { label: "Compare", to: "/compare", icon: FiColumns },
  { label: "Portfolio Lab", to: "/portfolio", icon: FiPieChart },
  { label: "Learn", to: "/learn", icon: FiBookOpen },
];

const allLinks = [...primaryLinks, ...toolLinks];

const Header = () => {
  const { pathname } = useLocation();

  const isActive = (link) => {
    if (link.to === "/") return pathname === "/";
    return (link.match || [link.to]).some((item) => pathname === item || pathname.startsWith(item));
  };

  const navItem = ({ label, to, icon: Icon, ...rest }) => {
    const active = isActive({ to, ...rest });
    return (
      <MenuItem
        as={Link}
        to={to}
        key={to}
        icon={<Icon />}
        bg={active ? "mint.300" : "transparent"}
        color={active ? "ink.900" : "white"}
        fontWeight="800"
        data-active={active ? "true" : "false"}
        _hover={{ bg: active ? "mint.300" : "whiteAlpha.100" }}
      >
        {label}
      </MenuItem>
    );
  };

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="30"
      borderBottom="1px solid"
      borderColor="whiteAlpha.200"
      bg="rgba(9, 6, 15, 0.9)"
      backdropFilter="blur(18px)"
      boxShadow="0 12px 40px rgba(0, 0, 0, 0.32)"
    >
      <style>
        {`
          .xcrypto-quick-menu {
            position: fixed;
            left: min(330px, calc(100vw - 58px));
            top: 13px;
            z-index: 90;
          }
          .xcrypto-quick-menu summary {
            width: 42px;
            height: 42px;
            display: grid;
            place-items: center;
            border: 1px solid rgba(255,255,255,.28);
            background: rgba(255,255,255,.14);
            cursor: pointer;
            list-style: none;
          }
          .xcrypto-quick-menu summary::-webkit-details-marker { display: none; }
          .xcrypto-quick-menu summary span,
          .xcrypto-quick-menu summary span::before,
          .xcrypto-quick-menu summary span::after {
            width: 18px;
            height: 2px;
            display: block;
            background: #fff8ef;
            content: "";
          }
          .xcrypto-quick-menu summary span::before { transform: translateY(-6px); }
          .xcrypto-quick-menu summary span::after { transform: translateY(4px); }
          .xcrypto-quick-menu nav {
            position: absolute;
            right: 0;
            top: 52px;
            width: 224px;
            padding: 10px;
            background: #120b1c;
            border: 1px solid rgba(255,255,255,.18);
            box-shadow: 0 20px 60px rgba(0,0,0,.45);
          }
          .xcrypto-quick-menu a {
            display: block;
            padding: 10px 12px;
            color: white;
            font-weight: 800;
            text-decoration: none;
          }
          .xcrypto-quick-menu a[data-active="true"] { color: #09060f; background: #b6ff3b; }
          .xcrypto-quick-menu a:hover { background: rgba(255,255,255,.1); color: #b6ff3b; }
          @media screen and (min-width: 700px) {
            .xcrypto-quick-menu { display: none; }
          }
        `}
      </style>
      <details className="xcrypto-quick-menu">
        <summary aria-label="Open navigation"><span /></summary>
        <nav>
          {allLinks.map((link) => (
            <Link key={link.to} to={link.to} data-active={isActive(link) ? "true" : "false"}>
              {link.label}
            </Link>
          ))}
        </nav>
      </details>
      <Container maxW="7xl" py="3" px={{ base: "4", md: "6" }}>
        <HStack justify="space-between" gap="3" minW="0">
          <Link to="/">
            <Image src={logo} alt="XCrypto" h={{ base: "36px", sm: "42px", md: "48px" }} maxW={{ base: "145px", sm: "166px", md: "205px" }} />
          </Link>

          <HStack spacing="2" display={{ base: "none", lg: "flex" }}>
            <HStack spacing="1" bg="#1d1d24" p="1" border="1px solid" borderColor="whiteAlpha.100" borderRadius="full">
              {primaryLinks.map(({ label, to, icon: Icon, ...rest }) => {
                const active = isActive({ to, ...rest });
                return (
                  <Button
                    as={Link}
                    to={to}
                    key={to}
                    leftIcon={<Icon />}
                    variant="unstyled"
                    display="inline-flex"
                    alignItems="center"
                    px="4"
                    h="9"
                    color={active ? "white" : "whiteAlpha.800"}
                    bg={active ? "flare.500" : "#17121f"}
                    borderRadius="full"
                    border="1px solid"
                    borderColor={active ? "flare.400" : "whiteAlpha.100"}
                    data-active={active ? "true" : "false"}
                    boxShadow={active ? "0 0 24px rgba(255,122,26,.38)" : "none"}
                    _hover={{ bg: active ? "flare.400" : "#241a32" }}
                    size="sm"
                  >
                    {label}
                  </Button>
                );
              })}
            </HStack>
            <Menu>
              <MenuButton
                as={Button}
                rightIcon={<FiChevronDown />}
                bg={toolLinks.some(isActive) ? "flare.500" : "whiteAlpha.100"}
                color={toolLinks.some(isActive) ? "white" : "whiteAlpha.800"}
                borderRadius="full"
                boxShadow={toolLinks.some(isActive) ? "0 0 24px rgba(255,122,26,.38)" : "none"}
                _hover={{ bg: toolLinks.some(isActive) ? "flare.400" : "whiteAlpha.200" }}
                size="sm"
                data-active={toolLinks.some(isActive) ? "true" : "false"}
              >
                Tools
              </MenuButton>
              <MenuList bg="ink.800" borderColor="whiteAlpha.200" p="2">
                {toolLinks.map(navItem)}
              </MenuList>
            </Menu>
          </HStack>

          <Menu>
            <MenuButton
              as={IconButton}
              aria-label="Open navigation"
              icon={<FiMenu />}
              display={{ base: "inline-flex", lg: "none" }}
              bg="rgba(255,255,255,.14)"
              color="white"
              border="1px solid"
              borderColor="whiteAlpha.300"
              _hover={{ bg: "whiteAlpha.200" }}
              flexShrink="0"
            />
            <MenuList bg="ink.800" borderColor="whiteAlpha.200" p="2">
              {allLinks.map(navItem)}
            </MenuList>
          </Menu>
        </HStack>
      </Container>
    </Box>
  );
};

export default Header;
