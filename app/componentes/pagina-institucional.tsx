import Link from "next/link"
import type { ReactNode } from "react"
import { dados } from "../lib/dados"
import Footer from "./footer"
import Logo from "./logo"
import { Container, Marca } from "./ui"

/** Moldura das páginas institucionais (privacidade, transparência): barra simples, texto corrido e rodapé. */
export default function PaginaInstitucional({ titulo, destaque, atualizado, children }: { titulo: string; destaque: string; atualizado: string; children: ReactNode }) {
    return (
        <>
            <header className="border-b border-neutral-200 bg-white">
                <Container className="flex h-16 items-center justify-between">
                    <Link href="/" aria-label="NARA, voltar ao site" className="flex h-9 items-center rounded-md bg-marca px-2.5">
                        <Logo className="h-3.5 w-auto text-black" />
                    </Link>
                    <Link href="/" className="text-sm font-medium text-neutral-600 transition-colors hover:text-black">← Voltar ao site</Link>
                </Container>
            </header>

            <main className="relative">
                <div aria-hidden="true" className="fundo-grade pointer-events-none absolute inset-x-0 top-0 h-72 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                <Container className="relative max-w-3xl py-16 sm:py-24">
                    <h1 className="font-exibicao text-2xl uppercase leading-[1.2] text-black sm:text-4xl">
                        {titulo} <Marca>{destaque}</Marca>
                    </h1>
                    <p className="mt-4 font-mono text-xs uppercase tracking-wider text-neutral-500">Atualizada em {atualizado}</p>

                    <div className="mt-12 flex flex-col gap-4 leading-relaxed text-neutral-700 [&_a]:font-medium [&_a]:text-black [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-black [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-black [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
                        {children}
                    </div>
                </Container>
            </main>

            <Footer laboratorio={dados.laboratorio} projetos={dados.projetos} />
        </>
    )
}
