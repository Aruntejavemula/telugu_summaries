import { env } from "@/config/env";

type PresignResponse = {
  uploadUrl: string;
  publicUrl: string;
};

/**
 * R2 uploads go through a Cloudflare Worker that returns presigned URLs.
 * The mobile app never holds R2 credentials.
 */
export async function getR2UploadUrl(
  filename: string,
  contentType: string,
): Promise<PresignResponse | null> {
  if (!env.r2WorkerUrl) {
    return null;
  }

  const response = await fetch(`${env.r2WorkerUrl}/presign`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filename, contentType }),
  });

  if (!response.ok) {
    throw new Error(`Failed to get R2 upload URL: ${response.status}`);
  }

  return (await response.json()) as PresignResponse;
}

export async function uploadToR2(
  localUri: string,
  filename: string,
  contentType: string,
): Promise<string | null> {
  const presign = await getR2UploadUrl(filename, contentType);
  if (!presign) {
    return null;
  }

  const fileResponse = await fetch(localUri);
  const blob = await fileResponse.blob();

  const uploadResponse = await fetch(presign.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    body: blob,
  });

  if (!uploadResponse.ok) {
    throw new Error(`R2 upload failed: ${uploadResponse.status}`);
  }

  return presign.publicUrl;
}
