import type { MetadataRoute } from "next"
import { URL_DO_SITE } from "./lib/site"

/** Gera /robots.txt: libera a indexação e aponta para o sitemap. */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: `${URL_DO_SITE}/sitemap.xml`,
        host: URL_DO_SITE,
    }
}
