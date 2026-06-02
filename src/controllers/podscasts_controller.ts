import { IncomingMessage, ServerResponse } from "node:http";
import {service_list_episodes} from '../services/list_episodes_service.js'
import { filter_list_episodes } from "../services/filter_episodes_service.js";
import { Filter } from "../models/podcasts_filter_model.js";


// Criando o Controller
export const list_episodes = async (req: IncomingMessage, res: ServerResponse) =>{

    const content:Filter = await service_list_episodes()

    res.writeHead(content.statusCode, {"Content-Type":"application/json"})
    res.end (JSON.stringify(content.body))
}

export const filter_episodes = async (req: IncomingMessage, res: ServerResponse) =>{

    const content:Filter = await filter_list_episodes(req.url)

    res.writeHead(content.statusCode, {"Content-Type":"application/json"})
    res.end (JSON.stringify(content.body))
}