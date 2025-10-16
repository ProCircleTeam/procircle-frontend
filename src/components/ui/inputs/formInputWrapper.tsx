import React from 'react';
import { InputWrapperContainer, InputLabel, ErrorMessage } from './styles';
import { FormInputWrapperProps } from './types';

const FormInputWrapper = ({ label, error, children, required }: FormInputWrapperProps) => {
  return (
    <InputWrapperContainer error={!!error}>
      {label && <InputLabel required={required}>{label}</InputLabel>}
      {children}
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </InputWrapperContainer>
  );
};

export default FormInputWrapper;