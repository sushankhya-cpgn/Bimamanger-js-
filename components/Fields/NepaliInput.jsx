
// import { useState } from "react";
// import { useFormContext } from "react-hook-form";


// function RomanToNepaliInput() {
//   const [value, setValue] = useState("");


//   const unicodeRomanToNepaliMap = [
//     "\u0020", // SPACE
//     "\u0021", // ! -> !
//     "\u0953", // ' -> '
//     "\u0023", // # -> #
//     "\u0024", // $ -> $
//     "\u0025", // % -> %
//     "\u0026", // & -> &
//     "\u0027", // ' -> '
//     "\u0028", // ( -> (
//     "\u0029", // ) -> )
//     "\u002A", // * -> *
//     "\u200C", // + -> ZWNJ
//     "\u002C", // , -> ,
//     "\u002D", // - -> -
//     "\u0964", // . -> ।
//     "\u094D", // / -> ्
//     "\u0966", // 0 -> ०
//     "\u0967", // 1 -> १
//     "\u0968", // 2 -> २
//     "\u0969", // 3 -> ३
//     "\u096A", // 4 -> ४
//     "\u096B", // 5 -> ५
//     "\u096C", // 6 -> ६
//     "\u096D", // 7 -> ७
//     "\u096E", // 8 -> ८
//     "\u096F", // 9 -> ९
//     "\u003A", // : -> :
//     "\u003B", // ; -> ;
//     "\u0919", // < -> ङ
//     "\u200D", // = -> ZWJ
//     "\u002e", // > -> ॥
//     "\u003F", // ? -> ?
//     "\u0040", // @ -> @
//     "\u0906", // A -> आ
//     "\u092D", // B -> भ
//     "\u091B", // C -> छ
//     "\u0927", // D -> ध
//     "\u0948", // E ->  ै
//     "\u090A", // F -> ऊ
//     "\u0918", // G -> घ
//     "\u0905", // H -> अ
//     "\u0940", // I ->  ी
//     "\u091D", // J -> झ
//     "\u0916", // K -> ख
//     "\u0965", // L -> ॥
//     "\u0902", // M ->  ं
//     "\u0923", // N -> ण
//     "\u0913", // O -> ओ
//     "\u092B", // P -> फ
//     "\u0920", // Q -> ठ
//     "\u0943", // R -> ृ
//     "\u0936", // S -> श
//     "\u0925", // T -> थ
//     "\u0942", // U ->  ू
//     "\u0901", // V ->  ँ
//     "\u0914", // W -> औ
//     "\u0922", // X -> ढ
//     "\u091E", // Y -> ञ
//     "\u090B", // Z -> ऋ
//     "\u0907", // [ -> इ
//     "\u0950", // \ -> ॐ
//     "\u090F", // ] -> ए
//     "\u005E", // ^ -> ^
//     "\u0952", // _ -> ॒
//     "\u093D", // ` -> ऽ
//     "\u093E", // a -> ा
//     "\u092C", // b -> ब
//     "\u091A", // c -> च
//     "\u0926", // d -> द
//     "\u0947", // e ->  े
//     "\u0909", // f -> उ
//     "\u0917", // g -> ग
//     "\u0939", // h -> ह
//     "\u093F", // i ->  ि
//     "\u091C", // j -> ज
//     "\u0915", // k -> क
//     "\u0932", // l -> ल
//     "\u092E", // m -> म
//     "\u0928", // n -> न
//     "\u094B", // o ->  ो
//     "\u092A", // p -> प
//     "\u091F", // q -> ट
//     "\u0930", // r -> र
//     "\u0938", // s -> स
//     "\u0924", // t -> त
//     "\u0941", // u ->  ु
//     "\u0935", // v -> व
//     "\u094C", // w -> ौ
//     "\u0921", // x -> ड
//     "\u092F", // y -> य
//     "\u0937", // z -> ष
//     "\u0908", // { -> ई
//     "\u0903", // | -> ः
//     "\u0910", // } -> ऐ
//     "\u093C", // ~ -> ़
//   ];

//   const mapCharToNepali = (char) => {
//     const code = char.charCodeAt(0);
//     if (code >= 32 && code < 32 + unicodeRomanToNepaliMap.length) {
//       return unicodeRomanToNepaliMap[code - 32];
//     }
//     return char;
//   };

//   const handleChange = (e) => {
//     const input = e.target.value;
//     const converted = [...input].map(mapCharToNepali).join("");

//     setValue(converted);
//   };

 

//   return (
//     <>
//       <input
//         type="text"
//         value={value}
//         onChange={handleChange}
//         style={{ fontSize: 20, width: "100%", marginTop: 8 }}
//         placeholder="Type here..."
//       />
      

