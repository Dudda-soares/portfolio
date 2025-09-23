import Paragrafo from '../Paragrafo'
import { Titulo } from '../Title/styles'
import { Card, LinkBotao } from './style'

const Projeto = () => (
  <Card>
    <Titulo> Lista de Tarefas </Titulo>
    <Paragrafo tipo={'secundario'}>Lista de tarefas feita com vue.js</Paragrafo>
    <LinkBotao>Ver mais</LinkBotao>
  </Card>
)

export default Projeto
