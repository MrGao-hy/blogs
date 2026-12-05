declare namespace API {
    interface IGeoJson {
        type: string
        features: IFeature[]
    }

    interface IFeature {
        type: string
        properties: IProperties
        geometry: IGeometry
    }

    interface IProperties {
        name: string
        acroutes?: string[]
        adcode: number
        center: number[]
        centroid?: number[]
        childrenNum?: number
        level: string
        parent?: { adcode: number }
        subFeatureIndex?: number
    }

    interface IGeometry {
        type: string
        coordinates: number[][][]
    }

    interface INpmPoint {
        downloads: number
        end: string
        package: string
        start: string
    }

    interface IGitHubUser {
        login: string
        public_repos: number
        followers: number
    }

    interface IGitHubRepo {
        stargazers_count: number
        fork: boolean
    }
}
