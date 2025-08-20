

import { TextareaAutosize, Typography } from "@mui/material";

export default function TextAreaComponent({
  label,
  name,
  register,
  required = false,
  errors,
  height = "12px",
  width = "100%",
  validation = {},
  value,
  onChange,
  placeholder,
  ...otherProps
}) {
  const isFormField = register && name;

  const validationRules = isFormField
    ? {
        ...validation,
        ...(required && { required: `${label} is required` })
      }
    : {};

  const formProps = isFormField
    ? {
        ...register(name, validationRules),
      }
    : {};

  const nonFormProps = !isFormField
    ? {
        value,
        onChange,
        placeholder: placeholder || label,
        ...otherProps,
      }
    : {};

  const hasError = Boolean(errors?.[name]);

  return (
    <div style={{ width }}>
      {label && (
        <Typography variant="subtitle2" gutterBottom>
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </Typography>
      )}
      <TextareaAutosize
        minRows={4}
        placeholder={placeholder || label}
        style={{
          width: "100%",
          height,
          padding: "10px",
          border: hasError ? "1px solid red" : "1px solid #ccc",
          borderRadius: "4px",
          resize: "vertical",
          fontSize: "1rem",
          boxSizing: "border-box",
        }}
        {...formProps}
        {...nonFormProps}
      />
      {/* {hasError && (
        <Typography variant="caption" color="error">
          {errors[name]?.message}
        </Typography>
      )} */}
    </div>
  );
}


