import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { Box, IconButton, InputAdornment, Typography } from "@mui/material";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import FormInputWrapper from "../formInputWrapper";
import { StyledTextField } from "../styles";
import { TextInputProps } from "../types";

export const FormInput: React.FC<TextInputProps> = ({
  name,
  label,
  placeholder,
  disabled = false,
  required = false,
  type = "text",
  prefix,
  suffix,
  maxLength,
  toggleVisibility = true,
  control,
  rules,
  value = "",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const getInputType = (): "text" | "password" => {
    if (type === "password") return showPassword ? "text" : "password";
    return "text";
  };

  const renderSuffix = () => {
    if (type === "password" && toggleVisibility) {
      return (
        <InputAdornment position="end">
          <IconButton
            onClick={() => setShowPassword((prev) => !prev)}
            edge="end"
            tabIndex={-1}
            disabled={disabled}
          >
            {showPassword ? <FaEye /> : <FaEyeSlash />}
          </IconButton>
        </InputAdornment>
      );
    }

    if (suffix) {
      return <InputAdornment position="end">{suffix}</InputAdornment>;
    }

    return null;
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      defaultValue={value}
      render={({ field, fieldState }) => (
        <FormInputWrapper
          label={label}
          error={fieldState.error?.message}
          disabled={disabled}
          required={required}
        >
          <Box position="relative" width="100%">
            <StyledTextField
              {...field}
              fullWidth
              disabled={disabled}
              placeholder={placeholder}
              type={type === "textarea" ? "text" : getInputType()}
              multiline={type === "textarea"}
              rows={type === "textarea" ? 3 : undefined}
              error={!!fieldState.error}
              slotProps={{
                input: {
                  startAdornment: prefix ? (
                    <InputAdornment position="start">{prefix}</InputAdornment>
                  ) : null,
                  endAdornment: renderSuffix(),
                },
                htmlInput: maxLength ? { maxLength } : undefined,
              }}
            />

            {type === "textarea" &&
              typeof field.value === "string" &&
              maxLength !== undefined && (
                <Box position="absolute" bottom={4} right={8}>
                  <Typography >
                    {`${String(field.value.length)} / ${String(maxLength)}`}
                  </Typography>
                </Box>
              )}
          </Box>
        </FormInputWrapper>
      )}
    />
  );
};
