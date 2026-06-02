import { data_podcast } from "../data/podcasts_data.js"
import { Filter } from "../models/podcasts_filter_model.js"
import { StatusCode } from "../utilities/podcasts_status_code.js"

// Criando a Services
export const service_list_episodes = async ():Promise<Filter> => {

    let response_format: Filter = {
            statusCode: 0,
            body: []
        }

    const data = await data_podcast()

    if(data.length !== 0){
            response_format.statusCode = StatusCode.OK
        }
        else{
            response_format.statusCode = StatusCode.NO_CONTENT
        }

        response_format.body = data
    
    return response_format
}