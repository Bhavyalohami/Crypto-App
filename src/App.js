import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import Header from "./components/Header";
import Home from "./components/Home";
import Coins from "./components/Coins";
import CoinDetails from "./components/CoinDetails";
import Exchanges from "./components/Exchanges";
import Insights from "./components/Insights";
import PortfolioLab from "./components/PortfolioLab";
import Learn from "./components/Learn";
import Watchlist from "./components/Watchlist";
import Categories from "./components/Categories";
import Compare from "./components/Compare";
import Heatmap from "./components/Heatmap";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Box minH="100vh" bg="ink.900" overflowX="hidden">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coins" element={<Coins />} />
          <Route path="/coin/:id" element={<CoinDetails />} />
          <Route path="/exchanges" element={<Exchanges />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/portfolio" element={<PortfolioLab />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/heatmap" element={<Heatmap />} />
        </Routes>
        <Footer />
      </Box>
    </Router>
  );
}

export default App;
