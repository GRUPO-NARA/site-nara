import type { Trabalho } from "../lib/dados"

/**
 * Projetos de software do NARA.
 * status: planejado | em-andamento | pausado | concluido
 * principal: true aparece no rodapé.
 * repositorio: nome do repositório em GRUPO-NARA (o link só aparece se ele estiver em REPOSITORIOS_PUBLICOS, em app/lib/catalogo.ts).
 * imagem: caminho dentro de public/. imagem_contida: true para imagens que precisam de margem.
 */
export const projetos: Trabalho[] = [
    {
        id: "mapa-social",
        nome: "Mapa Social do Maranhão",
        categoria: "Dados públicos",
        status: "em-andamento",
        destaque: "PIBITI/FAPEMA · 2026",
        descricao: "Plataforma web de código aberto que integra e visualiza indicadores sociais dos 217 municípios maranhenses para apoiar políticas públicas e ampliar o acesso à informação.",
        objetivo: "Integrar dados públicos de diferentes setores sociais em uma ferramenta interativa, acessível à população e capaz de apoiar a tomada de decisões de gestores públicos e do Ministério Público do Estado do Maranhão.",
        metodologia: "Um pipeline assíncrono de ETL em Python e Pandas coleta e padroniza dados do SIDRA, SAGICAD, IMESC e IPEADATA. Os indicadores são armazenados em PostgreSQL, disponibilizados por uma API REST em Spring Boot e analisados por um serviço FastAPI com modelos de aprendizado de máquina. A interface foi desenvolvida em Next.js.",
        resultados: "A plataforma consolidou 48 séries de indicadores, contempla os 217 municípios do Maranhão e permite consultar séries históricas, gerar projeções e agrupar municípios com perfis semelhantes. A coleta assíncrona reduziu o tempo observado de processamento de cerca de dez para aproximadamente dois minutos no ambiente do projeto.",
        vinculo: "PIBITI/FAPEMA · Ministério Público do Estado do Maranhão",
        parceiro: "Ministério Público do Maranhão (MPMA)",
        financiamento: "PIBITI/FAPEMA",
        inicio: 2026,
        stack: [
            "Next.js",
            "Spring Boot",
            "FastAPI",
            "Python",
            "PostgreSQL",
            "Scikit-learn"
        ],
        equipe: [
            "Júlio César Costa da Silva",
            "Ana Elisa Oliveira Silva",
            "Bruno Raphael Andrade Santos",
            "Carlos Vinícius Rodrigues Amorim",
            "Paulo Fernandes da Silva Junior"
        ],
        repositorio: "mapa-social-do-maranhao",
        url: "https://mapasocialma.nucleonara.tech/",
        imagem: "projetos/mapasocial.png",
        principal: true
    },
    {
        id: "nara-lab",
        nome: "NARA Lab",
        categoria: "Educação",
        status: "em-andamento",
        destaque: "PLATAFORMA EDUCATIVA",
        descricao: "Plataforma de simulações interativas em pixel art: personagens representam os componentes de um sistema para mostrar, etapa por etapa, o que acontece no código, nos dados e no resultado.",
        objetivo: "Ajudar professores e estudantes a relacionar conceitos de back-end e de inteligência artificial com o que acontece de fato em cada etapa de uma operação.",
        metodologia: "Oito simulações de back-end (CRUD, DTO, validação, Spring Data JPA, relacionamentos, transações e injeção de dependência) e dois cenários de IA. Cada simulação tem controles de reprodução, inspetor de HTTP, código Java e estado, legendas para iniciantes e técnicas, e um quiz de oito questões.",
        resultados: "Plataforma publicada, com catálogo de módulos, aba de contexto e objetivos de aprendizagem e quiz com correção comentada e recomendações de estudo.",
        stack: [
            "Next.js",
            "React",
            "Canvas 2D",
            "Java 21",
            "Spring Boot"
        ],
        repositorio: "NARA_Lab",
        url: "https://naralab.nucleonara.tech/",
        imagem: "projetos/naralab.png",
        principal: true
    },
    {
        id: "mesasync",
        nome: "MesaSync",
        categoria: "Gestão",
        status: "em-andamento",
        destaque: "BARES E RESTAURANTES",
        descricao: "Sistema de gestão para bares e restaurantes que junta vendas, estoque, insumos, fornecedores e financeiro em um só lugar, sem planilhas.",
        objetivo: "Dar ao dono do negócio uma visão clara da operação e à equipe uma rotina simples, do lançamento das vendas ao fechamento do caixa.",
        metodologia: "Perfis separados para administrador e gestor, lançamento diário de vendas, fluxo de caixa com fechamento por turno, previsão de estoque pelo ritmo de consumo e alertas de validade por lote (FEFO).",
        stack: [
            "Next.js",
            "Spring Boot",
            "FastAPI",
            "Python",
            "PostgreSQL",
            "Scikit-learn"
        ],
        url: "https://mesasync.nucleonara.tech",
        imagem: "projetos/mesasync.png",
        principal: true
    },
    {
        id: "financas-em-foco",
        nome: "Finanças em Foco",
        categoria: "Educação financeira",
        status: "em-andamento",
        destaque: "UFMA · ADMINISTRAÇÃO",
        descricao: "Portal de publicações, vídeos e pesquisa sobre finanças comportamentais, desenvolvido para um grupo de Administração da UFMA.",
        objetivo: "Conectar pesquisa e educação financeira para entender como as pessoas tomam decisões com o dinheiro, reunindo os estudos do grupo e coletando respostas para a pesquisa financeira.",
        vinculo: "NARA · Grupo de Administração da UFMA",
        stack: [
            "Next.js",
            "FastAPI",
            "PostgreSQL",
            "Python"
        ],
        url: "https://financasemfoco.nucleonara.tech",
        parceiro: "Grupo de Administração da UFMA",
        imagem: "projetos/financasemfoco.png",
        principal: true
    },
    {
        id: "vetaud",
        nome: "VETAUD",
        categoria: "Auditoria",
        status: "em-andamento",
        destaque: "BEM-ESTAR ANIMAL",
        descricao: "Sistema de auditoria de bem-estar animal que conecta médicos veterinários auditores e frigoríficos, com acesso por CRMV e verificação facial.",
        objetivo: "Organizar e dar rastreabilidade às auditorias de bem-estar animal, com perfis separados para auditores credenciados e frigoríficos.",
        vinculo: "NARA",
        stack: [
            "Next.js",
            "Spring Boot",
            "FastAPI",
            "Python",
            "PostgreSQL",
        ],
        imagem: "projetos/vetaud.png"
    },
    {
        id: "cenforp",
        nome: "Plataforma CENFORP",
        categoria: "Educação",
        status: "concluido",
        destaque: "ACOMPANHAMENTO ACADÊMICO",
        descricao: "Plataforma de acompanhamento acadêmico do CENFORP, com acesso por cadastro para alunos e equipe acompanharem atividades e resultados.",
        vinculo: "NARA · CENFORP",
        stack: [
            "Next.js",
            "Django",
            "PostgreSQL",
            "Python"
        ],
        parceiro: "CENFORP",
        imagem: "projetos/cenforp.png"
    },
    {
        id: "vizudata",
        nome: "VizuData: Decisões Inteligentes com Dados",
        categoria: "Inteligência artificial",
        status: "planejado",
        destaque: "PROTÓTIPO · TRL 3–4",
        descricao: "Plataforma inteligente que transforma arquivos Excel e CSV em dashboards, análises automatizadas e insights em linguagem natural para usuários sem formação técnica.",
        objetivo: "Democratizar o acesso à análise de dados para micro e pequenas empresas, instituições públicas, organizações do terceiro setor e empreendedores que não possuem equipes técnicas especializadas.",
        metodologia: "O usuário envia dados em formatos Excel ou CSV e seleciona análises descritivas, diagnósticas ou preditivas. O sistema processa os dados, gera gráficos, dashboards e indicadores e utiliza um agente de inteligência artificial para produzir interpretações e recomendações em linguagem natural.",
        resultados: "A proposta prevê uma interface acessível, exportação de relatórios em PDF, uso individual ou corporativo e integração futura com sistemas externos. A solução está em validação conceitual e desenvolvimento de protótipo, com evolução planejada para um MVP funcional.",
        vinculo: "Synapse Lab · Incubadora MARANDU",
        stack: [
            "Python",
            "Next.js",
            "Pandas",
            "NumPy",
            "Agentes de IA"
        ],
        equipe: [
            "Júlio César Costa da Silva",
            "Ana Elisa Oliveira Silva",
            "Bruno Raphael Andrade Santos",
            "Carlos Vinícius Rodrigues Amorim",
            "Luca Maia Marques"
        ],
        imagem: "projetos/vizudata.png",
        imagem_contida: true,
        principal: true
    },
    {
        id: "forno-ambar",
        nome: "Forno Âmbar: landing page de doceria",
        categoria: "Landing page",
        status: "demonstrativo",
        destaque: "DEMONSTRATIVO · VENDAS",
        descricao: "Vitrine de cookies artesanais para uma doceria fictícia, com troca de sabores no topo da página. Modelo de landing page para apresentar a clientes.",
        objetivo: "Mostrar a negócios de alimentação como uma landing page pode apresentar produtos e atrair clientes. Projeto conceitual do setor de vendas e pesquisa de mercado.",
        vinculo: "NARA · Vendas e pesquisa de mercado",
        stack: ["Next.js"],
        url: "https://doceria-for-leads.vercel.app/",
        imagem: "projetos/doceria.jpg"
    },
    {
        id: "brasa-burger",
        nome: "Brasa Burger: landing page de hamburgueria",
        categoria: "Landing page",
        status: "demonstrativo",
        destaque: "DEMONSTRATIVO · VENDAS",
        descricao: "Página de uma hamburgueria fictícia com cardápio, sacola de pedidos e hambúrguer que se monta camada por camada ao rolar a tela.",
        objetivo: "Mostrar a negócios de alimentação como uma landing page pode apresentar o cardápio e levar ao pedido. Projeto conceitual do setor de vendas e pesquisa de mercado.",
        vinculo: "NARA · Vendas e pesquisa de mercado",
        stack: ["Next.js"],
        url: "https://hamburgueria-for-leads.vercel.app/",
        imagem: "projetos/hamburgueria.jpg"
    }
]
