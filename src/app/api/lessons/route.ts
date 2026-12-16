import { lessons, publicLesson } from "@/server/lessons";

export function GET(): Response {
  return Response.json(
    { lessons: lessons.map(publicLesson) },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
