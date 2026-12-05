import type { Laboratorio } from "../lib/dados"

/** Dados gerais do NARA: nome, vínculos, e-mail, links e estatísticas. */
export const laboratorio: Laboratorio = {
    sigla: "NARA",
    nome: "Núcleo de Análise e Recursos Analíticos",
    slogan: "Sempre em busca de informações...",
    laboratorio: "LEA — Laboratório de Engenharia Aplicada",
    instituicao: "UEMA — Universidade Estadual do Maranhão",
    curso: "Engenharia da Computação",
    cidade: "São Luís, MA",
    fundacao: 2025,
    area_principal: "Ciência de Dados & Engenharia de Software",
    email: "nara.nucleo@gmail.com",
    estatisticas: {
        analises_realizadas: 10,
        clientes_atendidos: 5,
        anos_de_experiencia: 1
    },
    links: {
        site: "https://site.nucleonara.tech/",
        handbook: "https://handbook.nucleonara.tech",
        evento_pesquisas: "https://observatorio.sedihpop.ma.gov.br/",
        github: "https://github.com/GRUPO-NARA",
        roadmap: "https://github.com/orgs/GRUPO-NARA/projects",
        linkedin: "https://www.linkedin.com/company/nucleonara/",
        instagram: "https://www.instagram.com/nara.nucleo/"
    }
}
