import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { equipamentoRouter } from './routes/equipamento.route.js'
const app = express()

const port = process.env.API_PORT

app.use(cors())

app.get('/', (req, res) => {
    return res.send('API Funcionando')
})

app.use('/equipamentos', equipamentoRouter)


app.listen(port, () => {
    console.log(`API rodando em http://localhost:${port}`);
})