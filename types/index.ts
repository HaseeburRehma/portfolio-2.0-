export type Next_Page_Url = string;
// UrlObject;
// | __next_route_internal_types__.StaticRoutes
// | __next_route_internal_types__.DynamicRoutes;

// Measured results: a table, what to learn from it, and how it was measured.
export interface IResults {
    title: string;
    caption: string;
    columns: [string, string, string];
    rows: [string, string, string][];
    lessons: string[];
    method: string;
}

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
    searchTitle?: string; // page title for search results, when the project answers a question
    results?: IResults;
    line: string; // one short line for the project card
    category?: string;
    liveUrl?: string;
    sourceCode?: string;
}
