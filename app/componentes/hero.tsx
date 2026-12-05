import Image from "next/image"
import { Botao, Container } from "./ui"

type Props = {
    sigla: string
    nome: string
    cidade?: string
    novidade?: { rotulo: string; href: string }
}

const FOTOS = [
    { src: "/vivencia/apresentacao_sead.jpeg", alt: "Equipe do NARA apresentando a pesquisa sobre analfabetismo na Semana de Administração da UFMA", legenda: "Apresentação na SEAD · UFMA" },
    { src: "/vivencia/visita_mpma.jpeg", alt: "Equipe do NARA em visita ao Ministério Público do Maranhão", legenda: "Visita ao MPMA" },
    { src: "/vivencia/sala.jpeg", alt: "Sala do NARA no Laboratório de Engenharia Aplicada da UEMA", legenda: "Nossa sala" },
]

export default function Hero({ sigla, nome, cidade, novidade }: Props) {
    return (
        <section id="inicio" className="relative overflow-hidden bg-white pb-16 pt-14 sm:pb-24 sm:pt-20">
            <div aria-hidden="true" className="fundo-pontos pointer-events-none absolute inset-x-0 top-0 h-[420px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

            <Container className="relative">
                <div className="flex max-w-3xl flex-col items-start gap-6">
                    {novidade && (
                        <a
                            href={novidade.href}
                            className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white py-1 pl-1 pr-3 text-sm text-neutral-600 shadow-xs transition-colors hover:border-neutral-300"
                        >
                            <span className="rounded-full bg-neutral-950 px-2 py-0.5 text-xs font-medium text-white">Novo</span>
                            <span>{novidade.rotulo}</span>
                            <span aria-hidden="true" className="text-neutral-400 transition-transform group-hover:translate-x-0.5">→</span>
                        </a>
                    )}

                    <h1 className="text-balance text-4xl font-semibold tracking-tight text-neutral-950 sm:text-6xl sm:leading-[1.02]">
                        Transformamos dados públicos em decisões{" "}
                        <span className="text-neutral-400">para o Maranhão.</span>
                    </h1>

                    <p className="max-w-2xl text-pretty text-lg leading-relaxed text-neutral-600">
                        O {sigla}, {nome}, é o grupo de pesquisa aplicada em ciência de dados e
                        engenharia de software do LEA · UEMA{cidade ? `, em ${cidade}` : ""}. Construímos
                        plataformas, painéis e estudos para o setor público, a academia e empresas.
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        <Botao href="#projetos" seta>Ver projetos</Botao>
                        <Botao href="#pesquisas" variante="secundario">Conhecer as pesquisas</Botao>
                    </div>
                </div>

                {/* Mosaico de fotos (uma grande e duas empilhadas) */}
                <div data-revelar className="mt-14 grid grid-cols-1 gap-3 sm:mt-16 sm:grid-cols-3 sm:grid-rows-2 sm:gap-4">
                    {FOTOS.map((foto, i) => (
                        <figure
                            key={foto.src}
                            className={
                                i === 0
                                    ? "group relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]"
                                    : "group relative hidden aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 sm:block sm:aspect-auto"
                            }
                        >
                            <Image
                                src={foto.src}
                                alt={foto.alt}
                                fill
                                priority={i === 0}
                                sizes={i === 0 ? "(min-width: 640px) 66vw, 100vw" : "33vw"}
                                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-neutral-800 backdrop-blur">
                                {foto.legenda}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </Container>
        </section>
    )
}
