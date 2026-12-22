/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Luxos de Bicho Veterinária e Pet Shop",
  brand: "Luxos de Bicho",
  label: "Veterinária e pet shop",
  theme: "clinic",
  headline: "Saúde, cuidado e carinho em um só lugar.",
  subtitle:
    "Atendimento veterinário, banho e tosa e comércio de produtos pet no Parque da Matriz.",
  cta: "Consultar atendimento",
  listing: "Atendimentos",
  route: "servicos",
  phone: "(51) 3041-6361",
  number: "5551998485502",
  whatsapp: true,
  address: "Rua Monteiro Lobato, 397",
  district: "Parque da Matriz",
  social: "",
  socialLabel: "",
  intro:
    "A Luxos de Bicho reúne atendimento veterinário, banho e tosa e produtos pet. Consulte a equipe sobre profissionais, horários, disponibilidade e condições de atendimento.",
  photo:
    "Cena ilustrativa gerada de atendimento veterinário a um cão tranquilo.",
  steps: [
    [
      "Escolha a necessidade",
      "Selecione atendimento veterinário, estética ou loja.",
    ],
    [
      "Consulte a equipe",
      "Confirme horários e condições por telefone ou WhatsApp.",
    ],
    ["Organize a visita", "Combine os detalhes e confirme a disponibilidade."],
  ],
  features: [
    ["Atendimento veterinário", "Consulte a agenda e o escopo de atendimento."],
    ["Estética pet", "Serviço de banho e tosa divulgado."],
    ["Loja", "Produtos, acessórios e itens para o dia a dia."],
  ],
  faqs: [
    [
      "Atendem emergências?",
      "Não há confirmação de atendimento de urgência ou plantão. Em uma emergência, procure um serviço veterinário de urgência.",
    ],
    [
      "Quais procedimentos são oferecidos?",
      "Confirme diretamente os atendimentos, profissionais responsáveis e disponibilidade.",
    ],
    [
      "Posso agendar banho e tosa?",
      "O WhatsApp foi divulgado como canal de agendamentos. Confirme a agenda.",
    ],
  ],
  mark: "LB",
  phoneNumber: "555130416361",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
