import type { Metadata } from "next"
import PaginaInstitucional from "../componentes/pagina-institucional"
import { GITHUB_ORG, REPOSITORIOS_PUBLICOS, rotuloStatus } from "../lib/catalogo"
import { dados } from "../lib/dados"

export const metadata: Metadata = {
    title: "Transparência · NARA",
    description: "Quem é a NARA, quem financia e com quem trabalha em cada projeto, e onde está o código aberto.",
    alternates: { canonical: "/transparencia" },
}

export default function Transparencia() {
    const { laboratorio, membros, projetos, pesquisas } = dados
    const trabalhos = [...projetos, ...pesquisas]

    return (
        <PaginaInstitucional titulo="Portal de" destaque="transparência" atualizado="21 de dezembro de 2026">
            <p>
                Reunimos aqui as informações sobre quem somos, de onde vêm os recursos e com quem trabalhamos. Os dados desta página
                são os mesmos que alimentam o site.
            </p>

            <h2>Quem somos</h2>
            <ul>
                <li><strong>Nome:</strong> {laboratorio.sigla}, {laboratorio.nome}</li>
                <li><strong>Curso:</strong> {laboratorio.curso}</li>
                {laboratorio.fundacao && <li><strong>Desde:</strong> {laboratorio.fundacao}</li>}
                <li><strong>Sede:</strong> {laboratorio.cidade}</li>
                <li><strong>Contato:</strong> <a href={`mailto:${laboratorio.email}`}>{laboratorio.email}</a></li>
            </ul>

            <h2>Projetos, parcerias e financiamento</h2>
            <p>Para cada projeto e pesquisa: situação, vínculo institucional, parceiro e fonte de financiamento, quando há.</p>
            <div className="overflow-x-auto rounded-xl border border-neutral-200">
                <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="bg-neutral-50 text-xs uppercase tracking-wider text-neutral-500">
                        <tr>
                            <th className="px-4 py-3 font-medium">Trabalho</th>
                            <th className="px-4 py-3 font-medium">Situação</th>
                            <th className="px-4 py-3 font-medium">Vínculo / parceiro</th>
                            <th className="px-4 py-3 font-medium">Financiamento</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                        {trabalhos.map((t) => (
                            <tr key={t.id} className="align-top">
                                <td className="px-4 py-3 font-medium text-black">{t.nome}</td>
                                <td className="px-4 py-3">{rotuloStatus(t.status)}</td>
                                <td className="px-4 py-3">{[t.vinculo, t.parceiro].filter(Boolean).join(" · ") || "NARA"}</td>
                                <td className="px-4 py-3">{t.financiamento ?? "Sem financiamento externo"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <h2>Equipe</h2>
            <p>A {laboratorio.sigla} tem {membros.length} membros ativos, entre estudantes e pesquisadores:</p>
            <ul>
                {membros.map((m) => (
                    <li key={m.id}><strong>{m.nome}</strong>: {m.funcao}</li>
                ))}
            </ul>

            <h2>Código e dados abertos</h2>
            <p>
                Publicamos código, metodologia e materiais de formação na organização{" "}
                <a href={GITHUB_ORG} target="_blank" rel="noreferrer">GRUPO-NARA no GitHub</a>. Repositórios públicos:
            </p>
            <ul>
                {[...REPOSITORIOS_PUBLICOS].map((r) => (
                    <li key={r}><a href={`${GITHUB_ORG}/${r}`} target="_blank" rel="noreferrer">{r}</a></li>
                ))}
            </ul>

            <h2>Dados pessoais</h2>
            <p>
                O tratamento de dados no site está descrito na <a href="/privacidade">política de privacidade</a>.
            </p>

            <h2>Fale com a gente</h2>
            <p>
                Encontrou uma informação errada ou quer saber algo que não está aqui? Escreva para{" "}
                <a href={`mailto:${laboratorio.email}`}>{laboratorio.email}</a>.
            </p>
        </PaginaInstitucional>
    )
}
