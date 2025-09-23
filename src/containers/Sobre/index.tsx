import Paragrafo from '../../components/Paragrafo'
import Title from '../../components/Title'
import { GitHubSecao } from './style'

const Sobre = () => (
  <section>
    <Title fontSize={16}>Sobre</Title>
    <Paragrafo tipo="secundario">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo non minus
      reiciendis vero sapiente et. Repellendus sit corporis minus iure. Fugiat
      vero mollitia temporibus delectus sit adipisci laborum itaque deleniti.
    </Paragrafo>
    <GitHubSecao>
      <img
        src="https://github-readme-stats.vercel.app/api?username=dudda-soares&show_icons=true&theme=dracula"
        alt="GitHub Stats"
      />
      <img
        src="https://github-readme-stats.vercel.app/api/top-langs/?username=dudda-soares&layout=donut&theme=dracula"
        alt="Top Langs"
      />
    </GitHubSecao>
  </section>
)

export default Sobre
