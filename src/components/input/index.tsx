import { useState } from "react";
import styles from "./input.module.css";
import { Eye, EyeOff } from "lucide-react";
import type { FieldError } from "react-hook-form";

type Props = {
  placeholder: string;
  type?: string;
  disabled?: boolean;
  error?: string | FieldError;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input = ({
  placeholder,
  error,
  type = "text",
  disabled = false,
  required = true,
  ...props
}: Props) => {
  const [inputType, setInputType] = useState<string>(type);

  const toggleVisibilite = () =>
    inputType === "password" ? setInputType("text") : setInputType("password");

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        type={inputType}
        {...props}
      />
      {type === "password" && (
        <span onClick={toggleVisibilite} className={styles.span}>
          {inputType === "password" ? (
            <Eye className={styles.icon} />
          ) : (
            <EyeOff className={styles.icon} />
          )}
        </span>
      )}
      {error && <span className={styles.error}>{error.toString()}</span>}
    </div>
  );
};
export default Input;
