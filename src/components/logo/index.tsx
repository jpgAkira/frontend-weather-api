import styles from "./logo.module.css";

type Props = {
  size: "small" | "medium" | "large";
};

const Logo = ({ size }: Props) => {
  return (
    <div className={styles.logo}>
      {size === "small" && (
        <img src="/logo.webp" alt="Outsider mark" height={24} width={24} />
      )}
      {size === "medium" && (
        <img src="/logo.webp" alt="Outsider mark" height={48} width={48} />
      )}
      {size === "large" && (
        <img src="/logo.webp" alt="Outsider mark" height={100} width={100} />
      )}
    </div>
  );
};
export default Logo;
