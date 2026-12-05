'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Botao, Icone, cx } from './ui'

const links = [
    { href: "#sobre", label: "Sobre" },
    { href: "#projetos", label: "Projetos" },
    { href: "#pesquisas", label: "Pesquisas" },
    { href: "#formacao", label: "Formação" },
    { href: "#equipe", label: "Equipe" },
]

/** Seções que acendem cada item do menu (parceiros conta como "sobre", etc.). */
const secoesDoMenu: Record<string, string> = {
    sobre: "sobre",
    parceiros: "sobre",
    projetos: "projetos",
    pesquisas: "pesquisas",
    formacao: "formacao",
    equipe: "equipe",
    contato: "contato",
}

function useSecaoAtiva() {
    const [ativa, setAtiva] = useState<string | null>(null)

    useEffect(() => {
        function atualizar() {
            let atual: string | null = null
            for (const id of Object.keys(secoesDoMenu)) {
                const el = document.getElementById(id)
                if (el && el.getBoundingClientRect().top <= 120) atual = secoesDoMenu[id]
            }
            setAtiva(atual)
        }
        atualizar()
        window.addEventListener("scroll", atualizar, { passive: true })
        window.addEventListener("resize", atualizar)
        return () => {
            window.removeEventListener("scroll", atualizar)
            window.removeEventListener("resize", atualizar)
        }
    }, [])

    return ativa
}

export default function Header({ github }: { github: string }) {
    const [menuAberto, setMenuAberto] = useState(false)
    const [rolou, setRolou] = useState(false)
    const ativa = useSecaoAtiva()
    const headerRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const atualizar = () => setRolou(window.scrollY > 8)
        atualizar()
        window.addEventListener("scroll", atualizar, { passive: true })
        return () => window.removeEventListener("scroll", atualizar)
    }, [])

    useEffect(() => {
        if (!menuAberto) return
        function aoTeclar(e: KeyboardEvent) { if (e.key === "Escape") setMenuAberto(false) }
        function aoTocar(e: PointerEvent) {
            if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenuAberto(false)
        }
        document.addEventListener("keydown", aoTeclar)
        document.addEventListener("pointerdown", aoTocar)
        return () => {
            document.removeEventListener("keydown", aoTeclar)
            document.removeEventListener("pointerdown", aoTocar)
        }
    }, [menuAberto])

    return (
        <header
            ref={headerRef}
            className={cx(
                "sticky top-0 z-40 w-full border-b transition-colors duration-200",
                rolou || menuAberto ? "border-neutral-200 bg-white" : "border-transparent bg-white",
            )}
        >
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
                <a href="#inicio" aria-label="NARA, voltar ao início" className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marca">
                    <Image className="h-9 w-auto" src="/logo/logo.png" width={100} height={80} alt="" priority />
                    <span className="hidden text-sm font-semibold tracking-tight text-neutral-950 sm:inline">NARA</span>
                </a>

                <nav className="hidden items-center gap-0.5 md:flex" aria-label="Menu principal">
                    {links.map((link) => {
                        const atual = ativa === link.href.slice(1)
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                aria-current={atual ? "location" : undefined}
                                className={cx(
                                    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-marca",
                                    atual ? "bg-neutral-100 text-neutral-950" : "text-neutral-600 hover:text-neutral-950",
                                )}
                            >
                                {link.label}
                            </a>
                        )
                    })}
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    <Botao href={github} variante="fantasma" tamanho="sm" aria-label="GitHub do NARA">
                        <Icone nome="github" />
                    </Botao>
                    <Botao href="#contato" tamanho="sm">Fale com a gente</Botao>
                </div>

                <button
                    type="button"
                    aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuAberto}
                    aria-controls="menu-mobile"
                    onClick={() => setMenuAberto(!menuAberto)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800 transition-colors hover:bg-neutral-100 md:hidden"
                >
                    <Icone nome={menuAberto ? "fechar" : "menu"} className="h-5 w-5" />
                </button>
            </div>

            {menuAberto && (
                <nav id="menu-mobile" aria-label="Menu principal" className="border-t border-neutral-200 bg-white px-5 pb-5 pt-3 md:hidden">
                    <ul className="flex flex-col">
                        {links.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={() => setMenuAberto(false)}
                                    className="block border-b border-neutral-100 py-3 text-base font-medium text-neutral-800"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <Botao href="#contato" className="mt-4 w-full" onClick={() => setMenuAberto(false)}>
                        Fale com a gente
                    </Botao>
                </nav>
            )}
        </header>
    )
}
