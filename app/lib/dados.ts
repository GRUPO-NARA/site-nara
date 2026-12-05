/**
 * Dados do site. Ficam neste repositório, em app/dados/:
 *
 * - laboratorio.ts  nome, vínculos, e-mail, links e estatísticas
 * - membros.ts      membros ativos
 * - projetos.ts     projetos de software
 * - pesquisas.ts    pesquisas
 *
 * Para mudar o conteúdo, edite esses arquivos e abra um PR. O TypeScript confere
 * os campos no build, então um campo com nome errado quebra o CI em vez do site.
 */

import { laboratorio } from "../dados/laboratorio"
import { membros } from "../dados/membros"
import { projetos } from "../dados/projetos"
import { pesquisas } from "../dados/pesquisas"

export type Laboratorio = {
    sigla: string
    nome: string
    slogan?: string
    laboratorio: string
    instituicao: string
    curso: string
    cidade?: string
    fundacao?: number
    area_principal: string
    email: string
    links: Record<string, string>
    estatisticas: {
        analises_realizadas: number
        clientes_atendidos: number
        anos_de_experiencia: number
    }
}

export type Membro = {
    id: string
    nome: string
    funcao: string | null
    perfil?: string | null
    area?: string | null
    /** Usuário do GitHub (sem a URL) */
    github: string | null
    linkedin?: string | null
    /** Caminho dentro de public/, ex.: equipe/nome.jpg */
    foto: string | null
    /** CSS object-position, ex.: "50% 30%" */
    posicao_foto?: string | null
}

/** Projetos e pesquisas têm o mesmo formato. Só id, nome, status e descricao são obrigatórios. */
export type Trabalho = {
    id: string
    nome: string
    status: string
    descricao: string
    categoria?: string | null
    destaque?: string | null
    objetivo?: string | null
    metodologia?: string | null
    /** Projetos: texto. Pesquisas: lista de conquistas (prêmios, artigos, apresentações). */
    resultados?: string | string[] | null
    /** Pesquisas: resumo dos achados */
    resultados_texto?: string | null
    vinculo?: string | null
    parceiro?: string | null
    financiamento?: string | null
    inicio?: number | null
    /** Pesquisas: etapa atual (revisao, coleta, tratamento, analise, escrita, submissao, publicada) */
    etapa?: string | null
    periodo?: string | null
    fontes?: string[]
    stack?: string[]
    equipe?: string[]
    /** Nome do repositório em GRUPO-NARA (só é exibido se for público) */
    repositorio?: string | null
    url?: string | null
    /** Caminho dentro de public/, ex.: projetos/nome.png */
    imagem?: string | null
    /** true para imagens que precisam de margem em volta (logos, ilustrações) */
    imagem_contida?: boolean
    /** Projetos principais aparecem no rodapé */
    principal?: boolean
}

export type DadosSite = {
    laboratorio: Laboratorio
    membros: Membro[]
    projetos: Trabalho[]
    pesquisas: Trabalho[]
}

export const dados: DadosSite = { laboratorio, membros, projetos, pesquisas }

/** Caminho de imagem da pasta public/ (aceita com ou sem a barra inicial). */
export function caminhoImagem(caminho?: string | null): string | null {
    if (!caminho) return null
    return caminho.startsWith("/") ? caminho : `/${caminho}`
}

/** Texto de resultados, independente de ser projeto ou pesquisa. */
export function textoResultados(item: Trabalho): string | null {
    if (item.resultados_texto) return item.resultados_texto
    return typeof item.resultados === "string" ? item.resultados : null
}
