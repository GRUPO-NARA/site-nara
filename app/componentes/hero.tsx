import Image from "next/image"
import { Botao, Container, Marca } from "./ui"

type Props = {
    sigla: string
    nome: string
    cidade?: string
}

const FOTOS = [
    { src: "/vivencia/apresentacao_sead.jpeg", alt: "Equipe da NARA apresentando a pesquisa sobre analfabetismo na Semana de Administração da UFMA", legenda: "Apresentação na SEAD · UFMA" },
    { src: "/vivencia/visita_mpma.jpeg", alt: "Equipe da NARA em visita ao Ministério Público do Maranhão", legenda: "Visita ao MPMA" },
    { src: "/vivencia/sala.jpeg", alt: "Sala da NARA", legenda: "Nossa sala" },
]

const SERVICOS = ["Sistemas sob encomenda", "Painéis de dados", "Sites e landing pages"]

export default function Hero({ sigla, nome, cidade }: Props) {
    return (
        <section id="inicio" className="relative overflow-hidden bg-white pb-16 pt-14 sm:pb-24 sm:pt-20">
            <div aria-hidden="true" className="fundo-grade pointer-events-none absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />

            <Container className="relative">
                <div className="flex max-w-4xl flex-col items-start gap-7">
                    <h1 className="font-exibicao text-[2rem] uppercase leading-[1.15] text-black sm:text-6xl sm:leading-[1.08]">
                        Tecnologia e <Marca>análise de dados</Marca>
                    </h1>

                    <p className="max-w-2xl text-pretty text-lg leading-relaxed text-neutral-600">
                        A {sigla}, {nome}, une conhecimento, análise e tecnologia
                        {cidade ? ` em ${cidade}` : ""}. Transformamos informações e processos complexos em
                        soluções claras, que ajudam instituições e empresas a decidir melhor.
                    </p>

                    <ul className="flex flex-wrap gap-2" aria-label="O que fazemos">
                        {SERVICOS.map((s) => (
                            <li key={s} className="flex items-center gap-2 rounded-md border border-black bg-white px-3 py-1.5 text-sm font-medium text-black">
                                <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-marca ring-1 ring-black" />
                                {s}
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                        <Botao href="#contato" seta>Fale com a gente</Botao>
                        <Botao href="#projetos" variante="secundario">Ver projetos</Botao>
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