//     </>
//   );
// }

// export default RomanToNepaliInput;




import { useState, useEffect } from "react";
import { TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

const unicodeRomanToNepaliMap = [
  "\u0020", "\u0021", "\u0953", "\u0023", "\u0024", "\u0025", "\u0026", "\u0027",
  "\u0028", "\u0029", "\u002A", "\u200C", "\u002C", "\u002D", "\u0964", "\u094D",
  "\u0966", "\u0967", "\u0968", "\u0969", "\u096A", "\u096B", "\u096C", "\u096D",
  "\u096E", "\u096F", "\u003A", "\u003B", "\u0919", "\u200D", "\u002E", "\u003F",
  "\u0040", "\u0906", "\u092D", "\u091B", "\u0927", "\u0948", "\u090A", "\u0918",
  "\u0905", "\u0940", "\u091D", "\u0916", "\u0965", "\u0902", "\u0923", "\u0913",
  "\u092B", "\u0920", "\u0943", "\u0936", "\u0925", "\u0942", "\u0901", "\u0914",
  "\u0922", "\u091E", "\u090B", "\u0907", "\u0950", "\u090F", "\u005E", "\u0952",
  "\u093D", "\u093E", "\u092C", "\u091A", "\u0926", "\u0947", "\u0909", "\u0917",
  "\u0939", "\u093F", "\u091C", "\u0915", "\u0932", "\u092E", "\u0928", "\u094B",
  "\u092A", "\u091F", "\u0930", "\u0938", "\u0924", "\u0941", "\u0935", "\u094C",
  "\u0921", "\u092F", "\u0937", "\u0908", "\u0903", "\u0910", "\u093C"
];

function mapCharToNepali(char) {
  const code = char.charCodeAt(0);
  if (code >= 32 && code < 32 + unicodeRomanToNepaliMap.length) {
    return unicodeRomanToNepaliMap[code - 32];
  }
  return char;
}

export default function RomanToNepaliInput({
  label,
  name,
  register,
  required = false,
  errors,
  height = "50px",
  width = "100%",
  validation = {},
  placeholder,
  value,
  onChange,
  ...otherProps
}) {
  const isFormField = register && name;
  const { setValue, watch } = useFormContext() || {};
  
  // For form fields, watch the form value; for non-form, use local state
  const formValue = isFormField && watch ? watch(name) : undefined;
  const [localValue, setLocalValue] = useState(value || "");
  
  const currentValue = isFormField ? (formValue || "") : localValue;

  const validationRules = isFormField ? {
    ...validation,
    ...(required && { required: `${label || name} is required` })
  } : {};

  const formProps = isFormField ? {
    error: Boolean(errors?.[name]),
    helperText: errors?.[name]?.message,
    required,
  } : {};

  const handleInputChange = (e) => {
    const input = e.target.value;
    const converted = [...input].map(mapCharToNepali).join("");
  
    if (isFormField && setValue) {
      setValue(name, converted, { shouldValidate: true, shouldDirty: true });
    }
  
    if (!isFormField) {
      setLocalValue(converted);
      if (onChange) onChange(converted);
    }
  };
  
  useEffect(() => {
    if (!isFormField) {
      setLocalValue(value || "");
    }
  }, [value, isFormField]);

  // Get register props but exclude onChange and value to avoid conflicts
  const registerProps = isFormField ? register(name, validationRules) : {};
  const { onChange: registerOnChange, value: registerValue, ...otherRegisterProps } = registerProps;

  return (
    // <TextField
    //   label={label}
    //   value={currentValue}
    //   onChange={handleInputChange} // Use our custom onChange
    //   placeholder={placeholder || label}
    //   type="text"
    //   variant="outlined"
    //   sx={{ width }}
    //   InputProps={{
    //     sx: {
    //       height,
    //       '& .MuiInputBase-input': {
    //         padding: '10px 14px',
    //         height,
    //         boxSizing: 'border-box',
    //         fontSize: 18,
    //       },
    //     },
    //   }}
    //   {...otherRegisterProps} // Spread other register props (name, ref, etc.) but not onChange/value
    //   {...formProps}
    //   {...otherProps}
    // />
    <TextField
  label={label}
  name={name}
  value={currentValue}
  onChange={handleInputChange}
  inputRef={registerProps.ref}
  placeholder={placeholder || label}
  type="text"
  variant="outlined"
  sx={{ width }}
  InputProps={{
    sx: {
      height,
      '& .MuiInputBase-input': {
        padding: '10px 14px',
        height,
        boxSizing: 'border-box',
        fontSize: 18,
      },
    },
  }}
  {...formProps}
  {...otherProps}
/>

  );
}