/**
 * Peças de interface compartilhadas por todas as seções.
 * Use estas peças em vez de repetir classes: é o que mantém o site padronizado.
 */

import type { ComponentProps, ReactNode } from "react"
import { tomStatus } from "../lib/catalogo"

function cx(...classes: (string | false | null | undefined)[]) {
    return classes.filter(Boolean).join(" ")
}

/** Largura máxima e respiro lateral de todo o conteúdo. */
export function Container({ className, ...props }: ComponentProps<"div">) {
    return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />
}

type SecaoProps = ComponentProps<"section"> & {
    /** cinza: fundo neutral-50 | escuro: fundo neutral-950 (texto claro) */
    tom?: "branco" | "cinza" | "escuro"
}

/** Seção da página: espaçamento vertical e borda superior padronizados. */
export function Secao({ tom = "branco", className, ...props }: SecaoProps) {
    return (
        <section
            className={cx(
                "relative border-t py-20 sm:py-28",
                tom === "branco" && "border-neutral-200 bg-white",
                tom === "cinza" && "border-neutral-200 bg-neutral-50",
                tom === "escuro" && "border-neutral-900 bg-neutral-950 text-white",
                className,
            )}
            {...props}
        />
    )
}

/** Rótulo pequeno acima do título: "01 · Projetos". */
export function Sobretitulo({ numero, children, escuro = false }: { numero?: string; children: ReactNode; escuro?: boolean }) {
    return (
        <p className={cx("flex items-center gap-2 font-mono text-xs uppercase tracking-wider", escuro ? "text-neutral-400" : "text-neutral-500")}>
            {numero && <span className="text-marca-escura">{numero}</span>}
            {numero && <span aria-hidden="true" className={escuro ? "text-neutral-700" : "text-neutral-300"}>/</span>}
            <span>{children}</span>
        </p>
    )
}

type CabecalhoProps = {
    numero?: string
    rotulo: string
    /** Primeira parte do título, em destaque */
    titulo: ReactNode
    /** Continuação do título, em cinza */
    complemento?: ReactNode
    descricao?: ReactNode
    acao?: ReactNode
    centralizado?: boolean
    escuro?: boolean
}

/** Cabeçalho padrão de seção: sobretítulo, título em dois tons, descrição e ação opcional. */
export function CabecalhoSecao({ numero, rotulo, titulo, complemento, descricao, acao, centralizado = false, escuro = false }: CabecalhoProps) {
    return (
        <div
            data-revelar
            className={cx(
                "flex flex-col gap-6",
                centralizado ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
            )}
        >
            <div className={cx("flex max-w-3xl flex-col gap-4", centralizado && "items-center")}>
                <Sobretitulo numero={numero} escuro={escuro}>{rotulo}</Sobretitulo>
                <h2 className={cx("text-balance text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]", escuro ? "text-white" : "text-neutral-950")}>
                    {titulo}
                    {complemento && <span className={escuro ? "text-neutral-500" : "text-neutral-400"}> {complemento}</span>}
                </h2>
                {descricao && (
                    <p className={cx("max-w-2xl text-pretty text-base leading-relaxed sm:text-lg", escuro ? "text-neutral-400" : "text-neutral-600")}>
                        {descricao}
                    </p>
                )}
            </div>
            {acao && <div className="shrink-0">{acao}</div>}
        </div>
    )
}

type BotaoProps = ComponentProps<"a"> & {
    variante?: "primario" | "secundario" | "fantasma" | "claro"
    tamanho?: "sm" | "md"
    seta?: boolean
}

/** Link com cara de botão. primario: preto | secundario: contorno | claro: branco (para fundo escuro). */
export function Botao({ variante = "primario", tamanho = "md", seta = false, className, children, ...props }: BotaoProps) {
    const externo = typeof props.href === "string" && props.href.startsWith("http")
    return (
        <a
            {...(externo ? { target: "_blank", rel: "noreferrer" } : {})}
            className={cx(
                "group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca",
                tamanho === "sm" ? "h-8 px-3 text-sm" : "h-10 px-4 text-sm",
                variante === "primario" && "bg-neutral-950 text-white hover:bg-neutral-800",
                variante === "secundario" && "border border-neutral-200 bg-white text-neutral-900 shadow-xs hover:border-neutral-300 hover:bg-neutral-50",
                variante === "fantasma" && "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950",
                variante === "claro" && "bg-white text-neutral-950 hover:bg-neutral-200",
                className,
            )}
            {...props}
        >
            {children}
            {seta && (
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                    {externo ? "↗" : "→"}
                </span>
            )}
        </a>
    )
}

/** Etiqueta arredondada (categoria, stack, tipo). */
export function Etiqueta({ children, escuro = false, className }: { children: ReactNode; escuro?: boolean; className?: string }) {
    return (
        <span
            className={cx(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                escuro ? "border-white/10 bg-white/5 text-neutral-300" : "border-neutral-200 bg-white text-neutral-600",
                className,
            )}
        >
            {children}
        </span>
    )
}

/** Ponto + texto de status: em andamento (âmbar pulsando), concluído (verde), demais (cinza). */
export function Status({ status, rotulo, escuro = false }: { status: string; rotulo: string; escuro?: boolean }) {
    const tom = tomStatus(status)
    return (
        <span className={cx("inline-flex items-center gap-1.5 text-xs font-medium", escuro ? "text-neutral-300" : "text-neutral-600")}>
            <span className="relative flex h-2 w-2">
                {tom === "ativo" && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marca opacity-60 motion-reduce:hidden" />}
                <span
                    className={cx(
                        "relative inline-flex h-2 w-2 rounded-full",
                        tom === "ativo" && "bg-marca",
                        tom === "concluido" && "bg-emerald-500",
                        tom === "neutro" && "bg-neutral-300",
                    )}
                />
            </span>
            {rotulo}
        </span>
    )
}

/** Ícones simples em SVG (traço), sem dependências. */
export function Icone({ nome, className = "h-4 w-4" }: { nome: "github" | "linkedin" | "instagram" | "email" | "externo" | "fechar" | "menu" | "local"; className?: string }) {
    if (nome === "github") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true" className={cx("fill-current", className)}>
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
        )
    }
    if (nome === "linkedin") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true" className={cx("fill-current", className)}>
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
        )
    }
    const tracos: Record<string, ReactNode> = {
        instagram: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" />
            </>
        ),
        email: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
            </>
        ),
        externo: <path d="M7 17 17 7M8 7h9v9" />,
        fechar: <path d="M6 6l12 12M18 6 6 18" />,
        menu: <path d="M4 7h16M4 12h16M4 17h16" />,
        local: (
            <>
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
            </>
        ),
    }
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={cx("fill-none stroke-current", className)} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {tracos[nome]}
        </svg>
    )
}

export { cx }
