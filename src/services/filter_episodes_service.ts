import { data_podcast } from "../data/podcasts_data"

// Criando a segunda Services
export const filter_list_episodes = async(podcastName: string) => {
    const data = await data_podcast(podcastName)

    return data
}