import React from 'react'

/**
 * Decorative mini editor of the login panel, one scene per area of the CMS. The scenes are stacked
 * and cross-fade in a loop (CSS only, see ./index.scss); the chips below the stage light up in the
 * same rhythm. Everything is aria-hidden: the chips are the accessible list of areas.
 */

type Tone = 'done' | 'scheduled'

const Badge: React.FC<{ label: string; tone: Tone }> = ({ label, tone }) => (
  <g>
    <rect
      fill={tone === 'done' ? '#A6CE39' : '#DBE5FF'}
      height="30"
      rx="15"
      width="112"
      x="382"
      y="284"
    />
    {tone === 'done' ? (
      <path
        d="m400 299 5 5 9-10"
        stroke="#122662"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    ) : (
      <>
        <circle cx="406" cy="299" r="7" stroke="#1C3892" strokeWidth="2" />
        <path d="M406 295v4l3 2" stroke="#1C3892" strokeLinecap="round" strokeWidth="2" />
      </>
    )}
    <text
      fill={tone === 'done' ? '#122662' : '#1C3892'}
      fontFamily="Montserrat, sans-serif"
      fontSize="12"
      fontWeight="600"
      x="422"
      y="303"
    >
      {label}
    </text>
  </g>
)

/** Window with the sidebar (the active area is highlighted) and the status badge. */
const Frame: React.FC<{
  active: number
  badge: { label: string; tone: Tone }
  children: React.ReactNode
}> = ({ active, badge, children }) => (
  <svg
    aria-hidden="true"
    className="login-welcome__scene"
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
          fill={i === active ? '#2E5EF4' : '#CBCDD6'}
          height="10"
          rx="3"
          width="10"
          x="26"
          y={78 + i * 32}
        />
        <rect
          fill={i === active ? '#122662' : '#CBCDD6'}
          height="8"
          rx="4"
          width={i === 2 ? 64 : 52}
          x="46"
          y={79 + i * 32}
        />
      </g>
    ))}
    {children}
    <rect fill="#E3E5EA" height="7" rx="3.5" width="64" x="146" y="293" />
    <rect fill="#EEEEF1" height="7" rx="3.5" width="40" x="146" y="305" />
    <Badge {...badge} />
  </svg>
)

const Handles: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <>
    <rect
      fill="none"
      height={h}
      rx="13"
      stroke="#2E5EF4"
      strokeDasharray="6 5"
      strokeWidth="2"
      width={w}
      x={x}
      y={y}
    />
    {[
      [x, y],
      [x + w, y],
      [x, y + h],
      [x + w, y + h],
    ].map(([cx, cy]) => (
      <rect
        fill="#fff"
        height="8"
        key={`${cx}-${cy}`}
        rx="2"
        stroke="#2E5EF4"
        strokeWidth="2"
        width="8"
        x={cx - 4}
        y={cy - 4}
      />
    ))}
  </>
)

/** Pages: a page made of blocks, with the hero block selected. */
const PagesScene: React.FC = () => (
  <Frame active={0} badge={{ label: 'Publicado', tone: 'done' }}>
    <rect fill="#122662" height="122" rx="10" width="348" x="146" y="62" />
    <rect fill="#33EDE2" height="10" rx="5" width="110" x="166" y="82" />
    <rect fill="#fff" height="9" rx="4.5" width="220" x="166" y="106" />
    <rect fill="#fff" height="9" opacity=".6" rx="4.5" width="160" x="166" y="122" />
    <rect fill="#CC092F" height="22" rx="6" width="76" x="166" y="146" />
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
    <Handles h={132} w={358} x={141} y={57} />
  </Frame>
)

/** Blog: a post with cover, title being typed, text and categories. */
const BlogScene: React.FC = () => (
  <Frame active={1} badge={{ label: 'Agendado', tone: 'scheduled' }}>
    <rect fill="#C0CFFC" height="100" rx="10" width="348" x="146" y="62" />
    <circle cx="462" cy="88" fill="#fff" opacity=".9" r="11" />
    <path d="M146 162l80-60 60 44 44-32 164 48v10H146z" fill="#2E5EF4" opacity=".4" />
    <path d="M146 162l110-38 70 28 54-20 114 30v10H146z" fill="#122662" opacity=".55" />
    <rect fill="#122662" height="14" rx="7" width="230" x="146" y="176" />
    <rect fill="#2E5EF4" height="20" rx="1" width="2.5" x="384" y="173" />
    <rect fill="#CBCDD6" height="8" rx="4" width="340" x="146" y="202" />
    <rect fill="#CBCDD6" height="8" rx="4" width="320" x="146" y="218" />
    <rect fill="#CBCDD6" height="8" rx="4" width="230" x="146" y="234" />
    <rect fill="#EAEFFE" height="22" rx="11" width="78" x="146" y="252" />
    <rect fill="#2E5EF4" height="6" rx="3" width="50" x="160" y="260" />
    <rect fill="#EAEFFE" height="22" rx="11" width="62" x="232" y="252" />
    <rect fill="#2E5EF4" height="6" rx="3" width="34" x="246" y="260" />
  </Frame>
)

