import Header from "./componentes/header"
import Hero from "./componentes/hero"
import Parceiros from "./componentes/parceiros"
import Sobre from "./componentes/sobre"
import Importancia from "./componentes/importancia"
import Projetos from "./componentes/projetos"
import Pesquisas from "./componentes/pesquisas"
import Formacao from "./componentes/formacao"
import Equipe from "./componentes/equipe"
import Contato from "./componentes/contato"
import Footer from "./componentes/footer"
import Efeitos from "./componentes/efeitos"
import { dados } from "./lib/dados"

export default function Nara() {
    const { laboratorio, membros, projetos, pesquisas } = dados

    const pesquisaAtiva = pesquisas.find((p) => p.status === "em-andamento")
    const novidade = pesquisaAtiva ? { rotulo: `Pesquisa: ${pesquisaAtiva.nome}`, href: "#pesquisas" } : undefined

    return (
        <>
            <Header github={laboratorio.links.github ?? "https://github.com/GRUPO-NARA"} />
            <main>
                <Hero sigla={laboratorio.sigla} nome={laboratorio.nome} cidade={laboratorio.cidade} novidade={novidade} />
                <Parceiros />
                <Sobre
                    laboratorio={laboratorio}
                    membrosAtivos={membros.length}
                    totalProjetos={projetos.length}
                    totalPesquisas={pesquisas.length}
                />
                <Importancia />
                <Projetos itens={projetos} />
                <Pesquisas itens={pesquisas} linkTemplate={`${laboratorio.links.github ?? "https://github.com/GRUPO-NARA"}/template-pesquisa`} />
                <Formacao />
                <Equipe sigla={laboratorio.sigla} membros={membros} />
                <Contato email={laboratorio.email} laboratorio={laboratorio.laboratorio} cidade={laboratorio.cidade} />
            </main>
            <Footer laboratorio={laboratorio} projetos={projetos} />
            <Efeitos />
        </>
    )
}
