import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/Layout/Layout';
import { destinos } from '@/data/destinos';
import styles from './page.module.css';

interface Props {
  params: { id: string };
}

export async function generateStaticParams() {
  return destinos.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: Props) {
  const destino = destinos.find((d) => d.id === params.id);
  if (!destino) return {};
  return {
    title: `${destino.nome} — Âmbar Viagens`,
    description: destino.descricao,
  };
}

export default function DetalheDestinoPage({ params }: Props) {
  const destino = destinos.find((d) => d.id === params.id);

  if (!destino) {
    notFound();
  }

  const outros = destinos.filter((d) => d.id !== destino.id).slice(0, 3);

  return (
    <Layout>
      {/* ── HERO DO DESTINO ── */}
      <div className={styles.hero}>
        <Image
          src={destino.imagem}
          alt={destino.nome}
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <Link href="/destinos" className={styles.backLink}>
            ← Todos os Destinos
          </Link>
          <span className={styles.heroContinent}>{destino.continente}</span>
          <h1 className={styles.heroTitle}>{destino.nome}</h1>
          <p className={styles.heroPais}>{destino.pais}</p>
        </div>
      </div>

      {/* ── CONTEÚDO PRINCIPAL ── */}
      <div className={styles.pageBody}>
        <div className={styles.container}>
          <div className={styles.layout}>

            {/* ── COLUNA PRINCIPAL ── */}
            <main className={styles.main}>
              <div className={styles.descricaoCard}>
                <h2>Sobre {destino.nome}</h2>
                <p className={styles.descricaoLead}>{destino.descricao}</p>
                <p className={styles.descricaoBody}>{destino.descricaoLonga}</p>
              </div>

              <div className={styles.destaquesCard}>
                <h2>O que fazer por lá</h2>
                <div className={styles.destaquesGrid}>
                  {destino.destaque.map((item, i) => (
                    <div key={item} className={styles.destaqueItem}>
                      <span className={styles.destaqueNum}>0{i + 1}</span>
                      <span className={styles.destaqueText}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </main>

            {/* ── SIDEBAR ── */}
            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <h3>Informações Rápidas</h3>

                <div className={styles.infoRow}>
                  <span className={styles.infoIcon}>🌍</span>
                  <div>
                    <span className={styles.infoLabel}>País</span>
                    <span className={styles.infoValue}>{destino.pais}</span>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <span className={styles.infoIcon}>🗺️</span>
                  <div>
                    <span className={styles.infoLabel}>Continente</span>
                    <span className={styles.infoValue}>{destino.continente}</span>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <span className={styles.infoIcon}>☀️</span>
                  <div>
                    <span className={styles.infoLabel}>Melhor Época</span>
                    <span className={styles.infoValue}>{destino.melhorEpoca}</span>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <span className={styles.infoIcon}>✦</span>
                  <div>
                    <span className={styles.infoLabel}>Destaques</span>
                    <span className={styles.infoValue}>{destino.destaque.length} atividades</span>
                  </div>
                </div>
              </div>

              <div className={styles.ctaSide}>
                <h3>Quer visitar {destino.nome}?</h3>
                <p>Entre em contato e monte seu roteiro personalizado com nossa equipe.</p>
                <a
                  href="mailto:contato@ambarviagens.com"
                  className={styles.ctaBtn}
                >
                  Falar com Especialista
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* ── OUTROS DESTINOS ── */}
      <section className={styles.outrosSection}>
        <div className={styles.container}>
          <h2 className={styles.outrosTitle}>Outros Destinos</h2>
          <div className={styles.outrosGrid}>
            {outros.map((d) => (
              <Link key={d.id} href={`/destinos/${d.id}`} className={styles.outroCard}>
                <div
                  className={styles.outroImg}
                  style={{ backgroundImage: `url(${d.imagem})` }}
                >
                  <div className={styles.outroOverlay} />
                  <div className={styles.outroInfo}>
                    <span className={styles.outroPais}>{d.pais}</span>
                    <span className={styles.outroNome}>{d.nome}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
