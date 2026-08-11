import { NextResponse } from "next/server";
import { z } from "zod";

const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Please share a few details (at least 10 characters)"),
});

export async function POST(req: Request) {
  let body: unknown = {};
  try {
    body = await req.json();
  } catch {
    // invalid JSON body — validation below will fail gracefully
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Please check the form and try again.",
        errors: parsed.error.issues,
      },
      { status: 400 },
    );
  }

  console.log(
    "quote-request",
    JSON.stringify({
      ...parsed.data,
      email: parsed.data.email.toLowerCase(),
    }),
  );

  return NextResponse.json({
    success: true,
    message: "Thank you — we will be in touch within one business day.",
  });
}
