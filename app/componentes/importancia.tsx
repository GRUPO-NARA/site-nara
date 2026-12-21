import { atraso } from "../lib/estilo"
import { CabecalhoSecao, Container, Secao } from "./ui"

/** Pilares da marca, como no manual: três pontos ligados por linhas. */
const PILARES = [
    {
        titulo: "Estabilidade",
        texto: "Estrutura sólida e objetiva. Métodos documentados, código revisado e entregas que continuam de pé depois que o projeto termina.",
    },
    {
        titulo: "Confiança",
        texto: "Segurança, consistência e credibilidade nos processos. Usamos bases públicas e publicamos metodologia para que qualquer pessoa refaça a análise.",
    },
    {
        titulo: "Evolução",
        texto: "Inovação e avanço tecnológico. Buscamos novas possibilidades e formamos estudantes trabalhando em problemas reais do Maranhão.",
    },
]

/** Pilares do grupo sobre a faixa amarela, com o traçado da marca ligando os três pontos. */
export default function Importancia() {
    return (
        <Secao id="importancia" tom="marca" className="overflow-hidden">
            <div aria-hidden="true" className="fundo-grade pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <Container className="relative">
                <CabecalhoSecao
                    centralizado
                    rotulo="O que nos guia"
                    titulo="Estabilidade, confiança e evolução"
                    descricao="A simplicidade não é ausência de complexidade: é a capacidade de transformar informações e processos complexos em estruturas claras, organizadas e eficientes."
                />

                <div className="relative mt-16">
                    {/* Linha que liga os pontos (só em telas largas, onde os pilares ficam lado a lado) */}
                    <div aria-hidden="true" className="absolute left-[16.66%] right-[16.66%] top-[7px] hidden h-0.5 bg-black md:block" />
                    <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
                        {PILARES.map((pilar, i) => (
                            <li key={pilar.titulo} data-revelar style={atraso(i * 120)} className="flex flex-col items-center gap-4 text-center">
                                <span aria-hidden="true" className="h-4 w-4 rotate-45 border-2 border-black bg-marca" />
                                <span className="font-mono text-xs font-medium text-black">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="font-exibicao text-lg uppercase text-black">{pilar.titulo}</h3>
                                <p className="max-w-xs leading-relaxed text-neutral-800">{pilar.texto}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </Container>
        </Secao>
    )
}
