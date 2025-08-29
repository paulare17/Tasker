import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home({children, title="Hola klk", subtitol="blabla"}) {
    
  return (
    <div>
      <Header titulo={title} subtitle={subtitol}/>
      <main className='container'>
      {children}
      </main>
      <Footer/>
    </div>
  )
}
