import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero clinic-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Veterinária · Estética · Loja" />
          <Photo />
        </div>
      </section>
      <OfferGrid title="Como podemos direcionar seu atendimento?" />
      <section className="section clinic-care-path">
        <div className="wrap split-story">
          <div>
            <p className="eyebrow">Cuidado completo</p>
            <h2>Uma conversa clara para cada necessidade.</h2>
            <p>
              Escolha entre veterinária, estética e loja. A equipe orienta os
              próximos passos e confirma as condições do atendimento.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Saúde</h3><p>Consulte a modalidade veterinária disponível.</p></div>
            <div><h3>Bem-estar</h3><p>Veja os cuidados de estética animal.</p></div>
            <div><h3>Conveniência</h3><p>Consulte os produtos e opções da loja.</p></div>
          </div>
        </div>
      </section>
      <section className="section clinic-note">
        <div className="wrap split-story">
          <div>
            <h2>Atendimento com informação clara.</h2>
            <p>{business.intro}</p>
            <p>
              Selecione a área de atendimento e confirme os detalhes com a
              equipe. Este site não realiza diagnóstico, consulta médica ou
              agendamento automático.
            </p>
            <Link href="/contato" className="btn">
              Ver canais de atendimento
            </Link>
          </div>
          <div className="clinical-list">
            {business.features.map(([title, desc]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Steps title="Organize sua visita" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
