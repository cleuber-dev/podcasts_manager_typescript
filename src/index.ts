import * as http from 'node:http'

// Criando o Server
const server = http.createServer(
    (req: http.IncomingMessage, res: http.ServerResponse) =>{

    })

// Criando a Port
const port = process.env.PORT

server.listen(port, () =>{
    console.log(`Servidor iniciado na porta ${port}`)
})