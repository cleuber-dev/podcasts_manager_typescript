import fs from "fs"
import path from "path"
import { Podcast } from "../models/podcasts_model.js"

// Criando a Data

const path_data = path.join(__dirname, "../data.podcasts.json")

export const data_podcast = async (): Promise<Podcast[]> =>{
    const rawdata = fs.readFileSync(path_data,"utf-8")
    const jason_file = JSON.parse(rawdata)

    return jason_file
}