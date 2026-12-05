"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { linkRepositorio, rotuloStatus } from "../lib/catalogo"
import { caminhoImagem, textoResultados, type Trabalho } from "../lib/dados"
import { Botao, Etiqueta, Icone, Status } from "./ui"

function Bloco({ titulo, texto }: { titulo: string; texto?: string | null }) {
    if (!texto) return null
    return (
        <section className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-neutral-950">{titulo}</h3>
            <p className="leading-relaxed text-neutral-600">{texto}</p>
        </section>
    )
}

function Meta({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-1.5">
            <dt className="text-xs text-neutral-500">{rotulo}</dt>
            <dd className="text-sm text-neutral-900">{children}</dd>
        </div>
    )
}

/** Painel (dialog nativo) com todos os detalhes de um projeto ou pesquisa. */
export default function Detalhes({ item, aoFechar }: { item: Trabalho | null; aoFechar: () => void }) {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (item && !dialog.open) dialog.showModal()
        if (!item && dialog.open) dialog.close()
    }, [item])

    const imagem = item ? caminhoImagem(item.imagem) : null
    const repositorio = item ? linkRepositorio(item.repositorio) : null
    const conquistas = item && Array.isArray(item.resultados) ? item.resultados : []

    return (
        <dialog
            ref={ref}
            onClose={aoFechar}
            onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}
            aria-labelledby="detalhes-titulo"
            className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-2xl border border-neutral-200 bg-white p-0 text-neutral-900 shadow-2xl backdrop:bg-neutral-950/60 backdrop:backdrop-blur-sm open:animate-in open:fade-in-0 open:zoom-in-95"
        >
            {item && (
                <div className="flex max-h-[90vh] flex-col">
                    <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 py-5 sm:px-8">
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-wrap items-center gap-3">
                                <Status status={item.status} rotulo={rotuloStatus(item.status)} />
                                {item.categoria && <Etiqueta>{item.categoria}</Etiqueta>}
                            </div>
                            <h2 id="detalhes-titulo" className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
                                {item.nome}
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => ref.current?.close()}
                            aria-label="Fechar detalhes"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                        >
                            <Icone nome="fechar" className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="overflow-y-auto">
                        {imagem && (
                            <div className="relative aspect-[2/1] border-b border-neutral-200 bg-neutral-100">
                                <Image
                                    src={imagem}
                                    alt={`Tela de ${item.nome}`}
                                    fill
                                    sizes="(min-width: 896px) 896px, 100vw"
                                    className={item.imagem_contida ? "object-contain p-8" : "object-cover object-top"}
                                />
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-10 px-6 py-8 sm:px-8 md:grid-cols-3">
                            <div className="flex flex-col gap-6 md:col-span-2">
                                <p className="text-lg leading-relaxed text-neutral-800">{item.descricao}</p>
                                <Bloco titulo="Objetivo" texto={item.objetivo} />
                                <Bloco titulo="Metodologia" texto={item.metodologia} />
                                <Bloco titulo="Resultados" texto={textoResultados(item)} />
                                {conquistas.length > 0 && (
                                    <ul className="flex flex-col gap-2">
                                        {conquistas.map((c) => (
                                            <li key={c} className="flex gap-2 rounded-lg border border-marca/30 bg-marca-clara px-3 py-2 text-sm text-neutral-800">
                                                <span aria-hidden="true">★</span>
                                                {c}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <aside className="flex flex-col gap-6">
                                {(item.url || repositorio) && (
                                    <div className="flex flex-wrap gap-2">
                                        {item.url && <Botao href={item.url} tamanho="sm" seta>Acessar</Botao>}
                                        {repositorio && (
                                            <Botao href={repositorio} tamanho="sm" variante="secundario">
                                                <Icone nome="github" /> Código
                                            </Botao>
                                        )}
                                    </div>
                                )}
                                <dl className="flex flex-col gap-5">
                                    {item.vinculo && <Meta rotulo="Vínculo">{item.vinculo}</Meta>}
                                    {item.parceiro && <Meta rotulo="Parceiro">{item.parceiro}</Meta>}
                                    {item.financiamento && <Meta rotulo="Financiamento">{item.financiamento}</Meta>}
                                    {item.periodo && <Meta rotulo="Período analisado">{item.periodo}</Meta>}
                                    {item.fontes && item.fontes.length > 0 && <Meta rotulo="Fontes">{item.fontes.join(" · ")}</Meta>}
                                    {item.equipe && item.equipe.length > 0 && (
                                        <Meta rotulo="Equipe">
                                            <ul className="flex flex-col gap-0.5">
                                                {item.equipe.map((pessoa) => <li key={pessoa}>{pessoa}</li>)}
                                            </ul>
                                        </Meta>
                                    )}
                                    {item.stack && item.stack.length > 0 && (
                                        <Meta rotulo="Tecnologias">
                                            <div className="flex flex-wrap gap-1.5">
                                                {item.stack.map((t) => <Etiqueta key={t}>{t}</Etiqueta>)}
                                            </div>
                                        </Meta>
                                    )}
                                </dl>
                            </aside>
                        </div>
                    </div>
                </div>
            )}
        </dialog>
    )
}
