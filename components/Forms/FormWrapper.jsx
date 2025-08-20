// components/forms/FormProviderWrapper.jsx
import { FormProvider, useForm } from "react-hook-form";
import {yupResolver} from '@hookform/resolvers/yup'

const FormProviderWrapper = ({ children, onSubmit, defaultValues = {},schema }) => {
  const methods = useForm({ defaultValues, resolver:yupResolver(schema),mode:"onBlur"});

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>{children}</form>
    </FormProvider>
  );
};

export default FormProviderWrapper;
