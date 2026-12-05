import type { Laboratorio } from "../lib/dados"
import { atraso } from "../lib/estilo"
import { CabecalhoSecao, Container, Secao } from "./ui"

type Props = {
    laboratorio: Laboratorio
    membrosAtivos: number
    totalProjetos: number
    totalPesquisas: number
}

export default function Sobre({ laboratorio, membrosAtivos, totalProjetos, totalPesquisas }: Props) {
    const ficha: [string, string][] = [
        ["Laboratório", laboratorio.laboratorio],
        ["Instituição", laboratorio.instituicao],
        ["Curso", laboratorio.curso],
        ["Área principal", laboratorio.area_principal],
        ...(laboratorio.fundacao ? [["Fundação", String(laboratorio.fundacao)] as [string, string]] : []),
    ]

    const numeros = [
        { valor: totalProjetos, rotulo: "Projetos de software" },
        { valor: totalPesquisas, rotulo: "Pesquisas com dados públicos" },
        { valor: laboratorio.estatisticas.analises_realizadas, rotulo: "Análises realizadas" },
        { valor: membrosAtivos, rotulo: "Membros ativos" },
    ]

    return (
        <Secao id="sobre">
            <Container>
                <CabecalhoSecao
                    numero="01"
                    rotulo="Sobre"
                    titulo="Rigor acadêmico,"
                    complemento="entregas que resolvem problemas reais."
                />

                <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
                    <div data-revelar className="flex flex-col gap-5 text-lg leading-relaxed text-neutral-600 lg:col-span-7">
                        <p>
                            O <strong className="font-semibold text-neutral-950">{laboratorio.sigla}</strong> é uma vertente do
                            Laboratório de Engenharia Aplicada da Universidade Estadual do Maranhão, formada por discentes de
                            Engenharia da Computação.
                        </p>
                        <p>
                            Trabalhamos com o ciclo completo do dado: coleta e tratamento de bases públicas, modelagem,
                            APIs, aprendizado de máquina e interfaces que deixam a informação acessível para quem decide,
                            de gestores públicos a pequenos empreendedores.
                        </p>
                        <p>
                            Cada projeto monta um squad com pessoas das áreas de que precisa (pesquisa, back-end,
                            front-end, dados, aprendizado de máquina e infraestrutura) e segue o mesmo processo, documentado
                            no nosso handbook.
                        </p>
                    </div>

                    <dl data-revelar style={atraso(120)} className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-neutral-50/60 px-6 lg:col-span-5">
                        {ficha.map(([chave, valor]) => (
                            <div key={chave} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                                <dt className="shrink-0 text-sm text-neutral-500">{chave}</dt>
                                <dd className="text-sm font-medium text-neutral-950 sm:text-right">{valor}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-neutral-200 lg:grid-cols-4">
                    {numeros.map((n, i) => (
                        <div
                            key={n.rotulo}
                            data-revelar
                            style={atraso(i * 80)}
                            className="flex flex-col gap-2 border-neutral-200 p-6 sm:p-8 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:not(:nth-child(2n))]:border-r lg:[&:not(:last-child)]:border-r"
                        >
                            <dd className="order-1 font-mono text-4xl font-medium tracking-tight text-neutral-950 tabular-nums sm:text-5xl">
                                <span data-contar={n.valor}>{n.valor}</span>
                            </dd>
                            <dt className="order-2 text-sm text-neutral-500">{n.rotulo}</dt>
                        </div>
                    ))}
                </dl>
            </Container>
        </Secao>
    )
}
