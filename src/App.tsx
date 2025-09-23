import Projetos from './containers/Projetos'
import Sidebar from './containers/sidebar'
import Sobre from './containers/Sobre'
import GlobalStyle, { Container } from './styles'

function App() {
  return (
    <div className="App">
      <GlobalStyle />
      <Container>
        <Sidebar />
        <main>
          <Sobre />
          <Projetos />
        </main>
      </Container>
    </div>
  )
}
export default App
