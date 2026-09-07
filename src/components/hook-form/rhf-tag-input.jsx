import {
  Box,
  Chip,
  FormControl,
  FormHelperText,
  InputLabel,
  TextField,
} from "@mui/material";
import PropTypes from "prop-types";
import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { LabelStyles } from "./styles";

export default function RHFTagInput({
  name,
  label,
  helperText,
  placeholder = "Type and press Enter...",
  required = false,
  requiredMessage = "This field is required",
}) {
  const { control } = useFormContext();
  const [inputValue, setInputValue] = useState("");

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        validate: (value) => {
          if (!required) return true;
          if (Array.isArray(value) && value.length > 0) return true;
          return requiredMessage;
        },
      }}
      render={({ field, fieldState: { error } }) => {
        const tags = field.value || [];

        const handleKeyDown = (e) => {
          if (e.key === "Enter" && inputValue.trim()) {
            e.preventDefault();
            if (!tags.includes(inputValue.trim())) {
              const newTags = [...tags, inputValue.trim()];
              field.onChange(newTags);
            }
            setInputValue("");
          }
        };

        const handleDelete = (tagToDelete) => {
          const newTags = tags.filter((t) => t !== tagToDelete);
          field.onChange(newTags);
        };

        return (
          <Box sx={{ width: "100%" }}>
            {label && (
              <InputLabel
                shrink
                htmlFor={name}
                sx={(theme) => ({
                  ...LabelStyles,
                  mb: 1,
                  color: `${theme.palette.text.primary} !important`
                })}
              >
                {label}
              </InputLabel>
            )}
            <FormControl fullWidth error={!!error}>
              <Box
                sx={(theme) => (
                  {
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    border: "1px solid",
                    borderColor: error ? "error.main" :theme.palette.system.greyLight,
                    borderRadius: '6px',
                    p: '2.44px 10px',
                    alignItems: "center",
                  }
                )}
              >
                {tags?.length > 0&& tags?.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    onDelete={() => handleDelete(tag)}
                    color="grey"
                    size="small"
                  />
                ))}

                <TextField
                  variant="standard"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholder}
                  InputProps={{ disableUnderline: true }}
                  sx={{ minWidth: 120, flex: 1 }}

                  // {...field}
                  // id={name}
                  // name={name}
                />
              </Box>

              {(error?.message || helperText) && (
                <FormHelperText>
                  {error ? error.message : helperText}
                </FormHelperText>
              )}
            </FormControl>
          </Box>
        );
      }}
    />
  );
}

RHFTagInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  helperText: PropTypes.string,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  requiredMessage: PropTypes.string,
};
