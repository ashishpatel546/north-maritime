import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({
  region: process.env.AWS_S3_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.AWS_S3_BUCKET!;

/** Presigned URL for uploading a file directly from the browser */
export async function getUploadPresignedUrl(key: string, contentType: string) {
  const command = new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType });
  return getSignedUrl(s3Client, command, { expiresIn: 300 });
}

/** Presigned URL for reading (downloading) a private S3 object */
export async function getPresignedGetUrl(key: string, expiresIn = 3600) {
  const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
  return getSignedUrl(s3Client, command, { expiresIn });
}

/**
 * Presigned URL that forces a browser "Save As" download with the given
 * filename, regardless of the file's mime type. Short-lived on purpose —
 * it's generated fresh on every download click, not cached alongside the
 * (long-lived cached) file listing.
 */
export async function getPresignedDownloadUrl(
  key: string,
  filename: string,
  expiresIn = 120
) {
  const safeName = filename.replace(/"/g, "'");
  const command = new GetObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ResponseContentDisposition: `attachment; filename="${safeName}"`,
  });
  return getSignedUrl(s3Client, command, { expiresIn });
}

/** Delete a single object from S3. Safe to call on a key that doesn't exist. */
export async function deleteS3Object(key: string): Promise<void> {
  await s3Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
}

/** Fetch a JSON file from a private S3 bucket using the SDK */
export async function getJsonFromS3<T>(key: string): Promise<T | null> {
  try {
    const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
    const response = await s3Client.send(command);
    const body = await response.Body?.transformToString();
    if (!body) return null;
    return JSON.parse(body) as T;
  } catch (error: any) {
    const is404 =
      error.name === 'NoSuchKey' || error.$metadata?.httpStatusCode === 404;
    if (!is404) console.error(`[S3] getJson error (${key}):`, error);
    return null;
  }
}

/** Upload a JSON object to S3 */
export async function putJsonToS3(key: string, data: unknown): Promise<void> {
  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: JSON.stringify(data, null, 2),
      ContentType: 'application/json',
    })
  );
}

/** Get raw string content from S3 (e.g. CSV) */
export async function getRawFromS3(key: string): Promise<string | null> {
  try {
    const response = await s3Client.send(
      new GetObjectCommand({ Bucket: BUCKET, Key: key })
    );
    return (await response.Body?.transformToString()) ?? null;
  } catch (error: any) {
    const is404 =
      error.name === 'NoSuchKey' || error.$metadata?.httpStatusCode === 404;
    if (!is404) throw error;
    return null;
  }
}

/** Append a row to a CSV file in S3. Creates file with headers if not found. */
export async function appendCsvRow(
  key: string,
  row: Record<string, string>
): Promise<void> {
  const headers = Object.keys(row);
  let existing = await getRawFromS3(key);

  if (existing === null) {
    existing = headers.join(',') + '\n';
  }

  const escape = (val: string) => {
    const s = (val || '').replace(/"/g, '""');
    return s.includes(',') || s.includes('\n') || s.includes('"') ? `"${s}"` : s;
  };

  const newRow = headers.map((h) => escape(row[h] ?? '')).join(',');
  const updated = existing + newRow + '\n';

  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: updated,
      ContentType: 'text/csv',
    })
  );
}

/** List S3 object keys under a given prefix */
export async function listS3Objects(prefix: string): Promise<string[]> {
  const response = await s3Client.send(
    new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix })
  );
  return (response.Contents ?? []).map((obj) => obj.Key!).filter(Boolean);
}
