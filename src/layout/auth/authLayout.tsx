import styles from "./authLayout.module.css";
import { Outlet } from "react-router";
import Footer from "../../components/footer/Footer";

const AuthLayout = () => {
  return (
    <div className={styles.container}>
      <main className={styles.children}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
export default AuthLayout;
