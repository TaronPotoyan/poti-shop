import { Readable } from 'node:stream';
import { randomUUID } from 'node:crypto';
import { ConfigService } from '@nestjs/config';
import { S3_CLIENT } from './storage.constants';
import {
  Inject,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
  HeadBucketCommand,
  CreateBucketCommand,
  DeleteObjectCommand,
  PutBucketPolicyCommand,
} from '@aws-sdk/client-s3';

export interface StoredFile {
  key: string;
  url: string;
  contentType: string;
  size: number;
}

export interface FileStream {
  body: Readable;
  contentType: string;
  size?: number;
}

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};

@Injectable()
export class StorageService implements OnModuleInit {
  private readonly logger = new Logger(StorageService.name);
  readonly bucket: string;
  private readonly publicUrl: string;

  constructor(
    @Inject(S3_CLIENT) private readonly s3: S3Client,
    config: ConfigService,
  ) {
    this.bucket = config.getOrThrow<string>('S3_BUCKET');
    const base =
      config.get<string>('S3_PUBLIC_URL') ??
      config.getOrThrow<string>('S3_ENDPOINT');
    this.publicUrl = `${base.replace(/\/$/, '')}/${this.bucket}`;
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.s3.send(new HeadBucketCommand({ Bucket: this.bucket }));
    } catch {
      await this.s3.send(new CreateBucketCommand({ Bucket: this.bucket }));
      this.logger.log(`Created bucket "${this.bucket}"`);
      await this.makePublic();
    }
  }

  private async makePublic(): Promise<void> {
    try {
      await this.s3.send(
        new PutBucketPolicyCommand({
          Bucket: this.bucket,
          Policy: JSON.stringify({
            Version: '2012-10-17',
            Statement: [
              {
                Effect: 'Allow',
                Principal: '*',
                Action: ['s3:GetObject'],
                Resource: [`arn:aws:s3:::${this.bucket}/*`],
              },
            ],
          }),
        }),
      );
    } catch (error) {
      this.logger.warn(
        `Could not set a public-read policy on "${this.bucket}": ${(error as Error).message}`,
      );
    }
  }

  async upload(
    folder: string,
    file: { buffer: Buffer; mimetype: string; size: number },
  ): Promise<StoredFile> {
    const ext = EXTENSIONS[file.mimetype] ?? 'bin';
    const key = `${folder}/${randomUUID()}.${ext}`;
    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        CacheControl: 'public, max-age=31536000, immutable',
      }),
    );
    return {
      key,
      url: this.getUrl(key),
      contentType: file.mimetype,
      size: file.size,
    };
  }

  async download(key: string): Promise<FileStream> {
    try {
      const result = await this.s3.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      return {
        body: result.Body as Readable,
        contentType: result.ContentType ?? 'application/octet-stream',
        size: result.ContentLength,
      };
    } catch (error) {
      if ((error as { name?: string }).name === 'NoSuchKey') {
        throw new NotFoundException(`File "${key}" not found`);
      }
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    await this.s3.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
    );
  }

  getUrl(key: string): string {
    return `${this.publicUrl}/${key}`;
  }
}
