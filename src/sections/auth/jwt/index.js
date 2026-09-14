import { styled, alpha , useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { palette } from "src/theme/palette";

export { default as JwtLoginView } from "./jwt-login-view";

// ----------------------------------------------------------------------
// JWT Forgot Password View Styled Components
// ----------------------------------------------------------------------

export const LogoContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(4),
}));

export const LogoImage = styled(Box)(({})=>{
  const theme=useTheme()
  const fallbackLogo = theme.palette.mode === 'dark' ? '/logo/logo.svg' : '/logo/logo-white.svg';

  return{
  width: 60,
  height: 60,
  background: `url(${fallbackLogo}) no-repeat center center / contain`,
  marginRight: 16,
}
})


export const LogoText = styled(Typography)(({ theme }) => ({
  fontFamily: "Vermin Vibes V, sans-serif",
  fontSize: "24px",
  fontWeight: 700,
  letterSpacing: "0.1em",
}));

export const Title = styled(Typography)(({ theme }) => ({
  fontSize: "28px",
  fontWeight: 800,
  color: theme.palette.text.primary,
  textAlign: "center",
}));

export const Subtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textAlign: "center",
  marginBottom: theme.spacing(4),
}));

// ----------------------------------------------------------------------
// JWT Forgot Password View Style Functions
// ----------------------------------------------------------------------

export const successStackStyles = {
  maxWidth: 420,
  mx: "auto",
  textAlign: "center",
};

export const successIconContainerStyles = {
  display: "flex",
  justifyContent: "center",
  mb: 2,
};

export const successIconStyles = (theme) => ({
  width: 56,
  height: 56,
  borderRadius: "50%",
  bgcolor: theme.palette.success.main,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const successIconColor = (theme) => theme.palette.common.white;

export const buttonStyles = (theme) => ({
  bgcolor: theme.palette.primary.main,
  "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.9) },
});

export const formStackStyles = {
  maxWidth: 420,
  mx: "auto",
};

export const returnToLoginStyles = {
  textAlign: "center",
};

export const loginLinkStyles = {
  display: "inline",
};
