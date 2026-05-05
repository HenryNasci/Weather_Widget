import { useContext } from 'react'
import my_photo from './assets/my_photo.png'
import './About.css'

function About() {


  return (
    <main className="about-main">
      <h1>About me</h1>
      <h2>Henrique Nascimento</h2>
      <img src={my_photo} alt="Photo of me" className="about-photo" />
      <p>
        Olá, o meu nome é Henrique Nascimento, tenho 23 anos e atualmente frequento o primeiro ano do mestrado em Engenharia Informática na Faculdade de Ciências da Universidade de Lisboa.
      </p>
      <p>
        Para além dos meus estudos, faço desporto regularmente, nomeadamente ginásio, futsal e padel. Gosto de me manter ativo e do convivo entre amigos, e o desporto é uma ótima forma de o fazer.
      </p>
    </main>
  )
}

export default About
