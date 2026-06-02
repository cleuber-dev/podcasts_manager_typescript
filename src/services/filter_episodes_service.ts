import { data_podcast } from "../data/podcasts_data"
import { Filter } from "../models/podcasts_filter_model"
import { StatusCode } from "../utilities/podcasts_status_code"

// Criando a segunda Services
export const filter_list_episodes = async(podcastName: string | undefined):Promise<Filter> => {

    let response_format: Filter = {
        statusCode: 0,
        body: []
    }

    const query_string = podcastName?.split("?pod=")[1] || ""
    const data = await data_podcast(query_string)



    if(data.length !== 0){
        response_format.statusCode = StatusCode.OK
    }
    else{
        response_format.statusCode = StatusCode.NO_CONTENT
    }

    response_format.body = data

    return response_format
}