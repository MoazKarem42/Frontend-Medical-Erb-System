import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

export { default as LoginForm } from "./login-form";

// ----------------------------------------------------------------------
// Login Form Styled Components
// ----------------------------------------------------------------------

export const LogoContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(4),
}));

export const LogoImage = styled(Box)(({ theme }) => {
  const fallbackLogo = theme.palette.mode === 'dark' ? '/logo/logo.svg' : '/logo/logo-white.svg';

  return {
    width: 60,
    height: 60,
    background: `url("${fallbackLogo}") no-repeat center center / contain`,
    marginRight: 16,
  };
});

export const LogoText = styled(Typography)(({ theme }) => ({
  fontFamily: "Vermin Vibes V, sans-serif",
  fontSize: "24px",
  fontWeight: 700,
  // color:
  //   theme.palette.mode === "dark"
  //     ? theme.palette.common.white
  //     : theme.palette.common.black,
  letterSpacing: "0.1em",
}));

export const LoginTitle = styled(Typography)(({ theme }) => ({
  fontSize: "32px",
  fontWeight: 700,
  // color: theme.palette.text.primary,
  textAlign: "center",
  marginBottom: theme.spacing(1),
}));

export const LoginSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: "16px",
  color: theme.palette.text.secondary,
  textAlign: "center",
  marginBottom: theme.spacing(4),
}));

// ----------------------------------------------------------------------
// Login Form Style Functions
// ----------------------------------------------------------------------

export const headStackStyles = {
  mb: 2,
};

export const rememberMeContainerStyles = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

export const rememberMeBoxStyles = {
  display: "flex",
  alignItems: "center",
};

export const loadingButtonStyles = {
};