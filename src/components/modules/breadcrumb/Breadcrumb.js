import Link from "next/link";
import styles from "./breadcrumb.module.css";
const Breadcrumb = ({ route }) => {
  return (
    <div className={styles.breadcrumb}>
      <p className={styles.title}>{route}</p>
      <div className={styles.breadcrumb_title}>
        <Link href={"/"}>خانه</Link>
        <span>/</span>
        <p>{"..." + route.slice(0, 35)}</p>
      </div>
    </div>
  );
};

export default Breadcrumb;
