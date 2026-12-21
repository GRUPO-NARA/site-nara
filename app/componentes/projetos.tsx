"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { linkRepositorio, rotuloStatus } from "../lib/catalogo"
import { caminhoImagem, type Trabalho } from "../lib/dados"
import { atraso } from "../lib/estilo"
import Detalhes from "./detalhes"
import { Botao, CabecalhoSecao, Container, Etiqueta, Icone, Secao, Status, cx } from "./ui"

const FILTROS = [
    { id: "todos", rotulo: "Todos" },
    { id: "em-andamento", rotulo: "Em andamento" },
    { id: "concluido", rotulo: "Concluídos" },
    { id: "planejado", rotulo: "Planejados" },
    { id: "demonstrativo", rotulo: "Demonstrativos" },
] as const

type Filtro = (typeof FILTROS)[number]["id"]

function dominio(url: string) {
    try {
        return new URL(url).host
    } catch {
        return url
    }
}

/** Moldura de navegador em volta da captura de tela do projeto. */
function Navegador({ item }: { item: Trabalho }) {
    const src = caminhoImagem(item.imagem)
    return (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/50">
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-center font-mono text-xs text-neutral-400">
                    {item.url ? dominio(item.url) : `${item.id}.nucleonara.tech`}
                </div>
            </div>
            <div className="relative aspect-[16/9] bg-white">
                {src && (
                    <Image
                        key={src}
                        src={src}
                        alt={`Tela de ${item.nome}`}
                        fill
                        sizes="(min-width: 1024px) 700px, 100vw"
                        className={cx("animate-in fade-in-0 duration-500", item.imagem_contida ? "object-contain p-10" : "object-cover object-top")}
                    />
                )}
            </div>
        </div>
    )
}

