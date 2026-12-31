import Image from 'next/image'
import React from 'react'

import { isLocalAuthEnabled, isSsoEnabled } from '@/auth/config'
import { version } from '../../../package.json'

import { EditorStage } from './Scenes'
import './index.scss'

const areas = ['Páginas', 'Blog', 'Central de ajuda', 'Mídia']

/**
 * Split login for every way of signing in (local, SSO or both): brand panel on the left, access on
 * the right. The panel is positioned by ./index.scss (`.template-minimal:has(.login-welcome)`).
 */
export const LoginWelcome: React.FC = () => {
  const local = isLocalAuthEnabled()
  const sso = isSsoEnabled()
  if (!local && !sso) return null

  return (
    <>
      <aside className="login-welcome__panel">
        <Image
          alt="Digio"
          className="login-welcome__logo"
          height={52}
          src="/brand/logo-digio-branco.svg"
          unoptimized
          width={118}
        />
        <div className="login-welcome__panel-body">
          <h2 className="login-welcome__headline">Plataforma CMS</h2>
          <p className="login-welcome__lead">Edite, revise e publique o conteúdo em um só lugar.</p>
          <EditorStage />
          <ul className="login-welcome__areas" aria-label="Áreas do CMS">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="login-welcome">
        <p className="login-welcome__eyebrow">Login</p>
        <h1 className="login-welcome__title">Entre com sua conta</h1>
        <p className="login-welcome__text">
          {local && sso
            ? 'Entre com e-mail e senha ou com a conta corporativa.'
            : local
              ? 'Entre com o seu e-mail e senha para continuar.'
              : 'Use a sua conta corporativa para continuar.'}
        </p>
      </div>
      <p className="login-welcome__version">Digio CMS · versão {version}</p>
    </>
  )
}

export default LoginWelcome
