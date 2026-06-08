import Layout from '@/components/Layout/Layout';
import CardDestino from '@/components/CardDestino/CardDestino';
import { destinos } from '@/data/destinos';
import styles from './page.module.css';

export const metadata = {
  title: 'Destinos — Âmbar Viagens',
  description: 'Explore todos os destinos turísticos curados pela Âmbar Viagens.',
};

export default function DestinosPage() {
  const continentes = Array.from(new Set(destinos.map((d) => d.continente))).sort();

  return (
    <Layout>
      {/* ── PAGE HEADER ── */}
      <div className={styles.pageHeader}>
        <div className={styles.headerContent}>
          <span className={styles.eyebrow}>✦ Nossos Destinos</span>
          <h1 className={styles.pageTitle}>Onde você quer<br /><em>escrever sua história?</em></h1>
          <p className={styles.pageSubtitle}>
            {destinos.length} destinos selecionados em {continentes.length} continentes.
            Cada um com uma promessa única de transformação.
          </p>
        </div>
        <div className={styles.headerDecor} aria-hidden="true">
          {['Santorini', 'Kyoto', 'Patagônia', 'Maldivas', 'Marrakech', 'Machu Picchu'].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      </div>

      {/* ── FILTRO POR CONTINENTE (visual) ── */}
      <div className={styles.continenteBar}>
        <div className={styles.container}>
          <span className={styles.continenteLabel}>Regiões:</span>
          {continentes.map((c) => (
            <span key={c} className={styles.continenteTag}>{c}</span>
          ))}
        </div>
      </div>

      {/* ── GRID DE CARDS ── */}
      <section className={styles.listSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {destinos.map((destino) => (
              <CardDestino key={destino.id} destino={destino} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
