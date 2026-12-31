/**
 * SEO tab of the Digio pages, from the current site (digio.com.br), sized to the checks of the
 * admin: title 50-60 characters (the site adds " | Digio"), description 100-150.
 */
const PAGES = {
  home: {
    title: 'Conta digital, cartão, empréstimos e investimentos',
    description:
      'Cartão, conta, empréstimos e investimentos. Um banco completo, feito para você! Peça já seu cartão sem anuidade. É banco. É digital. É Bradesco!',
    keywords:
      'banco digio, conta digital, cartão de crédito sem anuidade, empréstimo, investimentos',
  },
  'credito-do-trabalhador': {
    title: 'Crédito do Trabalhador: consignado para quem é CLT',
    description:
      'Empréstimo para quem tem carteira assinada, com parcelas descontadas direto na folha de pagamento. Simule no Digio.',
    keywords:
      'crédito do trabalhador, consignado privado, empréstimo consignado clt, desconto em folha, digio',
  },
}

/** Share image: the property's default one, when it is already set. */
export const digioSeo = (
  slug: keyof typeof PAGES,
  tenant: { seoDefaultImage?: number | { id: number } | null },
) => {
  const image = tenant.seoDefaultImage
  return { ...PAGES[slug], image: typeof image === 'object' ? image?.id : image }
}
