import type { Membro } from "../lib/dados"

/**
 * Membros ativos, na ordem em que aparecem no site.
 * foto: caminho dentro de public/ (ex.: equipe/nome.jpg). github: só o usuário.
 * area: coordenacao | pesquisa | backend | frontend | fullstack | machine-learning | engenharia-de-dados | infra-seguranca
 */
export const membros: Membro[] = [
    {
        id: "julio",
        nome: "Júlio César Costa da Silva",
        funcao: "Pesquisador, desenvolvedor e gestor do grupo",
        perfil: "Analista de Dados e Desenvolvimento Full Stack",
        area: "coordenacao",
        github: "CapJul",
        linkedin: null,
        foto: "equipe/julio.jpeg",
        posicao_foto: "50% 50%"
    },
    {
        id: "ana-elisa",
        nome: "Ana Elisa Oliveira Silva",
        funcao: "Pesquisadora e desenvolvedora",
        perfil: "Analista de Dados e Desenvolvimento Full Stack",
        area: "frontend",
        github: "elisasilva06",
        linkedin: null,
        foto: "equipe/ana.jpg",
        posicao_foto: "100% 100%"
    },
    {
        id: "bruno",
        nome: "Bruno Raphael Andrade Santos",
        funcao: "Pesquisador e desenvolvedor",
        perfil: "Analista de Dados e Desenvolvimento Back-end",
        area: "backend",
        github: "BrunoAndrade-dev",
        linkedin: null,
        foto: "equipe/bruno.jpeg",
        posicao_foto: "50% 60%"
    },
    {
        id: "carlos",
        nome: "Carlos Vinícius Rodrigues Amorim",
        funcao: "Pesquisador e desenvolvedor",
        perfil: "Analista de Dados e Desenvolvimento Full Stack",
        area: "engenharia-de-dados",
        github: "amorimcarlos",
        linkedin: null,
        foto: "equipe/carlos.jpg",
        posicao_foto: "50% 70%"
    },
    {
        id: "luca",
        nome: "Luca Maia Marques",
        funcao: "Analista de dados",
        perfil: "Analista de Dados",
        area: "pesquisa",
        github: "L-MaiaCode",
        linkedin: null,
        foto: "equipe/luca.jpeg",
        posicao_foto: "50% 50%"
    },
    {
        id: "gilberto",
        nome: "Gilberto",
        funcao: "Desenvolvedor",
        perfil: "Desenvolvedor Back-end",
        area: "backend",
        github: "gilbertoramos1204",
        linkedin: null,
        foto: "equipe/gilberto.jpeg",
        posicao_foto: "50% 50%"
    },
    {
        id: "andre",
        nome: "André",
        funcao: "Pesquisador",
        perfil: "Pesquisador de Dados e Aprendizagem de Máquina",
        area: "machine-learning",
        github: "Andre1234calac",
        linkedin: null,
        foto: "equipe/andre.jpeg",
        posicao_foto: "50% 50%"
    },
    {
        id: "pedro",
        nome: "Pedro Fernandes",
        funcao: "Desenvolvedor",
        perfil: "Cybersecurity e Desenvolvimento Back-end",
        area: "infra-seguranca",
        github: "f3rnandesov",
        linkedin: null,
        foto: "equipe/pedro.jpeg",
        posicao_foto: "50% 50%"
    }
]
