import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { RESUME_LOCAL_FILENAME, portfolioConfig } from "@/config/portfolio";

const RESUME_FILE_PATH = path.join(
  process.cwd(),
  "public",
  "resume",
  RESUME_LOCAL_FILENAME
);

async function localResumeExists(): Promise<boolean> {
  try {
    const stat = await fs.stat(RESUME_FILE_PATH);
    return stat.isFile() && stat.size > 0;
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const checkOnly = searchParams.get("check") === "1";
  const externalUrl = portfolioConfig.contact.resumeExternalUrl;

  if (externalUrl) {
    if (checkOnly) {
      return NextResponse.json({ available: true, mode: "external" });
    }
    return NextResponse.redirect(externalUrl);
  }

  const exists = await localResumeExists();

  if (checkOnly) {
    return NextResponse.json(
      { available: exists, mode: "local" },
      { status: exists ? 200 : 404 }
    );
  }

  if (!exists) {
    return NextResponse.json(
      {
        available: false,
        error: `Resume PDF not found at public/resume/${RESUME_LOCAL_FILENAME}.`,
      },
      { status: 404 }
    );
  }

  const fileBuffer = await fs.readFile(RESUME_FILE_PATH);

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${RESUME_LOCAL_FILENAME}"`,
      "Cache-Control": "no-store",
    },
  });
}
