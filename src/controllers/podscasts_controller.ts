import { IncomingMessage, ServerResponse } from "node:http";


// Criando o Controller
export const list_episodes = async (req: IncomingMessage, res: ServerResponse) =>{
    res.writeHead(200, {"Content-Type":"application/json"})
    res.end({
        name: "cleuber"
    })
}