/**
 * Verificação de saúde do site: GET /api/health
 *
 * Usada pelo HEALTHCHECK do Dockerfile (e, portanto, pelo Coolify) para saber se o
 * servidor está de pé. Responde 200 com um JSON curto e nunca é guardada em cache.
 */

export const dynamic = "force-dynamic"

export function GET() {
    return Response.json(
        { status: "ok", uptime: Math.round(process.uptime()) },
        { headers: { "Cache-Control": "no-store" } },
    )
}
