export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "veterinaria",
    name: "Atendimento veterinário",
    category: "Veterinária",
    description:
      "Entre em contato para confirmar os atendimentos e a disponibilidade do profissional.",
    icon: "Stethoscope",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "banho-tosa",
    name: "Banho e tosa",
    category: "Estética",
    description:
      "Consulte o serviço de higiene e estética e horários disponíveis.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "produtos",
    name: "Produtos pet",
    category: "Loja",
    description: "Consulte roupas, caminhas, rações e acessórios disponíveis.",
    icon: "ShoppingBag",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
