import fs from "fs"
import path from "path"
import { Podcast } from "../models/podcasts_model.js"

// Criando a Data

const path_data = path.join(__dirname, "../data/podcasts.json")

export const data_podcast = async (podcastName?: string): Promise<Podcast[]> =>{
    const rawdata = fs.readFileSync(path_data,"utf-8")
    let json_file = JSON.parse(rawdata)

    if(podcastName != null){
        json_file = json_file.filter((podcast: Podcast) => podcast.podcastName === podcastName)
    }

    return json_file
}