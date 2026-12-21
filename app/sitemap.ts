import type { MetadataRoute } from "next"
import { URL_DO_SITE } from "./lib/site"

/** Gera /sitemap.xml. O site tem uma página só; a data é a do último build (deploy). */
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: `${URL_DO_SITE}/`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
    ]
}
