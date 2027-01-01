export type Next_Page_Url = string;
// UrlObject;
// | __next_route_internal_types__.StaticRoutes
// | __next_route_internal_types__.DynamicRoutes;

export interface IProject {
    title: string;
    year: number;
    description: string;
    role: string;
    techStack: string[];
    thumbnail: string;
    longThumbnail: string;
    frames: number; // height of longThumbnail, in 1440 x 900 screens
    images: string[];
    slug: string;
    tone: [string, string]; // card colour, taken from the project's own design, and the text on it
    line: string; // one short line for the project card
    category?: string;
    liveUrl?: string;
    sourceCode?: string;
}
