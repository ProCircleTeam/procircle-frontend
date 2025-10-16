import { Control, FieldValues, RegisterOptions } from "react-hook-form";

export type FormInputWrapperProps = {
  label?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  children: React.ReactNode;
}


export type TextInputProps = {
  name: string;
  label?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  type?: 'text' | 'password' | 'textarea';
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  maxLength?: number;
  toggleVisibility?: boolean;
  control?: Control<FieldValues>;
  rules?: RegisterOptions; 
}