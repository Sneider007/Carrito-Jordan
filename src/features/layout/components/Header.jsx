import * as React from "react";
import { NavLink } from "react-router-dom";

// ICONS
import HomeIcon from "@mui/icons-material/Home";
import ArticleIcon from "@mui/icons-material/Article";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";

// MUI
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  TextField,
  InputAdornment,
} from "@mui/material";

import {red} from "@mui/material/colors";

const colorPalet = {
  primaryColor: red[700],
};

export const Header = () => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [query, setQuery] = React.useState("");

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const navItems = [
    { to: "/", label: "Inicio", icon: <HomeIcon /> },
    { to: "/article", label: "Artículos", icon: <ArticleIcon /> },
    { to: "/offers", label: "Ofertas", icon: <LocalOfferIcon /> },
    { to: "/account", label: "Mi Cuenta", icon: <PersonIcon /> },
    { to: "/purchases", label: "Mis Compras", icon: <ShoppingBagIcon /> },
    { to: "/favorites", label: "Favoritos", icon: <FavoriteIcon /> },
  ];

  return (
    <>
      <AppBar position="fixed" sx={{ bgcolor: colorPalet.primaryColor }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          
          {/* IZQUIERDA */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            
            {/* MENU MOBILE */}
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                color="inherit"
                onClick={handleOpenNavMenu}
              >
                <MenuIcon />
              </IconButton>

              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
              >
                {navItems.map((item) => (
                  <MenuItem
                    key={item.to}
                    component={NavLink}
                    to={item.to}
                    onClick={handleCloseNavMenu}
                  >
                    {item.label}
                  </MenuItem>
                ))}
              </Menu>
            </Box>

            {/* TITULO */}
            <Typography
              variant="h6"
              component={NavLink}
              to="/"
              sx={{
                fontWeight: "bold",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              Jordan Quality Store
            </Typography>
          </Box>

          {/* CENTRO - MENU DESKTOP */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 1,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.to}
                color="inherit"
                component={NavLink}
                to={item.to}
                startIcon={item.icon}
                sx={{
                  "&.active": {
                    bgcolor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* DERECHA */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <TextField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              size="small"
              placeholder="Buscar artículos..."
              sx={{
                display: { xs: "none", md: "flex" },
                bgcolor: "white",
                borderRadius: 1,
                minWidth: 220,
                "& .MuiOutlinedInput-root": { bgcolor: "white" },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />

            <IconButton
              color="inherit"
              component={NavLink}
              to="/cart"
            >
              <ShoppingCartIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Espaciador para que el AppBar no tape el contenido */}
      <Toolbar />
    </>
  );
};