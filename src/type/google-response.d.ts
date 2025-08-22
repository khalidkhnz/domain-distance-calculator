
export interface GoogleSearchResponse {
    items: {
        displayLink: string
        formattedUrl: string
        title: string
        pagemap: {
            cse_image?:[{src?:string}]
            cse_thumbnail?:[{src?:string}]
            metatags?:[{"og:image"?:string, "twitter:image": string}]
        }
    }[],
}

export interface DnsLookUpResponse {
    hostname: string,
    records: {
        A: {
                address: string
                ttl: number
            }[];
        CNAME: {
                address: string
            }[]
    }
}

export interface LookupResponse {
    country: string
    countryCode: string
    region: string
    regionName: string
    city: string
    zip: string
    lat: number
    lon: number
    timezone: string
}