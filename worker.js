// Sky & Signal – read-only Vermittlungsdienst nur für LOWW
const API = "https://aviationweather.gov/api/data/";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, max-age=60"
};
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, {headers:CORS});
    if (request.method !== "GET") return new Response("Method not allowed", {status:405, headers:CORS});
    const kind = url.pathname.split("/").filter(Boolean).join("/");
    if (kind !== "metar" && kind !== "taf") return new Response("Not found", {status:404, headers:CORS});
    try {
      const result = await fetch(API + kind + "?ids=LOWW&format=raw", {headers:{"Accept":"text/plain"}});
      return new Response(await result.text(), {
        status: result.status,
        headers: {...CORS, "Content-Type":"text/plain; charset=utf-8"}
      });
    } catch (error) {
      return new Response("Upstream unavailable", {status:502, headers:CORS});
    }
  }
};
