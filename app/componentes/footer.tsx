import Image from "next/image"
import type { Laboratorio, Trabalho } from "../lib/dados"
import { Container, Icone } from "./ui"

type Props = {
    laboratorio: Laboratorio
    projetos: Trabalho[]
}

export default function Footer({ laboratorio, projetos }: Props) {
    const { links } = laboratorio
    const redes = [
        { nome: "GitHub", href: links.github, icone: "github" as const },
        { nome: "LinkedIn", href: links.linkedin, icone: "linkedin" as const },
        { nome: "Instagram", href: links.instagram, icone: "instagram" as const },
    ].filter((r) => r.href)

    const colunas = [
        {
            titulo: "Projetos",
            itens: projetos
                .filter((p) => p.principal)
                .map((p) => ({ nome: p.nome.split(":")[0], href: p.url ?? "#projetos" })),
        },
        {
            titulo: "Grupo",
            itens: [
                { nome: "Sobre", href: "#sobre" },
                { nome: "Pesquisas", href: "#pesquisas" },
                { nome: "Formação", href: "#formacao" },
                { nome: "Equipe", href: "#equipe" },
                { nome: "Contato", href: "#contato" },
            ],
        },
        {
            titulo: "Recursos",
            itens: [
                { nome: "Handbook", href: links.handbook },
                { nome: "Repositórios", href: links.github },
            ].filter((i) => i.href),
        },
    ]

    return (
        <footer className="border-t border-neutral-200 bg-white">
            <Container className="flex flex-col gap-14 py-16">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    <div className="flex flex-col gap-5 lg:col-span-5">
                        <a href="#inicio" aria-label="Voltar ao início" className="flex w-fit items-center gap-2.5">
                            <Image src="/logo/logo.png" width={100} height={80} alt="" className="h-9 w-auto" />
                            <span className="text-sm font-semibold tracking-tight">{laboratorio.sigla}</span>
                        </a>
                        <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
                            {laboratorio.nome}. Pesquisa aplicada em ciência de dados e engenharia de software no LEA · UEMA.
                        </p>
                        <ul className="flex gap-1">
                            {redes.map((r) => (
                                <li key={r.nome}>
                                    <a href={r.href} target="_blank" rel="noreferrer" aria-label={r.nome} className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950">
                                        <Icone nome={r.icone} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                        {colunas.map((c) => (
                            <div key={c.titulo} className="flex flex-col gap-4">
                                <h2 className="text-sm font-medium text-neutral-950">{c.titulo}</h2>
                                <ul className="flex flex-col gap-2.5">
                                    {c.itens.map((i) => (
                                        <li key={i.nome}>
                                            <a
                                                href={i.href}
                                                {...(i.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                                                className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
                                            >
                                                {i.nome}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-col gap-3 border-t border-neutral-200 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} {laboratorio.sigla} · {laboratorio.instituicao}</p>
                    <p className="font-mono">{laboratorio.slogan ?? "São Luís, MA"}</p>
                </div>
            </Container>
        </footer>
    )
}
