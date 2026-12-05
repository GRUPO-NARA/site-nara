import { RECURSOS } from "../lib/catalogo"
import { atraso } from "../lib/estilo"
import { CabecalhoSecao, Container, Etiqueta, Icone, Secao } from "./ui"

/** Materiais abertos: minicursos, template de pesquisa e handbook. */
export default function Formacao() {
    return (
        <Secao id="formacao">
            <Container>
                <CabecalhoSecao
                    numero="04"
                    rotulo="Formação"
                    titulo="Aprendemos em público."
                    complemento="Todo o material é aberto."
                    descricao="Os minicursos que usamos no nivelamento de novos membros, o modelo de repositório das pesquisas e o manual de como o grupo trabalha."
                />

                <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
                    {RECURSOS.map((r, i) => (
                        <li key={r.id} data-revelar style={atraso(i * 80)} className="bg-white">
                            <a href={r.href} target="_blank" rel="noreferrer" className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-neutral-50">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-xs uppercase tracking-wider text-marca-escura">{r.tipo}</span>
                                    <Icone nome="externo" className="h-4 w-4 text-neutral-300 transition-colors group-hover:text-neutral-950" />
                                </div>
                                <h3 className="text-lg font-semibold tracking-tight text-neutral-950">{r.nome}</h3>
                                <p className="text-sm leading-relaxed text-neutral-600">{r.descricao}</p>
                                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                                    {r.topicos.map((t) => <Etiqueta key={t}>{t}</Etiqueta>)}
                                </div>
                            </a>
                        </li>
                    ))}
                </ul>
            </Container>
        </Secao>
    )
}
