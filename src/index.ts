import * as http from 'node:http'
import {filter_episodes, list_episodes} from './controllers/podscasts_controller.js'
import { Routes } from './routes/podcasts_route.js'
import { HttpMethod } from './utilities/podcasts_http_method.js'

// Criando o Server
const server = http.createServer(
    async (req: http.IncomingMessage, res: http.ServerResponse) =>{

        const [base_url, querey_string] = req.url?.split("?") ?? ["", ""]

        if(req.method === HttpMethod.GET && base_url === Routes.LIST){
            await list_episodes(req,res)
        }

        if(req.method === HttpMethod.GET && base_url === Routes.EPISODE){
            await filter_episodes(req, res)
        }

    })

// Criando a Port
const port = process.env.PORT

server.listen(port, () =>{
    console.log(`Servidor iniciado na porta ${port}`)
})