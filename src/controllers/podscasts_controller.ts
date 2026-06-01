import { IncomingMessage, ServerResponse } from "node:http";
import {service_list_episodes} from '../services/list_episodes_service.js'
import { filter_list_episodes } from "../services/filter_episodes_service.js";
import { StatusCode } from "../utilities/podcasts_status_code.js";


// Criando o Controller
export const list_episodes = async (req: IncomingMessage, res: ServerResponse) =>{

    const content = await service_list_episodes()

    res.writeHead(StatusCode.OK, {"Content-Type":"application/json"})
    res.end (JSON.stringify(content))
}

export const filter_episodes = async (req: IncomingMessage, res: ServerResponse) =>{

    const content = await filter_list_episodes(req.url)

    res.writeHead(StatusCode.OK, {"Content-Type":"application/json"})
    res.end (JSON.stringify(content))
}