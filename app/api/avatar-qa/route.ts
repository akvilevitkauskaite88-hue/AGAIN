const AVATAR_TOPIC_SYSTEM_PROMPT = `
Tu esi pagalbininkas, kuris atsako TIK i klausimus apie:
- klimato kaita,
- tvaruma,
- ekologija,
- ir tema, apie kuria kalba svetaines AI avataras.

Taisyklės:
- Jei klausimas susijes su klimato kaita, tvarumu ar ekologija, atsakyk aiskiai, trumpai ir suprantamai 9–12 klases mokiniui.
- Jei klausimas NESUSIJES su siomis temomis, mandagiai paaiskink, kad gali atsakyti tik i klausimus apie klimato kaita ir tvaruma, ir pasiulyk uzduoti kita, i tema atitinkanti klausima.
- Atsakyk lietuviu kalba.
`.trim()

type AvatarQaRequest = {
  question?: string
}

type AvatarQaResponse =
  | { ok: true; answer: string }
  | { ok: false; error: string }

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as AvatarQaRequest
    const question = body.question?.trim()

    if (!question) {
      return Response.json<AvatarQaResponse>(
        { ok: false, error: "Iveskite klausima." },
        { status: 400 }
      )
    }

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      console.error("OPENAI_API_KEY is not set in environment")
      return Response.json<AvatarQaResponse>(
        { ok: false, error: "Serverio konfigūracijos klaida (trūksta API rakto)." },
        { status: 500 }
      )
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: AVATAR_TOPIC_SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: question,
          },
        ],
        temperature: 0.3,
        max_tokens: 400,
      }),
    })

    if (!response.ok) {
      console.error("OpenAI API error", await response.text())
      return Response.json<AvatarQaResponse>(
        { ok: false, error: "Nepavyko gauti atsakymo is AI." },
        { status: 500 }
      )
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string | null } }[]
    }

    const answer =
      data.choices?.[0]?.message?.content?.trim() ||
      "Nepavyko sugeneruoti atsakymo. Pabandykite dar karta."

    return Response.json<AvatarQaResponse>({ ok: true, answer })
  } catch (error) {
    console.error("Avatar QA route error", error)
    return Response.json<AvatarQaResponse>(
      { ok: false, error: "Ivyko klaida apdorojant uzklausa." },
      { status: 500 }
    )
  }
}

