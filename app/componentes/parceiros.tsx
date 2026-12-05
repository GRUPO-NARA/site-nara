import { Container } from "./ui"

type Parceiro = {
    sigla: string
    nome: string
    papel: string
}

/** Instituições com quem o NARA trabalha. Só entram instituições reais com vínculo documentado. */
const PARCEIROS: Parceiro[] = [
    { sigla: "UEMA", nome: "Universidade Estadual do Maranhão", papel: "Instituição" },
    { sigla: "LEA", nome: "Laboratório de Engenharia Aplicada", papel: "Laboratório" },
    { sigla: "MPMA", nome: "Ministério Público do Maranhão", papel: "Mapa Social" },
    { sigla: "FAPEMA", nome: "Fundação de Amparo à Pesquisa do Maranhão", papel: "Fomento · PIBITI" },
    { sigla: "CENFORP", nome: "CENFORP", papel: "Plataforma acadêmica" },
    { sigla: "MARANDU", nome: "Incubadora MARANDU", papel: "Incubação · VizuData" },
]

/** Faixa de instituições parceiras, logo abaixo do hero. */
export default function Parceiros() {
    return (
        <section id="parceiros" aria-label="Instituições parceiras" className="border-t border-neutral-200 bg-white py-12">
            <Container>
                <p className="text-center text-sm text-neutral-500">
                    Trabalhando com o setor público, a academia e a iniciativa privada no Maranhão
                </p>
                <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3 lg:grid-cols-6">
                    {PARCEIROS.map((p) => (
                        <li key={p.sigla} title={p.nome} className="group flex flex-col items-center justify-center gap-1 bg-white px-4 py-6 text-center">
                            <span className="text-xl font-semibold tracking-tight text-neutral-400 transition-colors group-hover:text-neutral-950">
                                {p.sigla}
                            </span>
                            <span className="text-xs text-neutral-400">{p.papel}</span>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    )
}
