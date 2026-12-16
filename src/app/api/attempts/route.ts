import { lessons } from "@/server/lessons";
import {
  completedLessons,
  masteredLessons,
  newAttemptId,
  saveAssessment,
} from "@/server/db";
import { gradeAssessment, validAnswers } from "@/server/grading";
import { isUuid, jsonError, readSmallJson } from "@/server/http";

export function GET(request: Request): Response {
  const learnerId = new URL(request.url).searchParams.get("learnerId");
  if (!isUuid(learnerId)) return jsonError("Invalid learner ID", 400);
  return Response.json(
    {
      completedLessonIds: completedLessons(learnerId),
      masteredLessonIds: masteredLessons(learnerId),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request): Promise<Response> {
  const body = await readSmallJson(request);
  if (
    !body ||
    !isUuid(body.learnerId) ||
    typeof body.lessonId !== "string" ||
    typeof body.answerId !== "string" ||
    typeof body.meaningId !== "string" ||
    typeof body.mathId !== "string"
  ) {
    return jsonError("Invalid request", 400);
  }
  const lesson = lessons.find((item) => item.id === body.lessonId);
  if (!lesson) return jsonError("Lesson not found", 404);
  const answers = {
    answerId: body.answerId,
    meaningId: body.meaningId,
    mathId: body.mathId,
  };
  if (!validAnswers(lesson, answers)) return jsonError("Invalid choice", 400);
  const assessment = gradeAssessment(lesson, answers, newAttemptId());
  saveAssessment({ learnerId: body.learnerId, lesson, ...answers, assessment });
  return Response.json(assessment, {
    status: 201,
    headers: { "Cache-Control": "no-store" },
  });
}
