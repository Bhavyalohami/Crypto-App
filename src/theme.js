import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: "#09060f",
        color: "#fff8ef",
        minWidth: "320px",
        overflowX: "hidden",
      },
      "::selection": {
        bg: "#ff7a1a",
        color: "#09060f",
      },
    },
  },
  fonts: {
    heading: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    body: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  colors: {
    ink: {
      900: "#09060f",
      800: "#120b1c",
      700: "#1f1230",
      600: "#321a49",
    },
    mint: {
      300: "#b6ff3b",
      400: "#7cff00",
      500: "#59c900",
    },
    amber: {
      300: "#ffd166",
      400: "#ffb000",
    },
    flare: {
      400: "#ff9b1a",
      500: "#ff4f1f",
    },
    plasma: {
      300: "#90e7ff",
      400: "#19c8ff",
      500: "#7a35ff",
      600: "#5518c9",
    },
  },
  radii: {
    xl: "8px",
    "2xl": "8px",
  },
});

export default theme;
