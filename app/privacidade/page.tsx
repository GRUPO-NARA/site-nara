import type { Metadata } from "next"
import PaginaInstitucional from "../componentes/pagina-institucional"
import { dados } from "../lib/dados"

export const metadata: Metadata = {
    title: "Política de privacidade · NARA",
    description: "Quais dados a NARA coleta no site, para que usa, com quem compartilha e como exercer seus direitos pela LGPD.",
    alternates: { canonical: "/privacidade" },
}

export default function Privacidade() {
    const { laboratorio } = dados
    const email = laboratorio.email
    return (
        <PaginaInstitucional titulo="Política de" destaque="privacidade" atualizado="21 de dezembro de 2026">
            <p>
                Esta política explica como a {laboratorio.sigla}, {laboratorio.nome}, trata dados pessoais neste site,
                de acordo com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).
            </p>

            <h2>Quem é responsável</h2>
            <p>
                A {laboratorio.sigla}, {laboratorio.nome}, fica em {laboratorio.cidade}.
                Para qualquer assunto sobre seus dados, escreva para <a href={`mailto:${email}`}>{email}</a>.
            </p>

            <h2>Quais dados coletamos</h2>
            <ul>
                <li>
                    <strong>Formulário de contato:</strong> nome, e-mail, assunto e a mensagem que você escrever. Só recebemos esses
                    dados se você enviar o formulário.
                </li>
                <li>
                    <strong>Registros técnicos:</strong> como qualquer site, o servidor registra endereço IP, data e hora, página
                    acessada e tipo de navegador, para manter o site funcionando e seguro.
                </li>
            </ul>
            <p>
                Não usamos cookies de rastreamento, ferramentas de análise de audiência nem publicidade. As fontes e imagens são
                servidas pelo próprio site.
            </p>

            <h2>Para que usamos</h2>
            <ul>
                <li>Responder ao seu contato e dar andamento a propostas de parceria, projeto ou pesquisa que você nos enviar.</li>
                <li>Proteger o site contra abusos e corrigir falhas.</li>
            </ul>
            <p>
                Não vendemos dados e não os usamos para enviar propaganda. O tratamento se apoia no atendimento a um pedido seu
                (art. 7º, V, da LGPD) e no legítimo interesse em manter o site seguro (art. 7º, IX).
            </p>

            <h2>Com quem compartilhamos</h2>
            <ul>
                <li>
                    <strong>Formspree:</strong> serviço que recebe o formulário e o encaminha para o nosso e-mail. Os dados podem ser
                    processados fora do Brasil, conforme a <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">política do Formspree</a>.
                </li>
                <li><strong>Hospedagem:</strong> o provedor do servidor onde o site roda, que guarda os registros técnicos.</li>
            </ul>
            <p>
                Links para GitHub, Instagram, LinkedIn e para os sistemas dos nossos projetos levam a outros sites, com políticas
                próprias.
            </p>

            <h2>Por quanto tempo guardamos</h2>
            <p>
                Guardamos as mensagens pelo tempo necessário para responder e acompanhar a conversa. Você pode pedir a exclusão a
                qualquer momento.
            </p>

            <h2>Seus direitos</h2>
            <p>
                Você pode pedir confirmação de que tratamos seus dados, acesso, correção, exclusão, informações sobre
                compartilhamento e revogação do consentimento (art. 18 da LGPD). Basta escrever para{" "}
                <a href={`mailto:${email}`}>{email}</a>; respondemos em até 15 dias. Você também pode reclamar à Autoridade
                Nacional de Proteção de Dados (ANPD).
            </p>

            <h2>Dados nas pesquisas</h2>
            <p>
                Nas nossas pesquisas usamos bases públicas e divulgamos resultados agregados, sem identificar pessoas.
            </p>

            <h2>Mudanças nesta política</h2>
            <p>Quando esta política mudar, atualizaremos a data no topo da página.</p>
        </PaginaInstitucional>
    )
}
