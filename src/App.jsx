import { useState } from 'react';
import './App.css'
import Saudacao from './componets/Saudacao';
// const name = 'Doss';
const logado = false;

function App() {
  const [nome, setNome] = useState('Doss');

  return (
    <>
      <h1>My App React</h1>
      {/* criando um hook de saudação */}
      <p className='paragrafo'>Utilizando Vite</p>

      <h3>Olá my name is {nome}</h3>

      <h2>Idade: {10 + 25}</h2>

      <Saudacao
        logado={logado} />


      <button onClick={
        () => {
          console.log('nome alterado!');
          setNome('Teste');
        }
      }>Mudar o Nome </button>

      <button onClick={ function() {
          setNome(nome === 'Doss' ? 'Doss' : 'Desmond');
      }}>Voltar Original</button>
    </>
  )
}

export default App
