import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import { site } from '@/data/site'
import { getAchievements } from '@/lib/content'

// Cartão de jogador da página "Sobre mim": foto em moldura de bloco e atributos estilo jogo
export async function ProfileCard() {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), 'public', site.photo))
  const achievements = (await getAchievements()).length

  return (
    <aside className="profile-card" aria-label="Cartão de jogador">
      <div className="profile-card-title">Player 1</div>
      <div className="profile-photo">
        {hasPhoto ? (
          <Image src={site.photo} alt={`Foto de ${site.fullName}`} width={400} height={400} sizes="(min-width: 1360px) 224px, 112px" priority />
        ) : (
          <img src="/images/player.svg" alt="" className="profile-photo-placeholder" />
        )}
      </div>
      {!hasPhoto && process.env.NODE_ENV === 'development' && (
        <p className="profile-photo-hint">
          Coloque sua foto em <code>public{site.photo}</code>
        </p>
      )}
      <div className="profile-info">
        <div className="profile-name">{site.fullName}</div>
        <dl className="profile-stats">
          <div>
            <dt>Classe</dt>
            <dd>{site.role}</dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>{site.location}</dd>
          </div>
          <div>
            <dt>Desde</dt>
            <dd>{site.careerStart}</dd>
          </div>
          <div>
            <dt>
              <img src="/images/coin.svg" alt="Conquistas" width="14" height="14" />
            </dt>
            <dd>× {String(achievements).padStart(2, '0')}</dd>
          </div>
        </dl>
      </div>
    </aside>
  )
}
