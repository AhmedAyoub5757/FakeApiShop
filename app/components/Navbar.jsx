import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>MyShop</div>
      <ul className={styles.navLinks}>
        <li>
          <Link href="/" className={styles.link}>Home</Link>
        </li>
        <li>
          <Link href="/products" className={styles.link}>Products</Link>
        </li>
      </ul>
    </nav>
  );
}