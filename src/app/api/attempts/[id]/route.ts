import { lessons } from "@/server/lessons";
import { saveTransfer } from "@/server/db";
import { isUuid, jsonError, readSmallJson } from "@/server/http";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
): Promise<Response> {
  const { id } = await params;
  const body = await readSmallJson(request);
  if (
    !isUuid(id) ||
    !body ||
    !isUuid(body.learnerId) ||
    typeof body.lessonId !== "string" ||
    typeof body.choiceId !== "string"
  ) {
    return jsonError("Invalid request", 400);
  }
  const lesson = lessons.find((item) => item.id === body.lessonId);
  if (!lesson) return jsonError("Lesson not found", 404);
  if (!lesson.transfer.answers.some((choice) => choice.id === body.choiceId)) {
    return jsonError("Invalid choice", 400);
  }
  const result = saveTransfer({
    attemptId: id,
    learnerId: body.learnerId,
    lesson,
    choiceId: body.choiceId,
  });
  if (!result) return jsonError("Attempt not found", 404);
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
