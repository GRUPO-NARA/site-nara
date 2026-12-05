import { Container, Icone, Secao, Sobretitulo } from "./ui"

const campo =
    "w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-marca focus:ring-2 focus:ring-marca/20"

/** Chamada final + formulário de contato (enviado pelo Formspree). */
export default function Contato({ email, laboratorio, cidade }: { email: string; laboratorio: string; cidade?: string }) {
    return (
        <Secao id="contato" tom="escuro" className="overflow-hidden">
            <div aria-hidden="true" className="fundo-pontos-escuro pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_65%)]" />
            <Container className="relative grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
                <div data-revelar className="flex flex-col gap-6">
                    <Sobretitulo numero="06" escuro>Contato</Sobretitulo>
                    <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.05]">
                        Tem um problema que os dados podem resolver?{" "}
                        <span className="text-neutral-500">Vamos conversar.</span>
                    </h2>
                    <p className="max-w-lg text-lg leading-relaxed text-neutral-400">
                        Estamos abertos a parcerias com órgãos públicos, empresas e outras instituições de pesquisa.
                    </p>

                    <ul className="mt-4 flex flex-col gap-4 text-sm">
                        <li>
                            <a href={`mailto:${email}`} className="inline-flex items-center gap-3 text-neutral-200 transition-colors hover:text-white">
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5"><Icone nome="email" /></span>
                                {email}
                            </a>
                        </li>
                        <li className="inline-flex items-center gap-3 text-neutral-200">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5"><Icone nome="local" /></span>
                            {laboratorio}{cidade ? ` · ${cidade}` : ""}
                        </li>
                    </ul>
                </div>

                <form
                    data-revelar
                    action="https://formspree.io/f/myegbjqa"
                    method="POST"
                    aria-label="Formulário de contato"
                    className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-8"
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <label className="flex flex-col gap-2 text-sm font-medium text-neutral-300">
                            Nome
                            <input name="nome" type="text" required autoComplete="name" placeholder="Seu nome" className={campo} />
                        </label>
                        <label className="flex flex-col gap-2 text-sm font-medium text-neutral-300">
                            E-mail
                            <input name="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" className={campo} />
                        </label>
                    </div>
                    <label className="flex flex-col gap-2 text-sm font-medium text-neutral-300">
                        Assunto
                        <select name="assunto" defaultValue="Parceria ou projeto" className={campo}>
                            <option className="text-neutral-900">Parceria ou projeto</option>
                            <option className="text-neutral-900">Pesquisa</option>
                            <option className="text-neutral-900">Outro</option>
                        </select>
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-medium text-neutral-300">
                        Mensagem
                        <textarea name="mensagem" rows={5} required placeholder="Conte um pouco sobre a sua ideia ou proposta" className={`${campo} min-h-32 resize-y`} />
                    </label>
                    <button
                        type="submit"
                        className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca"
                    >
                        Enviar mensagem <span aria-hidden="true">→</span>
                    </button>
                </form>
            </Container>
        </Secao>
    )
}
