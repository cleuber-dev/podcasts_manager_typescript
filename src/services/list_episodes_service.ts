import { data_podcast } from "../data/podcasts_data.js"

// Criando a Services
export const service_list_episodes = async () => {
    const data = await data_podcast()
    
    return data
}