import Link from 'next/link';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>✦</span>
            <span className={styles.logoText}>Âmbar Viagens</span>
          </Link>

          <nav className={styles.nav}>
            <Link href="/" className={styles.navLink}>Início</Link>
            <Link href="/destinos" className={styles.navLink}>Destinos</Link>
            <a href="mailto:contato@ambarviagens.com" className={styles.navCta}>
              Fale Conosco
            </a>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <span className={styles.logoIcon}>✦</span>
            <span className={styles.logoText}>Âmbar Viagens</span>
            <p className={styles.footerTagline}>
              Cada destino, uma história dourada.
            </p>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.footerCol}>
              <h4>Navegação</h4>
              <Link href="/">Início</Link>
              <Link href="/destinos">Destinos</Link>
            </div>
            <div className={styles.footerCol}>
              <h4>Contato</h4>
              <a href="mailto:contato@ambarviagens.com">contato@ambarviagens.com</a>
              <span>+55 11 99999-0000</span>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© 2025 Âmbar Viagens. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
