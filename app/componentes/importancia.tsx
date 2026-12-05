import { atraso } from "../lib/estilo"
import { CabecalhoSecao, Container, Secao } from "./ui"

const PILARES = [
    {
        titulo: "Impacto regional",
        texto: "Nossos projetos partem de problemas concretos do Maranhão e entregam ferramentas para instituições locais e para a população.",
    },
    {
        titulo: "Dados abertos e reprodutíveis",
        texto: "Usamos bases públicas, documentamos cada transformação e publicamos código e metodologia para que qualquer pessoa refaça a análise.",
    },
    {
        titulo: "Formação na prática",
        texto: "Estudantes aprendem trabalhando em projetos reais, com revisão de código, nivelamento por área e referência técnica em cada uma.",
    },
    {
        titulo: "Ponte academia–sociedade",
        texto: "Levamos a pesquisa da universidade para órgãos públicos, empresas e eventos científicos, e trazemos de volta demandas reais.",
    },
]

/** Pilares do grupo, em grade com linhas finas e células numeradas. */
export default function Importancia() {
    return (
        <Secao id="importancia" tom="cinza">
            <Container>
                <CabecalhoSecao
                    centralizado
                    rotulo="O que nos guia"
                    titulo="Por que dados importam"
                    descricao="Transformar dados brutos em conhecimento que gera ação é uma competência estratégica. É para isso que o NARA existe."
                />

                <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-2xl border border-neutral-200 bg-white sm:grid-cols-2">
                    {PILARES.map((pilar, i) => (
                        <div
                            key={pilar.titulo}
                            data-revelar
                            style={atraso((i % 2) * 100)}
                            className="flex flex-col gap-3 border-neutral-200 p-8 sm:p-10 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(3)]:border-b-0"
                        >
                            <span className="font-mono text-xs text-marca-escura">{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="text-xl font-semibold tracking-tight text-neutral-950">{pilar.titulo}</h3>
                            <p className="leading-relaxed text-neutral-600">{pilar.texto}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </Secao>
    )
}
