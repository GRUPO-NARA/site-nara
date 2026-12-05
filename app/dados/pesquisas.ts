import type { Trabalho } from "../lib/dados"

/**
 * Pesquisas do NARA.
 * status: planejada | em-andamento | concluida
 * etapa: revisao | coleta | tratamento | analise | escrita | submissao | publicada
 * resultados: lista de conquistas (prêmios, artigos). resultados_texto: resumo dos achados.
 */
export const pesquisas: Trabalho[] = [
    {
        id: "feminicidio",
        nome: "Feminicídio no Maranhão",
        categoria: "Segurança pública",
        status: "em-andamento",
        etapa: "analise",
        destaque: "ANÁLISE · 2026",
        descricao: "Análise de dados sobre feminicídio no Brasil e no Maranhão: compara as bases oficiais e cruza os casos com indicadores sociais e com a rede de proteção dos municípios.",
        objetivo: "Entender onde e por que os feminicídios acontecem no Maranhão, reunindo as bases oficiais, comparando os números entre elas e relacionando os casos com indicadores sociais e com os serviços de proteção existentes em cada município.",
        metodologia: "As bases do Sinesp, do Anuário e do Retrato do FBSP, do painel do MPMA e do SIM/DataSUS foram baixadas por scripts reproduzíveis em Python, comparadas entre si e cruzadas com indicadores socioeconômicos e com a MUNIC 2023 (delegacia da mulher, casa-abrigo e centro de referência).",
        resultados_texto: "As bases oficiais não batem: o total de feminicídios de 2024 tem quatro versões (de 1.400 a 1.504). Cidades pequenas e municípios com menor escolaridade feminina têm taxas maiores, e nos lugares mais pobres uma parte menor das mortes de mulheres é registrada como feminicídio, o que faz o número oficial subestimar o problema onde ele é maior.",
        vinculo: "UEMA · LEA · NARA",
        fontes: [
            "Sinesp",
            "FBSP",
            "Painel do MPMA",
            "SIM/DataSUS",
            "MUNIC 2023"
        ],
        stack: [
            "Python",
            "Pandas",
            "Streamlit"
        ],
        repositorio: "analise-de-dados-sobre-feminicidio",
        url: "https://analise-de-dados-sobre-feminicidio.vercel.app/"
    },
    {
        id: "analfabetismo",
        nome: "Analfabetismo nos Municípios do Maranhão",
        categoria: "Análise de dados",
        status: "concluida",
        etapa: "publicada",
        destaque: "SEAD UFMA · 2025",
        descricao: "Estudo dos indicadores de analfabetismo entre 1991 e 2022, com visualizações comparativas e dashboard interativo para identificar padrões e diferenças regionais.",
        objetivo: "Analisar a evolução das taxas de analfabetismo nos municípios maranhenses e organizar os dados de forma que pesquisadores e gestores possam reconhecer tendências regionais e apoiar a formulação de políticas educacionais.",
        metodologia: "Os dados da plataforma IPEADATA foram limpos, organizados e processados em Python com Pandas. Matplotlib e Seaborn foram utilizados nas análises estatísticas e visualizações, enquanto o Streamlit permitiu disponibilizar os resultados em um dashboard interativo.",
        resultados: [
            "Premiação de destaque na XVIII Semana de Administração da UFMA (SEAD 2025)"
        ],
        resultados_texto: "O estudo evidenciou a redução do analfabetismo no período analisado, além de diferenças relevantes entre municípios. O tratamento dos dados e as visualizações formaram uma base consistente para novas análises e para o acompanhamento de indicadores sociais.",
        vinculo: "UEMA · Trabalho apresentado na 18ª Semana Acadêmica de Administração da UFMA",
        periodo: "1991–2022",
        fontes: [
            "IPEADATA"
        ],
        stack: [
            "Python",
            "Pandas",
            "Matplotlib",
            "Seaborn",
            "Streamlit"
        ],
        equipe: [
            "Júlio César Costa da Silva",
            "Ana Elisa Oliveira Silva",
            "Bruno Raphael Andrade Santos",
            "Carlos Vinícius Rodrigues Amorim",
            "Samyra de Araujo Lobo Silva"
        ],
        imagem: "projetos/sead.jpeg"
    }
]
