import { data_podcast } from "../data/podcasts_data"

// Criando a segunda Services
export const filter_list_episodes = async(podcastName: string | undefined) => {

    const query_string = podcastName?.split("?pod=")[1] || ""

    const data = await data_podcast(query_string)

    return data
}