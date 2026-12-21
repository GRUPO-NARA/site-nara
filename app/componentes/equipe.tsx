import Image from "next/image"
import { caminhoImagem, type Membro } from "../lib/dados"
import { atraso } from "../lib/estilo"
import { CabecalhoSecao, Container, Icone, Secao } from "./ui"

const AREAS: Record<string, string> = {
    coordenacao: "Coordenação e Arquitetura",
    pesquisa: "Pesquisa e Análise",
    backend: "Back-end",
    frontend: "Front-end",
    fullstack: "Full-stack",
    "machine-learning": "Aprendizado de Máquina",
    "engenharia-de-dados": "Engenharia de Dados",
    "infra-seguranca": "Infraestrutura e Segurança",
    vendas: "Vendas e Pesquisa de Mercado",
    marketing: "Marketing e Pesquisa",
}

const GALERIA = [
    { src: "/equipe/equipe.jpeg", alt: "Equipe do NARA reunida" },
    { src: "/vivencia/primeira_foto_sala.jpeg", alt: "Primeira foto do grupo na nossa sala" },
    { src: "/vivencia/cafe_nara.jpeg", alt: "Café de integração do NARA" },
    { src: "/vivencia/corrida.jpeg", alt: "Membros do NARA em uma corrida" },
    { src: "/vivencia/primeiro_natal.jpeg", alt: "Confraternização de fim de ano do NARA" },
]

function urlGithub(usuario: string) {
    return usuario.startsWith("http") ? usuario : `https://github.com/${usuario}`
}

export default function Equipe({ sigla, membros }: { sigla: string; membros: Membro[] }) {
    const trilha = [...GALERIA, ...GALERIA]

    return (
        <Secao id="equipe" tom="cinza" className="overflow-hidden">
            <Container>
                <CabecalhoSecao
                    numero="05"
                    rotulo="Equipe"
                    titulo={`Construir no ${sigla} é aprender em conjunto.`}
                    complemento={`${membros.length} pessoas entre tecnologia, pesquisa e negócios.`}
                    descricao="Cada pessoa tem uma área principal de especialidade e trabalha em squads com colegas de outras áreas, com revisão e apoio de uma referência técnica."
                />

                <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
                    {membros.map((m, i) => {
                        const foto = caminhoImagem(m.foto)
                        const area = m.area ? AREAS[m.area] ?? m.area : null
                        return (
                            <li key={m.id} data-revelar style={atraso((i % 4) * 70)} className="group flex flex-col gap-3">
                                <div className="relative aspect-square overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
                                    {foto ? (
                                        <Image
                                            src={foto}
                                            alt={`Foto de ${m.nome}`}
                                            fill
                                            sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
                                            style={{ objectPosition: m.posicao_foto ?? "50% 30%" }}
                                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-3xl font-semibold text-neutral-300">
                                            {m.nome.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex min-w-0 flex-col gap-0.5">
                                        <h3 className="text-balance font-semibold leading-snug tracking-tight text-neutral-950">{m.nome}</h3>
                                        {m.funcao && <p className="text-sm text-neutral-600">{m.funcao}</p>}
                                        {area && area.toLowerCase() !== m.funcao?.toLowerCase() && <p className="text-xs text-neutral-400">{area}</p>}
                                    </div>
                                    <div className="flex shrink-0 gap-0.5">
                                        {m.github && (
                                            <a href={urlGithub(m.github)} target="_blank" rel="noreferrer" aria-label={`GitHub de ${m.nome}`} className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-200/60 hover:text-neutral-950">
                                                <Icone nome="github" />
                                            </a>
                                        )}
                                        {m.linkedin && (
                                            <a href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`LinkedIn de ${m.nome}`} className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-200/60 hover:text-neutral-950">
                                                <Icone nome="linkedin" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </Container>

            {/* Galeria contínua de momentos do grupo */}
            <div aria-label="Momentos do grupo" role="region" className="relative mt-20 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <ul className="trilha-deslizante flex w-max gap-4">
                    {trilha.map((foto, i) => (
                        <li key={`${foto.src}-${i}`} aria-hidden={i >= GALERIA.length} className="relative h-56 w-80 shrink-0 overflow-hidden rounded-2xl bg-neutral-200 sm:h-64 sm:w-96">
                            <Image src={foto.src} alt={i >= GALERIA.length ? "" : foto.alt} fill sizes="384px" className="object-cover" />
                        </li>
                    ))}
                </ul>
            </div>
        </Secao>
    )
}
