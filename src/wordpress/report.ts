import type { MigrationReport } from './migrate'

/** Human readable lines of a migration report (script output and admin panel). */
export function formatReport(report: MigrationReport): string[] {
  const { posts } = report
  const lines = [
    `Posts: ${posts.created} novos, ${posts.updated} atualizados, ${posts.unchanged} sem mudança, ${posts.failed} com erro`,
    `Categorias novas: ${report.categories} · Autores novos: ${report.authors}`,
    `Imagens: ${report.media.imported} importadas, ${report.media.reused} reaproveitadas`,
    `Vídeos convertidos em link: ${report.videos}`,
    `Perguntas frequentes (FAQPage): ${report.faq.questions} em ${report.faq.posts} posts`,
    `URLs diferentes do WordPress (sem redirect: tratar na CDN): ${report.urlChanges.length}`,
  ]
  for (const change of report.urlChanges) lines.push(`  ${change.from} -> ${change.to}`)
  if (report.wpContentLinks.length > 0) {
    lines.push(
      `Links para arquivos do WordPress (wp-content) no conteúdo: ${report.wpContentLinks.length}`,
    )
    for (const link of report.wpContentLinks.slice(0, 20)) lines.push(`  ${link}`)
  }
  if (report.contentLoss.length > 0) {
    lines.push(`Conteúdo perdido na conversão (${report.contentLoss.length} posts), revisar:`)
    for (const loss of report.contentLoss)
      lines.push(`  post ${loss.post}: ${loss.lost.join(', ')}`)
  }
  if (report.errors.length > 0) {
    lines.push('Erros:')
    for (const error of report.errors) lines.push(`  post ${error.post}: ${error.message}`)
  }
  return lines
}

export const reportHasProblems = (report: MigrationReport): boolean =>
  report.errors.length > 0 || report.contentLoss.length > 0
