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

                <div className="mt-14 max-w-3xl">
                    <div data-revelar className="flex flex-col gap-5 text-lg leading-relaxed text-neutral-600">
                        <p>
                            O <strong className="font-semibold text-neutral-950">{laboratorio.sigla}</strong> nasce da integração entre conhecimento, análise e tecnologia. Somos um núcleo de estudantes que une tecnologia, pesquisa e negócios{laboratorio.cidade ? ` em ${laboratorio.cidade}` : ""}.
                        </p>
                        <p>
                            Trabalhamos com o ciclo completo do dado: coleta e tratamento de bases públicas, modelagem,
                            APIs, aprendizado de máquina e interfaces que deixam a informação acessível para quem decide,
                            de gestores públicos a pequenos empreendedores.
                        </p>
                        <p>
                            Cada projeto monta um squad com pessoas das áreas de que precisa (pesquisa, back-end,
                            front-end, dados, aprendizado de máquina e infraestrutura) e segue o mesmo processo de trabalho.
                        </p>
                    </div>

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
