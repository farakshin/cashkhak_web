import release from "../../data/android.json";

export function GET() {
  return new Response(JSON.stringify(release), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
