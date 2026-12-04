import { createClient } from "@/lib/supabase/server";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // 1. Verify user session from Supabase
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  // 2. Retrieve URL and Filename parameters
  const urlString = request.nextUrl.searchParams.get("url");
  const filename = request.nextUrl.searchParams.get("filename") || "deliverable";

  if (!urlString) {
    return new NextResponse("Bad Request: Missing URL", { status: 400 });
  }

  try {
    const assetUrl = new URL(urlString);

    // 3. Security Check: Block requests to domains other than SmugMug (preventing SSRF)
    const hostname = assetUrl.hostname.toLowerCase();
    const isSmugMug = hostname === "smugmug.com" || hostname.endsWith(".smugmug.com");

    if (!isSmugMug) {
      return new NextResponse("Forbidden: Host not allowed", { status: 403 });
    }

    // 4. Fetch the asset from SmugMug
    const targetResponse = await fetch(assetUrl.toString());

    if (!targetResponse.ok) {
      return new NextResponse(`Failed to fetch source asset: ${targetResponse.statusText}`, {
        status: targetResponse.status,
      });
    }

    // 5. Build streaming response headers
    const responseHeaders = new Headers();

    // Map content type (e.g. image/jpeg, video/mp4)
    const contentType = targetResponse.headers.get("content-type");
    if (contentType) {
      responseHeaders.set("Content-Type", contentType);
    } else {
      // Fallback content type
      responseHeaders.set("Content-Type", "application/octet-stream");
    }

    // Force download by setting attachment disposition
    // Encode filename properly to support spaces and special characters
    const encodedFilename = encodeURIComponent(filename).replace(/['()]/g, escape);
    responseHeaders.set(
      "Content-Disposition",
      `attachment; filename="${filename}"; filename*=UTF-8''${encodedFilename}`
    );

    // Copy Content-Length if available
    const contentLength = targetResponse.headers.get("content-length");
    if (contentLength) {
      responseHeaders.set("Content-Length", contentLength);
    }

    // Stream the body directly to the client
    return new NextResponse(targetResponse.body, {
      status: 200,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Download proxy error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
