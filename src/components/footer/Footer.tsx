import { Link } from "react-router";
import styles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Link to={"https://github.com/jpgAkira"}>{`< Akira />`}</Link>
    </footer>
  );
};
export default Footer;
