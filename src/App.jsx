import './App.css'

const name = 'Doss';
const logado = true;

function App() {

  return (
    <>
      <h1>My App React</h1>
      <p className='paragrafo'>Utilizando Vite</p>

      <h3>Olá my name is {name}</h3>

      <h2>Idade: {10+25}</h2>

      {logado ? <p>Usuário logado</p> : <p>Faça login para acessar o conteúdo</p>}
    </>
  )
}

export default App
