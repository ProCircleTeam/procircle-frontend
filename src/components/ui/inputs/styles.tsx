import styled from '@emotion/styled';
import { TextField } from '@mui/material';

export const InputWrapperContainer = styled.div<{ error?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  position: relative;
  margin-bottom: 1rem;
`;

export const InputLabel = styled.label<{ required?: boolean }>`
  font-size: var(--pc-font-size-base);
  font-weight: var(--pc-font-weight-medium);
  color: var(--pc-color-black);
  display: block;

  ${({ required }) =>
    required &&
    `&::after {
      content: ' *';
      color: var(--pc-color-danger);
    }`
  }
`;

export const ErrorMessage = styled.span`
  color: var(--pc-color-danger);
  font-size: var(--pc-font-size-xs);
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const StyledTextField = styled(TextField)<{ error?: boolean }>`
  & .MuiOutlinedInput-root {
    border-radius: 8px;
    background-color: ${({ disabled }) => 
      disabled ? 'var(--pc-color-smoke-gray)' : 'var(--pc-color-white)'};
    
    & fieldset {
      border-color: ${({ error }) => 
        error ? 'var(--pc-color-danger)' : 'var(--pc-color-border)'};
    }
    
    &:hover fieldset {
      border-color: ${({ error, disabled }) =>
        disabled
          ? 'var(--pc-color-border)'
          : error
          ? 'var(--pc-color-danger)'
          : 'var(--pc-color-charcoal)'};
    }
    
    &.Mui-focused fieldset {
      border-color: ${({ error }) =>
        error ? 'var(--pc-color-danger)' : 'var(--pc-color-primary)'};
    }
  }

  & .MuiInputBase-input {
    padding: 0.625rem 0.75rem;
    font-size: 15px;
  }
`;