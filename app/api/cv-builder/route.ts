import { generateText, Output } from "ai"
import { z } from "zod"

export const maxDuration = 30

const cvSchema = z.object({
  summary: z
    .string()
    .describe("A compelling 2-3 sentence professional summary written in first person, tailored to the target role."),
  experienceBullets: z
    .array(z.string())
    .describe("4-6 achievement-focused resume bullet points using strong action verbs and quantified impact where possible."),
  skills: z
    .array(z.string())
    .describe("8-12 relevant hard and soft skills for the target role."),
  coverLetter: z
    .string()
    .describe("A concise, professional cover letter (3 short paragraphs) tailored to the target role and the candidate's background."),
})

export async function POST(req: Request) {
  const body = await req.json()
  const {
    fullName,
    targetRole,
    yearsExperience,
    currentRole,
    keySkills,
    achievements,
  } = body ?? {}

  if (!fullName || !targetRole) {
    return Response.json(
      { error: "fullName and targetRole are required." },
      { status: 400 },
    )
  }

  try {
    const { experimental_output } = await generateText({
      model: "openai/gpt-5.4-mini",
      system:
        "You are an expert career coach and professional CV writer for the Zimbabwean and broader African job market. " +
        "You write clear, ATS-optimised, achievement-driven resume content. Avoid clichés and generic filler. " +
        "Keep language professional and concise.",
      prompt:
        `Create tailored CV content for the following candidate.\n\n` +
        `Full name: ${fullName}\n` +
        `Target role: ${targetRole}\n` +
        `Current/most recent role: ${currentRole || "Not provided"}\n` +
        `Years of experience: ${yearsExperience || "Not provided"}\n` +
        `Key skills: ${keySkills || "Not provided"}\n` +
        `Notable achievements / responsibilities: ${achievements || "Not provided"}\n\n` +
        `Tailor everything specifically to the target role.`,
      experimental_output: Output.object({ schema: cvSchema }),
    })

    return Response.json(experimental_output)
  } catch (err) {
    console.log("[v0] CV builder error:", (err as Error).message)
    return Response.json(
      { error: "Failed to generate CV content. Please try again." },
      { status: 500 },
    )
  }
}
