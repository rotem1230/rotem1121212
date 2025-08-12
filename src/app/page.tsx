import Calculator from '../components/Calculator';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>מחשבון</h1>
        <Calculator />
      </div>
    </main>
  );
}