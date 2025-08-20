import Button from '@mui/material/Button';
import { CircularProgress } from '@mui/material';

export default function ButtonComponent({
  label = "Reset",
  variant = "outlined",
  color = "error",
  height = "40px",
  width = "100px",
  onClick = () => {},
  loading = false,
  startIcon = null,
  endIcon = null,
  sx = {},
}) {
  return (
    <Button
      variant={variant}
      color={color}
      onClick={onClick}
      disabled={loading}
      startIcon={startIcon}
      endIcon={endIcon}
      sx={{
        height,
        width,
        textTransform: "none",
        ...sx,
      }}
    >
      {loading ? <CircularProgress size={20} color="inherit" /> : label}
    </Button>
  );
}
