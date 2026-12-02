import { useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

export default function PasswordField({
  label = "Contraseña",
  value,
  onChange,
  error,
  helperText,
  ...rest
}) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      label={label}
      type={visible ? "text" : "password"}
      fullWidth
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={helperText}
      autoComplete={rest.autoComplete || "current-password"}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <LockOutlinedIcon sx={{ fontSize: 19, color: "text.secondary" }} />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              onClick={() => setVisible((current) => !current)}
              edge="end"
              aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
              size="small"
            >
              {visible ? (
                <VisibilityOffRoundedIcon fontSize="small" />
              ) : (
                <VisibilityRoundedIcon fontSize="small" />
              )}
            </IconButton>
          </InputAdornment>
        ),
      }}
      {...rest}
    />
  );
}
