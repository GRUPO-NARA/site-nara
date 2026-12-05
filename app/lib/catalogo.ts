/**
 * Funções e listas de apoio para projetos, pesquisas e materiais de formação.
 * Os projetos e pesquisas em si ficam em app/dados/.
 */

const GITHUB_ORG = "https://github.com/GRUPO-NARA"

/** Repositórios públicos da organização: só esses ganham link "Código" no site. */
const REPOSITORIOS_PUBLICOS = new Set([
    "NARA_Lab",
    "analise-de-dados-sobre-feminicidio",
    "nara-handbook",
    "template-pesquisa",
    "minicurso-de-analise-de-dados",
    "minicurso-python",
    "site-nara",
])

export function linkRepositorio(repositorio?: string | null): string | null {
    if (!repositorio || !REPOSITORIOS_PUBLICOS.has(repositorio)) return null
    return `${GITHUB_ORG}/${repositorio}`
}

/** Materiais abertos de formação e de organização do grupo. */
export type Recurso = {
    id: string
    nome: string
    tipo: "Minicurso" | "Template" | "Documentação"
    descricao: string
    topicos: string[]
    href: string
}

export const RECURSOS: Recurso[] = [
    {
        id: "minicurso-python",
        nome: "Minicurso de Python",
        tipo: "Minicurso",
        descricao: "Da lógica à orientação a objetos. É o material de nivelamento de quem entra no grupo, com aulas gravadas no YouTube.",
        topicos: ["Python", "POO", "Git"],
        href: `${GITHUB_ORG}/minicurso-python`,
    },
    {
        id: "minicurso-analise",
        nome: "Minicurso de Análise de Dados",
        tipo: "Minicurso",
        descricao: "NumPy, Pandas, tratamento de dados e um dashboard em Streamlit com os estabelecimentos de saúde do Maranhão (CNES/IMESC).",
        topicos: ["Pandas", "Seaborn", "Streamlit"],
        href: `${GITHUB_ORG}/minicurso-de-analise-de-dados`,
    },
    {
        id: "template-pesquisa",
        nome: "Template de Pesquisa",
        tipo: "Template",
        descricao: "Estrutura padrão das pesquisas do NARA: metodologia, dados brutos e tratados, notebooks numerados, dashboard e artigo.",
        topicos: ["Reprodutibilidade", "Jupyter", "Streamlit"],
        href: `${GITHUB_ORG}/template-pesquisa`,
    },
    {
        id: "handbook",
        nome: "NARA Handbook",
        tipo: "Documentação",
        descricao: "Como o grupo se organiza: áreas, processo de trabalho, protocolo de pesquisa, nivelamento e infraestrutura.",
        topicos: ["Processo", "Protocolo", "Nivelamento"],
        href: "https://handbook.nucleonara.tech",
    },
]

/** Rótulo legível do status de um projeto ou pesquisa. */
export function rotuloStatus(status: string): string {
    const rotulos: Record<string, string> = {
        "em-andamento": "Em andamento",
        concluido: "Concluído",
        concluida: "Concluída",
        planejado: "Planejado",
        planejada: "Planejada",
        pausado: "Pausado",
    }
    return rotulos[status] ?? status
}

/** Tom do ponto de status: em andamento (âmbar), concluído (verde), resto (cinza). */
export function tomStatus(status: string): "ativo" | "concluido" | "neutro" {
    if (status === "em-andamento") return "ativo"
    if (status === "concluido" || status === "concluida") return "concluido"
    return "neutro"
}

export const ETAPAS_PESQUISA = [
    { id: "revisao", rotulo: "Revisão" },
    { id: "coleta", rotulo: "Coleta" },
    { id: "tratamento", rotulo: "Tratamento" },
    { id: "analise", rotulo: "Análise" },
    { id: "escrita", rotulo: "Escrita" },
    { id: "submissao", rotulo: "Submissão" },
    { id: "publicada", rotulo: "Publicada" },
] as const
