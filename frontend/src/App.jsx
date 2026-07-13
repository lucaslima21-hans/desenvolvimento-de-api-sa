import { useEffect, useState } from 'react'
import EquipamentoComponent from './components/equipamento'


function App() {
  const [equipamentos, setEquipamentos] = useState([])

  async function loadEquipamentos() {
    try {
      const res = await fetch ("http://localsost:3000/equipamentos")
      const data = await res.json()
       setEquipamentos(data);
     console.log(data);

    } catch (error) {
      console.error(error);
    }
  }

useEffect(() => {
  loadEquipamentos
}, [])

  return (
    <div>
      <main>
        {Equipamentos.map((Equipamento) => {
          <Equipamentos data={Equipamento}/>
        })}
      </main>

    </div>
      
    
  )
}

export default App
