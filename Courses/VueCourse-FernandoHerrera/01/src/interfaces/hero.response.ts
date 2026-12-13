export interface HeroResponse {
    id:               number;
    name:             string;
    realName:         string;
    owner:            string;
    affiliation:      string;
    powers:           string[];
    weaknesses:       string[];
    equipment:        string[];
    baseOfOperations: string;
    firstAppearance:  FirstAppearance;
    image:            string;
    bio:              string;
}

export interface FirstAppearance {
    comic: string;
    year:  number;
}
