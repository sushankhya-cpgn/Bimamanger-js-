// import TextField from '@mui/material/TextField';
// import Autocomplete from '@mui/material/Autocomplete';

// // export default function SelectSearch({ 
// //   option,
// //   label = "No label",
// //   name,
// //   register,
// //   errors,
// //   validation = {},
// //   value,
// //   onChange,
// //   placeholder,
// //   width = "100%",
// //   height = null,
// //   required = false,
// //   ...otherProps
// // }) {
// //   const isFormField = register && name;

// //   const validationRules = isFormField ? {
// //     ...validation,
// //     ...(required && { required: `${label} is required` })
// //   } : {};

// //   const formProps = isFormField ? register(name, validationRules) : {};
// //   const hasError = Boolean(errors?.[name]);
// //   const helperText = errors?.[name]?.message;

// //   return (
// //     <Autocomplete
// //       disablePortal
// //       options={option}
// //       sx={{ width, height }}
// //       value={value}
// //       onChange={onChange}
// //       {...otherProps}
// //       renderInput={(params) => (
    
// //       <TextField
// //   {...params}
// //   label={label}
// //   required={required}
// //   error={hasError}
// //   helperText={helperText}
// //   {...formProps}
// //   sx={{
// //     '& .MuiInputBase-root': {
// //       height: height || '56px', // This will use the passed height
// //       minHeight: height || '56px',
// //       boxSizing: 'border-box',
// //     },
// //     '& .MuiInputBase-input': {
// //       padding: '14px',
// //     },
// //   }}
// // />
// //       )}
// //     />
// //   );
// // }


// import { Controller, useFormContext } from 'react-hook-form';

// const SelectSearch = ({
//   label = 'Field',
//   name,
//   option = [],
//   required = false,
//   errors,
//   height = '50px',
//   width = '100%',
//   validation = {},
//   value = '',
//   onChange,
//   placeholder,
//   ...otherProps
// }) => {
//   const { control } = useFormContext();
//   const isFormField = !!control && name;

//   const validationRules = isFormField
//     ? { ...validation, ...(required && { required: `${label} is required` }) }
//     : {};

//   return isFormField ? (
//     <Controller
//       name={name}
//       control={control}
//       rules={validationRules}
//       render={({ field }) => (
//         <Autocomplete
//           options={option}
//           getOptionLabel={(opt) => opt.label || ''}
//           isOptionEqualToValue={(opt, val) => opt.label === val}
//           value={option.find((opt) => opt.label === field.value) || null}
//           onChange={(_, newValue) => field.onChange(newValue ? newValue.label : '')}
//           renderInput={(params) => (
//             <TextField
//               {...params}
//               label={label}
//               placeholder={placeholder || label}
//               error={Boolean(errors?.[name])}
//               helperText={errors?.[name]?.message}
//               sx={{ width, '& .MuiInputBase-root': { height } }}
//               {...otherProps}
//             />
//           )}
//         />
//       )}
//     />
//   ) : (
//     <Autocomplete
//       options={option}
//       getOptionLabel={(opt) => opt.label || ''}
//       value={option.find((opt) => opt.label === value) || null}
//       onChange={(_, newValue) => onChange && onChange(newValue ? newValue.label : '')}
//       renderInput={(params) => (
//         <TextField
//           {...params}
//           label={label}
//           placeholder={placeholder || label}
//           sx={{ width, '& .MuiInputBase-root': { height } }}
//           {...otherProps}
//         />
//       )}
//     />
//   );
// };

// export default SelectSearch;

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { Controller, useFormContext } from 'react-hook-form';

const SelectSearch = ({
  label = 'Field',
  name,
  option = [],
  required = false,
  errors,
  height = '50px',
  width = '100%',
  validation = {},
  value = '',
  onChange,
  placeholder,
  ...otherProps
}) => {
  const { control } = useFormContext();
  const isFormField = !!control && name;

  const validationRules = isFormField
    ? { ...validation, ...(required && { required: `${label} is required` }) }
    : {};

  return isFormField ? (
    <Controller
      name={name}
      control={control}
      rules={validationRules}
      render={({ field }) => (
        <Autocomplete
          options={option}
          getOptionLabel={(opt) => opt.label || ''}
          isOptionEqualToValue={(opt, val) => opt.label === val}
          value={option.find((opt) => opt.label === field.value) || null}
          onChange={(_, newValue) => field.onChange(newValue ? newValue.label : '')}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              placeholder={placeholder || label}
              error={Boolean(errors?.[name])}
              helperText={errors?.[name]?.message}
              required={required}
              variant="outlined"
              sx={{ 
                height, 
                width,
                '& .MuiInputBase-root': {
                  height,
                  '& .MuiInputBase-input': {
                    padding: '10px 14px',
                    height,
                    boxSizing: 'border-box',
                  }
                }
              }}
              InputProps={{
                ...params.InputProps,
                sx: {
                  height,
                  '& .MuiInputBase-input': {
                    padding: '10px 14px',
                    height,
                    boxSizing: 'border-box',
                  }
                }
              }}
              {...otherProps}
            />
          )}
        />
      )}
    />
  ) : (
    <Autocomplete
      options={option}
      getOptionLabel={(opt) => opt.label || ''}
      value={option.find((opt) => opt.label === value) || null}
      onChange={(_, newValue) => onChange && onChange(newValue ? newValue.label : '')}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder || label}
          variant="outlined"
          sx={{ 
            height, 
            width,
            '& .MuiInputBase-root': {
              height,
              '& .MuiInputBase-input': {
                padding: '10px 14px',
                height,
                boxSizing: 'border-box',
              }
            }
          }}
          InputProps={{
            ...params.InputProps,
            sx: {
              height,
              '& .MuiInputBase-input': {
                padding: '10px 14px',
                height,
                boxSizing: 'border-box',
              }
            }
          }}
          {...otherProps}
        />
      )}
    />
  );
};

export default SelectSearch;