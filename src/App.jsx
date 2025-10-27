/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import PostList from './components/PostList';


function App() {
  // const [nombre, setNombre] = useState('Nelson');
  const [pesos, setPesos] = useState('');
  const [dolares,setDolares] = useState('')


    const handleConvertir = () => {
        setDolares(pesos/1500);
    }

  
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <PostList/>
    {/* <input type="number" placeholder='Ingrese valor en pesos' onChange={(e)=> setPesos(e.target.value)} />

    <button onClick={handleConvertir}>Convertir</button>

    <h1>{dolares}</h1> */}

    </div>
  );
}

export default App;