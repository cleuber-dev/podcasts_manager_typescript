import * as http from 'node:http'
import {list_episodes} from './controllers/podscasts_controller.js'

// Criando o Server
const server = http.createServer(
    async (req: http.IncomingMessage, res: http.ServerResponse) =>{
        if(req.method === 'GET'){
            await list_episodes(req,res)
        }
    })

// Criando a Port
const port = process.env.PORT

server.listen(port, () =>{
    console.log(`Servidor iniciado na porta ${port}`)
})