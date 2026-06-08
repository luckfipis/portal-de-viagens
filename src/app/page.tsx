import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import { destinos } from '@/data/destinos';
import styles from './page.module.css';

export default function HomePage() {
  const destaqueDestinos = destinos.slice(0, 3);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroPattern} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>✦ Portal de Viagens</span>
          <h1 className={styles.heroTitle}>
            O mundo tem
            <em> histórias douradas</em>
            {' '}esperando por você
          </h1>
          <p className={styles.heroSubtitle}>
            Descubra destinos extraordinários selecionados a dedo — de santuários antigos
            a paraísos tropicais. Cada viagem é uma página em branco.
          </p>
          <div className={styles.heroActions}>
            <Link href="/destinos" className={styles.btnPrimary}>
              Ver Todos os Destinos
            </Link>
            <a href="#sobre" className={styles.btnSecondary}>
              Saiba Mais
            </a>
          </div>
        </div>

        <div className={styles.heroStats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>6</span>
            <span className={styles.statLabel}>Destinos</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>4</span>
            <span className={styles.statLabel}>Continentes</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>∞</span>
            <span className={styles.statLabel}>Memórias</span>
          </div>
        </div>
      </section>

      {/* ── SOBRE ── */}
      <section id="sobre" className={styles.sobre}>
        <div className={styles.container}>
          <div className={styles.sobreGrid}>
            <div className={styles.sobreText}>
              <span className={styles.eyebrow}>Por que a Âmbar?</span>
              <h2 className={styles.sectionTitle}>Viajamos para sentir,<br />não apenas para ver</h2>
              <p>
                Na Âmbar Viagens, acreditamos que a melhor viagem é aquela que transforma.
                Cada destino em nosso portfólio foi escolhido não pela popularidade, mas pela
                capacidade de provocar aquele silêncio interior — o momento em que o mundo para.
              </p>
              <p>
                De templos milenares no coração do Japão a geleiras patagônicas no fim do mundo,
                curadoria é o nosso ofício e a sua experiência é o nosso propósito.
              </p>
              <Link href="/destinos" className={styles.btnPrimary}>
                Explorar Destinos →
              </Link>
            </div>

            <div className={styles.sobreFeatures}>
              {[
                { icon: '🗺️', titulo: 'Curadoria Exclusiva', texto: 'Destinos selecionados por critérios de autenticidade e impacto.' },
                { icon: '🌅', titulo: 'Experiências Únicas', texto: 'Cada roteiro vai além dos pontos turísticos convencionais.' },
                { icon: '🌿', titulo: 'Turismo Consciente', texto: 'Viajamos com respeito ao meio ambiente e às culturas locais.' },
                { icon: '📖', titulo: 'Histórias Reais', texto: 'Conteúdos detalhados para que você chegue preparado.' },
              ].map((f) => (
                <div key={f.titulo} className={styles.feature}>
                  <span className={styles.featureIcon}>{f.icon}</span>
                  <div>
                    <h4>{f.titulo}</h4>
                    <p>{f.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DESTINOS EM DESTAQUE ── */}
      <section className={styles.destaqueSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Seleção da Semana</span>
            <h2 className={styles.sectionTitle}>Destinos em Destaque</h2>
          </div>

          <div className={styles.destaqueGrid}>
            {destaqueDestinos.map((d) => (
              <Link key={d.id} href={`/destinos/${d.id}`} className={styles.destaqueCard}>
                <div
                  className={styles.destaqueImg}
                  style={{ backgroundImage: `url(${d.imagem})` }}
                >
                  <div className={styles.destaqueOverlay} />
                  <div className={styles.destaqueInfo}>
                    <span className={styles.destaquePais}>{d.pais}</span>
                    <h3 className={styles.destaqueNome}>{d.nome}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className={styles.sectionCta}>
            <Link href="/destinos" className={styles.btnOutline}>
              Ver todos os 6 destinos →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <span className={styles.ctaDecor}>✦</span>
            <h2>Pronto para a próxima aventura?</h2>
            <p>Navegue pelos nossos destinos e encontre o lugar que vai ficar na sua memória para sempre.</p>
            <Link href="/destinos" className={styles.btnLight}>
              Descobrir Destinos
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
