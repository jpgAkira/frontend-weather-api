import styles from "./button.module.css";

type Props = {
  children: React.ReactNode;
  type: "button" | "submit";
  disabled: boolean;
} & React.InputHTMLAttributes<HTMLButtonElement>;

const Button = ({ type, disabled, children, ...props }: Props) => {
  return (
    <button
      type={type}
      disabled={disabled}
      {...props}
      className={styles.button}
    >
      {children}
    </button>
  );
};
export default Button;