/** Vitrine escura com os projetos que têm tela, e grade com todos os projetos. */
export default function Projetos({ itens }: { itens: Trabalho[] }) {
    const destaques = useMemo(() => itens.filter((i) => i.imagem), [itens])
    const [ativo, setAtivo] = useState(0)
    const [filtro, setFiltro] = useState<Filtro>("todos")
    const [aberto, setAberto] = useState<Trabalho | null>(null)

    const filtrados = filtro === "todos" ? itens : itens.filter((i) => i.status === filtro)
    const atual = destaques[ativo]

    if (itens.length === 0) return null

    return (
        <>
            <Secao id="projetos" tom="escuro" className="overflow-hidden">
                <div aria-hidden="true" className="fundo-pontos-escuro pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
                <Container className="relative">
                    <CabecalhoSecao
                        escuro
                        numero="02"
                        rotulo="Projetos"
                        titulo="O que estamos construindo."
                        complemento="Software com dados para quem decide."
                        descricao="Plataformas web, sistemas de gestão e ferramentas educativas desenvolvidas pelos squads do NARA, do pipeline de dados à interface."
                    />

                    {atual && (
                        <div data-revelar className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                            <div role="tablist" aria-label="Projetos em destaque" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
                                {destaques.map((item, i) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={i === ativo}
                                        onClick={() => setAtivo(i)}
                                        className={cx(
                                            "flex shrink-0 flex-col items-start gap-1 rounded-xl border px-4 py-3 text-left transition-colors lg:shrink",
                                            i === ativo ? "border-white/15 bg-white/[0.07]" : "border-transparent hover:bg-white/[0.04]",
                                        )}
                                    >
                                        <span className={cx("text-sm font-medium", i === ativo ? "text-white" : "text-neutral-400")}>{item.nome}</span>
                                        <span className="hidden text-xs text-neutral-500 lg:block">{item.categoria}</span>
                                    </button>
                                ))}
                            </div>

                            <div role="tabpanel" className="flex flex-col gap-6 lg:col-span-8">
                                <Navegador item={atual} />
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                                    <div className="flex max-w-xl flex-col gap-2">
                                        <Status escuro status={atual.status} rotulo={rotuloStatus(atual.status)} />
                                        <p className="text-pretty leading-relaxed text-neutral-300">{atual.descricao}</p>
                                    </div>
                                    <div className="flex shrink-0 gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setAberto(atual)}
                                            className="inline-flex h-10 items-center rounded-lg border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
                                        >
                                            Detalhes
                                        </button>
                                        {atual.url && <Botao href={atual.url} variante="claro" seta>Acessar</Botao>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </Container>
            </Secao>

            <Secao id="todos-projetos" aria-label="Todos os projetos" className="sm:py-24">
                <Container>
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">
                            Todos os projetos <span className="text-neutral-400">{itens.length}</span>
                        </h3>
                        <div role="group" aria-label="Filtrar projetos por situação" className="flex flex-wrap gap-1 rounded-xl border border-neutral-200 bg-neutral-50 p-1">
                            {FILTROS.map((f) => {
                                const total = f.id === "todos" ? itens.length : itens.filter((i) => i.status === f.id).length
                                if (total === 0) return null
                                return (
                                    <button
                                        key={f.id}
                                        type="button"
                                        aria-pressed={filtro === f.id}
                                        onClick={() => setFiltro(f.id)}
                                        className={cx(
                                            "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                                            filtro === f.id ? "bg-white text-neutral-950 shadow-xs ring-1 ring-neutral-200" : "text-neutral-500 hover:text-neutral-950",
                                        )}
                                    >
                                        {f.rotulo} <span className="text-neutral-400">{total}</span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filtrados.map((item, i) => {
                            const src = caminhoImagem(item.imagem)
                            const repositorio = linkRepositorio(item.repositorio)
                            return (
                                <li
                                    key={item.id}
                                    style={atraso((i % 3) * 60)}
                                    className="group relative flex animate-in fade-in-0 slide-in-from-bottom-2 fill-mode-both [animation-duration:500ms] [animation-delay:var(--atraso)] flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-200 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/60"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden border-b border-neutral-200 bg-neutral-50 px-5 pt-5">
                                        {src ? (
                                            <div className="relative h-full w-full overflow-hidden rounded-t-lg border border-b-0 border-neutral-200 bg-white shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
                                                <Image
                                                    src={src}
                                                    alt=""
                                                    fill
                                                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                                                    className={item.imagem_contida ? "object-contain p-6" : "object-cover object-top"}
                                                />
                                            </div>
                                        ) : (
                                            <div className="fundo-pontos flex h-full w-full items-center justify-center rounded-t-lg border border-b-0 border-dashed border-neutral-300">
                                                <span className="text-3xl font-semibold tracking-tight text-neutral-300">
                                                    {item.nome.split(" ").slice(0, 2).map((p) => p[0]).join("")}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-1 flex-col gap-3 p-5">
                                        <div className="flex items-center justify-between gap-3">
                                            <Status status={item.status} rotulo={rotuloStatus(item.status)} />
                                            {item.categoria && <Etiqueta>{item.categoria}</Etiqueta>}
                                        </div>
                                        <h4 className="text-lg font-semibold tracking-tight text-neutral-950">
                                            <button type="button" onClick={() => setAberto(item)} className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                                                {item.nome}
                                            </button>
                                        </h4>
                                        <p className="line-clamp-3 text-sm leading-relaxed text-neutral-600">{item.descricao}</p>

                                        <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-3">
                                            <span className="truncate font-mono text-xs text-neutral-400">{(item.stack ?? []).slice(0, 3).join(" · ")}</span>
                                            <div className="flex shrink-0 gap-1">
                                                {repositorio && (
                                                    <a href={repositorio} target="_blank" rel="noreferrer" aria-label={`Código de ${item.nome} no GitHub`} className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950">
                                                        <Icone nome="github" />
                                                    </a>
                                                )}
                                                {item.url && (
                                                    <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${item.nome}`} className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950">
                                                        <Icone nome="externo" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                </Container>
            </Secao>

            <Detalhes item={aberto} aoFechar={() => setAberto(null)} />
        </>
    )
}
