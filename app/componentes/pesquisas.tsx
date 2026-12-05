"use client"

import Image from "next/image"
import { useState } from "react"
import { ETAPAS_PESQUISA, linkRepositorio, rotuloStatus } from "../lib/catalogo"
import { caminhoImagem, type Trabalho } from "../lib/dados"
import { atraso } from "../lib/estilo"
import Detalhes from "./detalhes"
import { Botao, CabecalhoSecao, Container, Etiqueta, Icone, Secao, Status, cx } from "./ui"

/** Linha de etapas da pesquisa: revisão → coleta → ... → publicada. */
function Etapas({ etapa }: { etapa?: string | null }) {
    const indice = ETAPAS_PESQUISA.findIndex((e) => e.id === etapa)
    if (indice < 0) return null
    return (
        <div className="flex flex-col gap-2">
            <ol className="flex gap-1" aria-label={`Etapa atual: ${ETAPAS_PESQUISA[indice].rotulo}`}>
                {ETAPAS_PESQUISA.map((e, i) => (
                    <li
                        key={e.id}
                        title={e.rotulo}
                        className={cx("h-1.5 flex-1 rounded-full", i < indice && "bg-neutral-900", i === indice && "bg-marca", i > indice && "bg-neutral-200")}
                    />
                ))}
            </ol>
            <p className="text-xs text-neutral-500">
                Etapa {indice + 1} de {ETAPAS_PESQUISA.length} · <span className="font-medium text-neutral-800">{ETAPAS_PESQUISA[indice].rotulo}</span>
            </p>
        </div>
    )
}

export default function Pesquisas({ itens, linkTemplate }: { itens: Trabalho[]; linkTemplate: string }) {
    const [aberto, setAberto] = useState<Trabalho | null>(null)
    if (itens.length === 0) return null

    return (
        <Secao id="pesquisas" tom="cinza">
            <Container>
                <CabecalhoSecao
                    numero="03"
                    rotulo="Pesquisas"
                    titulo="O que estamos investigando."
                    complemento="Com dados públicos e método aberto."
                    descricao="Estudos sobre o Maranhão que seguem o nosso protocolo de pesquisa: fontes documentadas, só dados agregados e análises que qualquer pessoa pode reproduzir."
                    acao={<Botao href={linkTemplate} variante="secundario" seta>Template de pesquisa</Botao>}
                />

                <ul className="mt-14 flex flex-col gap-5">
                    {itens.map((item, i) => {
                        const src = caminhoImagem(item.imagem)
                        const repositorio = linkRepositorio(item.repositorio)
                        const conquistas = Array.isArray(item.resultados) ? item.resultados : []
                        return (
                            <li
                                key={item.id}
                                data-revelar
                                style={atraso(i * 80)}
                                className="grid grid-cols-1 overflow-hidden rounded-2xl border border-neutral-200 bg-white md:grid-cols-12"
                            >
                                <div className="flex flex-col gap-5 p-6 sm:p-8 md:col-span-7">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <Status status={item.status} rotulo={rotuloStatus(item.status)} />
                                        {item.categoria && <Etiqueta>{item.categoria}</Etiqueta>}
                                        {item.periodo && <span className="font-mono text-xs text-neutral-400">{item.periodo}</span>}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-2xl font-semibold tracking-tight text-neutral-950">{item.nome}</h3>
                                        <p className="leading-relaxed text-neutral-600">{item.descricao}</p>
                                    </div>

                                    {conquistas.map((c) => (
                                        <p key={c} className="flex w-fit gap-2 rounded-lg border border-marca/30 bg-marca-clara px-3 py-1.5 text-sm text-neutral-800">
                                            <span aria-hidden="true">★</span>
                                            {c}
                                        </p>
                                    ))}

                                    <Etapas etapa={item.etapa} />

                                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setAberto(item)}
                                            className="inline-flex h-8 items-center rounded-lg bg-neutral-950 px-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                                        >
                                            Ler resumo
                                        </button>
                                        {item.url && <Botao href={item.url} tamanho="sm" variante="secundario" seta>Painel</Botao>}
                                        {repositorio && (
                                            <Botao href={repositorio} tamanho="sm" variante="fantasma">
                                                <Icone nome="github" /> Código
                                            </Botao>
                                        )}
                                    </div>
                                </div>

                                <div className="relative min-h-56 border-t border-neutral-200 bg-neutral-50 md:col-span-5 md:border-l md:border-t-0">
                                    {src ? (
                                        <Image src={src} alt={`Imagem da pesquisa ${item.nome}`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                                    ) : (
                                        <div className="fundo-pontos flex h-full flex-col justify-end gap-3 p-6 sm:p-8">
                                            {item.fontes && item.fontes.length > 0 && (
                                                <>
                                                    <p className="text-xs uppercase tracking-wider text-neutral-500">Fontes</p>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {item.fontes.map((f) => <Etiqueta key={f}>{f}</Etiqueta>)}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </Container>

            <Detalhes item={aberto} aoFechar={() => setAberto(null)} />
        </Secao>
    )
}
