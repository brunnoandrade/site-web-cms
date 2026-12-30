import { postgresAdapter } from '@payloadcms/db-postgres'
import { en } from '@payloadcms/translations/languages/en'
import { pt } from '@payloadcms/translations/languages/pt'
import { s3Storage } from '@payloadcms/storage-s3'
import sharp from 'sharp'
import { createHash, timingSafeEqual } from 'crypto'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Authors } from './collections/Authors'
import { BlogMigrations } from './collections/BlogMigrations'
import { Faqs } from './collections/Faqs'
import { HelpCategories } from './collections/HelpCategories'
import { HelpTopics } from './collections/HelpTopics'
import { Tenants } from './collections/Tenants'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { logger } from './lib/logger'
import { migrations } from './migrations'
import { plugins } from './plugins'
import { optionalMediaPlugin } from './plugins/optionalMedia'
import { seoRolePlugin } from './access/seoRole'
import { versionAuthorPlugin } from './versionAuthor/plugin'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL, getWebURL } from './utilities/getURL'
import { isLocalDatabase } from './utilities/localDatabase'

import { assertStrongSecrets } from './utilities/assertSecrets'

assertStrongSecrets()

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    // Light and dark are available; light is the default (see src/proxy.ts).
    theme: 'all',
    components: {
      // Digio logo on the login page and the compact mark in the navigation.
      graphics: {
        Logo: '@/components/DigioLogo#DigioLogo',
        Icon: '@/components/DigioLogo#DigioIcon',
      },
      // Welcome text above the button when SSO is the only login (see components/LoginWelcome).
      beforeLogin: ['@/components/LoginWelcome'],
      // "Entrar com SSO" below the local login form (see src/auth).
      afterLogin: ['@/components/SsoLogin'],
      // Design system of the properties that enabled it (Aparência tab), open to their users.
      afterNavLinks: ['@/components/admin/DesignSystem/NavLinkGate#DesignSystemNavLinkGate'],
      views: {
        designSystem: {
          Component: '@/components/admin/DesignSystem/View#DesignSystemView',
          path: '/design-system',
          meta: { title: 'Design System' },
        },
      },
      // Local and SSO accounts have separate logouts.
      logout: {
        Button: '@/components/LogoutButton',
      },
    },
    meta: {
      titleSuffix: '- Digio',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/icon.svg?v=2' }],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  // Admin UI in Portuguese (default, see src/proxy.ts) or English, chosen in the user's account.
  i18n: {
    fallbackLanguage: 'pt',
    supportedLanguages: { pt, en },
  },
  // JSON on stdout (pino), same shape family as src/lib/logger.ts; level via LOG_LEVEL.
  // Production only: locally Payload keeps its readable output.
  logger:
    process.env.NODE_ENV !== 'production'
      ? undefined
      : {
          options: {
            level: process.env.LOG_LEVEL || 'info',
            formatters: { level: (label) => ({ level: label }) },
            base: { service: 'web-platform', source: 'cms' },
          },
        },
  // The pool emits 'error' for idle connections the server dropped (RDS failover, restart). With
  // no listener Node treats it as uncaught; here it is logged and the pool opens a new one.
  onInit: async (payload) => {
    const pool = (payload.db as { pool?: { on: (e: string, cb: (err: Error) => void) => void } })
      .pool
    pool?.on('error', (err) =>
      logger.error('database pool connection error', { source: 'database', err }),
    )
  },
  db: postgresAdapter({
    // Schema comes from migrations (src/migrations). In production they run on startup;
    // locally, dev mode keeps using schema push. Create one with `npm run payload migrate:create`.
    prodMigrations: migrations,
    // Push only against a local database. Payload pushes whenever NODE_ENV is not production, so a
    // `payload run` script pointed at HML/PRD would push there and leave the `dev` row that makes
    // the next deploy hang on migrate (docs/banco-e-migracoes.md).
    push: isLocalDatabase(process.env.DATABASE_URL),
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      // Without a timeout an unreachable database hangs the request and nothing is logged.
      // pg also counts the wait for a free pool client here. Outside production, schema push
      // fires hundreds of queries at once on startup and 5 s made it fail, so allow 60 s there.
      connectionTimeoutMillis:
        Number(process.env.DB_CONNECTION_TIMEOUT_MS) ||
        (process.env.NODE_ENV === 'production' ? 5000 : 60000),
    },
  }),
  collections: [
    Pages,
    Posts,
    Categories,
    Authors,
    BlogMigrations,
    Media,
    Faqs,
    HelpCategories,
    HelpTopics,
    Header,
    Footer,
    Tenants,
    Users,
  ],
  // REST only (the website uses it): GraphQL would expose introspection and let one request
  // fan out into hundreds of aliased queries.
  graphQL: { disable: true },
  serverURL: getServerSideURL(),
  // The website runs in this same app (same origin by default); the extra origin covers a
  // WEB_URL set apart (live preview, admin bar with the editor's session cookie).
  cors: [getServerSideURL(), getWebURL()],
  csrf: [getServerSideURL(), getWebURL()],
  plugins: [
    ...plugins,
    // Who made each change, in every version history.
    versionAuthorPlugin,
    // The SEO role edits only the SEO tab; after the plugins above, which add fields.
    seoRolePlugin,
    // Content load without assets: images stop being required, in that process only.
    optionalMediaPlugin,
    // Media files live in S3-compatible storage (MinIO locally, CDN in higher environments).
    // Files are served straight from MEDIA_PUBLIC_URL instead of through this CMS, so the
    // website keeps showing images even when the CMS is down. Media is public by design.
    s3Storage({
      collections: {
        media: {
          // Each file goes under tenants/<tenant-slug>/ (set by the setTenantPrefix hook).
          prefix: 'tenants',
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) =>
            [process.env.MEDIA_PUBLIC_URL, prefix, filename].filter(Boolean).join('/'),
        },
      },
      bucket: process.env.S3_BUCKET,
      config: {
        // Without keys (UAT/PRD) the SDK uses the pod's IAM role (IRSA). An empty `credentials`
        // object would count as explicit credentials and block that fallback.
        ...(process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
          ? {
              credentials: {
                accessKeyId: process.env.S3_ACCESS_KEY_ID,
                secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
              },
            }
          : {}),
        region: process.env.S3_REGION,
        endpoint: process.env.S3_ENDPOINT || undefined,
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
      },
    }),
  ],
  // Upload size cap (busboy): keeps oversized files from exhausting memory or the bucket.
  upload: { limits: { fileSize: 50 * 1024 * 1024 } },
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    // Used by the whole app; do not edit by hand (npm run generate:types).
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        if (!authHeader) return false
        const digest = (value: string) => createHash('sha256').update(value).digest()
        return timingSafeEqual(digest(authHeader), digest(`Bearer ${secret}`))
      },
    },
    tasks: [],
  },
})
