/**
 * Content scripts (`digio:home`, `digio:credit`…) overwrite CMS content. In production mode they only
 * run when `scripts/sync-env.sh` sets `ALLOW_CONTENT_SYNC=1` after the operator confirmed the target
 * database (docs/banco-e-migracoes.md, "Atualizar HML"). Never set it by hand against PRD.
 */
export function assertContentSyncAllowed(script: string): void {
  if (process.env.NODE_ENV === 'production' && process.env.ALLOW_CONTENT_SYNC !== '1') {
    throw new Error(`${script} must not run in production; use npm run sync:env`)
  }
}

/**
 * `npm run sync:env -- --no-assets`: the content is loaded without sending any file to the storage.
 * Media already in the environment is reused; a missing one leaves its field empty.
 */
export const skipAssets = (): boolean =>
  // Both are set by sync-env.sh: SKIP_ASSETS alone (left in a .env, say) changes nothing.
  process.env.SKIP_ASSETS === '1' && process.env.ALLOW_CONTENT_SYNC === '1'
