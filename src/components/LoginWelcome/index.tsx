import React from 'react'

import { isLocalAuthEnabled, isSsoEnabled } from '@/auth/config'
import { version } from '../../../package.json'

import './index.scss'

const areas = ['Páginas', 'Blog', 'Central de ajuda', 'Mídia']

/** Decorative mini page editor: sidebar with the areas, a page made of blocks and a "published" badge. */
const EditorIllustration: React.FC = () => (
  <svg
    aria-hidden="true"
    className="login-welcome__art"
    fill="none"
    viewBox="0 0 520 340"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect fill="#fff" height="320" rx="16" width="500" x="10" y="10" />
    <path d="M10 26a16 16 0 0 1 16-16h468a16 16 0 0 1 16 16v22H10z" fill="#EAEFFE" />
    <circle cx="32" cy="29" fill="#CC092F" r="5" />
    <circle cx="48" cy="29" fill="#F8B019" r="5" />
    <circle cx="64" cy="29" fill="#A6CE39" r="5" />
    <rect fill="#fff" height="18" rx="9" width="200" x="160" y="20" />
    <path d="M10 48h120v266a16 16 0 0 1-16 16H26a16 16 0 0 1-16-16z" fill="#F5F6F7" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect
          fill={i === 0 ? '#2E5EF4' : '#CBCDD6'}
          height="10"
          rx="3"
          width="10"
          x="26"
          y={78 + i * 32}
        />
        <rect
          fill={i === 0 ? '#122662' : '#CBCDD6'}
          height="8"
          rx="4"
          width={i === 2 ? 64 : 52}
          x="46"
          y={79 + i * 32}
        />
      </g>
    ))}
    {/* Hero block */}
    <rect fill="#122662" height="122" rx="10" width="348" x="146" y="62" />
    <rect fill="#33EDE2" height="10" rx="5" width="110" x="166" y="82" />
    <rect fill="#fff" height="9" rx="4.5" width="220" x="166" y="106" />
    <rect fill="#fff" height="9" opacity=".6" rx="4.5" width="160" x="166" y="122" />
    <rect fill="#CC092F" height="22" rx="6" width="76" x="166" y="146" />
    {/* Card blocks */}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect
          fill="#F5F6F7"
          height="72"
          rx="10"
          stroke="#E3E5EA"
          width="108"
          x={146 + i * 120}
          y="200"
        />
        <rect fill="#C0CFFC" height="26" rx="6" width="88" x={156 + i * 120} y="210" />
        <rect fill="#CBCDD6" height="7" rx="3.5" width="72" x={156 + i * 120} y="245" />
        <rect fill="#CBCDD6" height="7" rx="3.5" width="48" x={156 + i * 120} y="257" />
      </g>
    ))}
    {/* Selection around the hero block */}
    <rect
      fill="none"
      height="132"
      rx="13"
      stroke="#2E5EF4"
      strokeDasharray="6 5"
      strokeWidth="2"
      width="358"
      x="141"
      y="57"
    />
    {[
      [141, 57],
      [499, 57],
      [141, 189],
      [499, 189],
    ].map(([x, y]) => (
      <rect
        fill="#fff"
        height="8"
        key={`${x}-${y}`}
        rx="2"
        stroke="#2E5EF4"
        strokeWidth="2"
        width="8"
        x={x - 4}
        y={y - 4}
      />
    ))}
    {/* Status */}
    <rect fill="#E3E5EA" height="7" rx="3.5" width="64" x="146" y="293" />
    <rect fill="#EEEEF1" height="7" rx="3.5" width="40" x="146" y="305" />
    <rect fill="#A6CE39" height="30" rx="15" width="112" x="382" y="284" />
    <path
      d="m400 299 5 5 9-10"
      stroke="#122662"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
    />
    <text
      fill="#122662"
      fontFamily="Montserrat, sans-serif"
      fontSize="12"
      fontWeight="600"
      x="422"
      y="303"
    >
      Publicado
    </text>
  </svg>
)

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
        <img alt="Digio" className="login-welcome__logo" src="/brand/logo-digio-branco.svg" />
        <div className="login-welcome__panel-body">
          <p className="login-welcome__badge">CMS</p>
          <h2 className="login-welcome__headline">Digio CMS</h2>
          <p className="login-welcome__lead">
            O sistema de gestão de conteúdo dos sites da Digio. Edite, revise e publique em um só
            lugar.
          </p>
          <EditorIllustration />
          <ul className="login-welcome__areas" aria-label="Áreas do CMS">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="login-welcome">
        <p className="login-welcome__eyebrow">Digio CMS</p>
        <h1 className="login-welcome__title">Entre com sua conta</h1>
        <p className="login-welcome__text">
          {local && sso
            ? 'Entre com e-mail e senha ou com a sua conta corporativa.'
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
