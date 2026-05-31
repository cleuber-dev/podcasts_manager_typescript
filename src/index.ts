import * as http from 'node:http'
import {filter_episodes, list_episodes} from './controllers/podscasts_controller.js'

// Criando o Server
const server = http.createServer(
    async (req: http.IncomingMessage, res: http.ServerResponse) =>{

        const [base_url, querey_string] = req.url?.split("?") ?? ["", ""]

        if(req.method === 'GET' && base_url === "/api/list"){
            await list_episodes(req,res)
        }

        if(req.method === 'GET' && base_url === "/api/episode"){
            await filter_episodes(req, res)
        }

    })

// Criando a Port
const port = process.env.PORT

server.listen(port, () =>{
    console.log(`Servidor iniciado na porta ${port}`)
})