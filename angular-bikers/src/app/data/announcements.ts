export interface Announcement {
    id: number;
    text01?: string;
    text02?: string;
    text03?: string;
    description: string;
    link?: string; //? = opicional
}
export const ANNOUNCEMENTS: Announcement[] = [
    {
        id: 1,
        text01: 'Motos por ',
        text02:  '45%',
        text03: ' de desconto',
        description: 'Aproveite a promoção e adquira sua moto com 35% de desconto. Oferta válida por tempo limitado!',
        link: '/promocoes/motos-35-desconto'
    },
    {
        id: 2,
        text01: 'Acessórios com até ',
        text02: '50%',
        text03: ' de desconto',
        description: 'Renove seus acessórios com descontos incríveis de até 50%. Não perca essa oportunidade!',
        link: '/promocoes/acessorios-50-desconto'
    },
    {
        id: 3,
        text01: 'Peças originais com garantia',
        text02: '',
        text03: '',
        description: 'Compre peças originais para sua moto e tenha a garantia de qualidade e durabilidade.',
        link: '/pecas-originais'
    },
    {
        id: 4,
        text01: 'Serviços de manutenção com preços especiais',
        text02: '',
        text03: '',
        description: 'Agende seu serviço de manutenção e aproveite preços especiais para manter sua moto em perfeito estado.',
        link: '/servicos-manutencao'
    },
    {
        id: 5,
        text01: 'Revendedor autorizado',
        text02: '',
        text03: '',
        description: 'Encontre revendedores autorizados próximos a você e tenha acesso a produtos e serviços de qualidade.',
        link: '/revendedores'
    },
    { id: 6, text01: 'Frete grátis acima de ', text02: 'R$ 299', description: 'Frete grátis para Salvador em compras acima de R$ 299.', link: '/frete' },
    { id: 7, text01: 'Parcele em até ', text02: '10x', text03: ' sem juros', description: 'Pagamento em até 10x sem juros no cartão.', link: '/pagamento' },
    { id: 8, text01: 'Revisão completa em ', text02: '24h', description: 'Deixe pela manhã e busque no dia seguinte.', link: '/servicos' },
    { id: 9, text01: 'Capacetes a partir de ', text02: 'R$ 189', description: 'Capacetes certificados pelo Inmetro.', link: '/acessorios/capacetes' },
    { id: 10, text01: 'Troca de óleo com ', text02: '20%', text03: ' de desconto', description: 'Válido de segunda a quinta-feira.', link: '/servicos/oleo' },
];
