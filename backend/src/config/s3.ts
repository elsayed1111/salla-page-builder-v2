interface S3Config {
  endpoint: string;
  accessKey: string;
  secretKey: string;
  bucket: string;
  region: string;
  useSSL: boolean;
  publicUrl: string;
}

const s3Config: S3Config = {
  endpoint: process.env.S3_ENDPOINT || "http://localhost:9000",
  accessKey: process.env.S3_ACCESS_KEY || "minioadmin",
  secretKey: process.env.S3_SECRET_KEY || "minioadmin",
  bucket: process.env.S3_BUCKET || "salla-page-builder",
  region: process.env.S3_REGION || "us-east-1",
  useSSL: process.env.S3_USE_SSL === "true",
  publicUrl: process.env.S3_PUBLIC_URL || "http://localhost:9000",
};

export default s3Config;
