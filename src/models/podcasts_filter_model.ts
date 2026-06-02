import { Podcast } from "./podcasts_model";

export interface Filter {
        "statusCode": number,
        "body": Podcast[],
        }