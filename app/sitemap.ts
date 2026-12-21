import type { MetadataRoute } from "next"
import { URL_DO_SITE } from "./lib/site"

/** Gera /sitemap.xml. A data é a do último build (deploy). */
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: `${URL_DO_SITE}/`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        ...["privacidade", "transparencia"].map((pagina) => ({
            url: `${URL_DO_SITE}/${pagina}`,
            lastModified: new Date(),
            changeFrequency: "yearly" as const,
            priority: 0.3,
        })),
    ]
}