/** Help center: search and questions, the first one open. */
const HelpScene: React.FC = () => (
  <Frame active={2} badge={{ label: 'Publicado', tone: 'done' }}>
    <rect fill="#F5F6F7" height="36" rx="18" stroke="#E3E5EA" width="348" x="146" y="62" />
    <circle cx="170" cy="80" r="6" stroke="#7A7F91" strokeWidth="2" />
    <path d="m175 85 5 5" stroke="#7A7F91" strokeLinecap="round" strokeWidth="2" />
    <rect fill="#CBCDD6" height="7" rx="3.5" width="120" x="190" y="76" />
    <rect fill="#F5F6F7" height="84" rx="10" stroke="#E3E5EA" width="348" x="146" y="112" />
    <rect fill="#122662" height="9" rx="4.5" width="210" x="162" y="128" />
    <path d="m470 132 6-6 6 6" stroke="#122662" strokeLinecap="round" strokeWidth="2" />
    <rect fill="#CBCDD6" height="7" rx="3.5" width="300" x="162" y="150" />
    <rect fill="#CBCDD6" height="7" rx="3.5" width="276" x="162" y="166" />
    <rect fill="#CBCDD6" height="7" rx="3.5" width="170" x="162" y="182" />
    {[206, 244].map((y, i) => (
      <g key={y}>
        <rect fill="#F5F6F7" height="30" rx="10" stroke="#E3E5EA" width="348" x="146" y={y} />
        <rect fill="#9EA3B5" height="8" rx="4" width={i === 0 ? 236 : 190} x="162" y={y + 11} />
        <path d={`m470 ${y + 12} 6 6 6-6`} stroke="#9EA3B5" strokeLinecap="round" strokeWidth="2" />
      </g>
    ))}
  </Frame>
)

const tiles = ['#C0CFFC', '#A6F5EF', '#F0B5C1', '#FCDFA3', '#DBEBB0', '#C0CFFC']

/** Media: library grid, one file selected, upload area. */
const MediaScene: React.FC = () => (
  <Frame active={3} badge={{ label: 'Enviado', tone: 'done' }}>
    {tiles.map((fill, i) => {
      const x = 146 + (i % 3) * 120
      const y = 62 + Math.floor(i / 3) * 88
      return (
        <g key={i}>
          <rect fill={fill} height="78" rx="10" width="108" x={x} y={y} />
          <circle cx={x + 82} cy={y + 20} fill="#fff" opacity=".85" r="8" />
          <path
            d={`M${x} ${y + 60}l34-24 24 18 20-12 30 20v6a10 10 0 0 1-10 10H${x + 10}a10 10 0 0 1-10-10z`}
            fill="#122662"
            opacity=".3"
          />
        </g>
      )
    })}
    <rect
      fill="none"
      height="78"
      rx="11"
      stroke="#2E5EF4"
      strokeWidth="3"
      width="108"
      x="266"
      y="62"
    />
    <circle cx="362" cy="72" fill="#2E5EF4" r="10" />
    <path
      d="m357 72 4 4 6-8"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
    />
    <rect
      fill="none"
      height="30"
      rx="10"
      stroke="#CBCDD6"
      strokeDasharray="6 5"
      strokeWidth="2"
      width="348"
      x="146"
      y="242"
    />
    <path d="M300 257h14m-7-7v14" stroke="#7A7F91" strokeLinecap="round" strokeWidth="2" />
    <rect fill="#CBCDD6" height="7" rx="3.5" width="90" x="324" y="254" />
  </Frame>
)

export const EditorStage: React.FC = () => (
  <div aria-hidden="true" className="login-welcome__stage">
    <PagesScene />
    <BlogScene />
    <HelpScene />
    <MediaScene />
  </div>
)
