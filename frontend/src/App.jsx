import { useState, useEffect } from 'react'
import EquipamentosComponent from './components/equipamentos'
import FormEquipamentos from './components/NovaEquipanto'


function App() {
  const [equipamentos, setEquipamentos] = useState([])

  async function loadEquipamentos() {
    try {
      const res = await fetch("http://localhost:3000/equipamentos")
      const data = await res.json()
      setEquipamentos(data)
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadEquipamentos()
  }, [])

  return (
    <div>
      <FormEquipamentos />
      <main>
        {equipamentos.length > 0 ? (equipamentos.map((equipamento) => (
          <equipamentosComponent key={equipamento.id} data={equipamento} />
        ))) : <div>Loading....</div>}
      </main>
     </div>
  )
}

export default App

