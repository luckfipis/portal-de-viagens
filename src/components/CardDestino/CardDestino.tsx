import Link from 'next/link';
import Image from 'next/image';
import { Destino } from '@/data/destinos';
import styles from './CardDestino.module.css';

interface CardDestinoProps {
  destino: Destino;
}

export default function CardDestino({ destino }: CardDestinoProps) {
  return (
    <Link href={`/destinos/${destino.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={destino.imagem}
          alt={destino.nome}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
        <div className={styles.overlay} />
        <span className={styles.continente}>{destino.continente}</span>
        <div className={styles.hoverContent}>
          <span className={styles.hoverCta}>Explorar destino →</span>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.pais}>{destino.pais}</span>
          <span className={styles.epoca}>✦ {destino.melhorEpoca}</span>
        </div>
        <h3 className={styles.nome}>{destino.nome}</h3>
        <p className={styles.descricao}>{destino.descricao}</p>

        <div className={styles.destaques}>
          {destino.destaque.slice(0, 2).map((d) => (
            <span key={d} className={styles.tag}>{d}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
