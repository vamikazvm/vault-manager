// App.js (Root Controller)
import * as React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationLayout from "./Navigation/NavigationLayout";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";


// pages
import Dashboard from "./Pages/Dashboard";
import Vault from "./Pages/Vault";
import Teams from "./Pages/Teams";
import Settings from "./Pages/Settings";
import Platforms from "./Pages/Platforms";



// icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import LockIcon from "@mui/icons-material/Lock";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountBoxIcon from '@mui/icons-material/AccountBox';

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#4F7CFF", // clean enterprise blue
    },

    background: {
      default: "#121212", // standard dark background
      paper: "#1E1E1E",   // surfaces
    },

    text: {
      primary: "#EAEAEA",
      secondary: "#A0A0A0",
    },
  },
});


const drawerWidth = 240;



const menu = [
  { label: "Dashboard", path: "/", icon: <DashboardIcon /> },
  { label: "Vault", path: "/vault", icon: <LockIcon /> },
  { label: "Teams", path: "/teams", icon: <PeopleIcon /> },
  { label: "Settings", path: "/settings", icon: <SettingsIcon /> },
  { label: "Platforms", path: "/platforms", icon: <AccountBoxIcon /> },
];

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <NavigationLayout menuItems={menu} drawerWidth={drawerWidth}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vault" element={<Vault />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/platforms" element={<Platforms />} />
          </Routes>
        </NavigationLayout>
      </Router>

    </ThemeProvider>
  );
}