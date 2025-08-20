
import { TextField } from '@mui/material';

const TextFieldComponent = ({
  label,
  name,
  register, // Optional - only passed when used in forms
  required = false,
  errors,
  height = "50px",
  width = "100%",
  validation = {},
  type = "text",
  // Standard HTML props for non-form usage
  value,
  onChange,
  placeholder,
  ...otherProps
}) => {
  // Check if this is being used in a form (has register function)
  const isFormField = register && name;

  // Build validation rules only for form fields
  const validationRules = isFormField
    ? {
        ...validation,
        ...(required && { required: `${label || name} is required` }),
      }
    : {};

  // Props for form usage
  const formProps = isFormField
    ? {
        error: Boolean(errors?.[name]),
        helperText: errors?.[name]?.message,
        required,
      }
    : {};

  // Props for non-form usage
  const nonFormProps = !isFormField
    ? {
        value,
        onChange,
        placeholder: placeholder || label,
        ...otherProps,
      }
    : {};

  return (
    
    <TextField
  label={label}
  type={type}
  variant="outlined"
  sx={{ width }}
  InputProps={{
    sx: {
      height,
      '& .MuiInputBase-input': {
        padding: '10px 14px',
        height,
        boxSizing: 'border-box',
      },
    },
  }}
  {...(isFormField ? register(name, validationRules) : {})}
  {...formProps}
  {...nonFormProps}
/>

  );
};

export default TextFieldComponent;