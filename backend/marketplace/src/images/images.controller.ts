import type { Response } from 'express';
import { StorageService } from '@taronpotoyan/shoes-market-shared';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import {
  Controller,
  Delete,
  FileTypeValidator,
  Get,
  HttpCode,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Post,
  Res,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';

const FOLDER = 'images';
const MAX_SIZE = 5 * 1024 * 1024;
const IMAGE_TYPES = /^image\/(jpeg|png|webp|gif|avif)$/;

const imagePipe = () =>
  new ParseFilePipe({
    validators: [
      new MaxFileSizeValidator({ maxSize: MAX_SIZE }),
      new FileTypeValidator({ fileType: IMAGE_TYPES }),
    ],
  });

@Controller('images')
export class ImagesController {
  constructor(private readonly storage: StorageService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_SIZE } }))
  upload(@UploadedFile(imagePipe()) file: Express.Multer.File) {
    return this.storage.upload(FOLDER, file);
  }

  @Post('batch')
  @UseInterceptors(
    FilesInterceptor('files', 10, { limits: { fileSize: MAX_SIZE } }),
  )
  uploadMany(@UploadedFiles(imagePipe()) files: Express.Multer.File[]) {
    return Promise.all(files.map((file) => this.storage.upload(FOLDER, file)));
  }

  @Get(':name')
  async get(@Param('name') name: string, @Res() res: Response) {
    const file = await this.storage.download(`${FOLDER}/${name}`);
    res.setHeader('Content-Type', file.contentType);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    if (file.size !== undefined) {
      res.setHeader('Content-Length', file.size);
    }
    file.body.pipe(res);
  }

  @Delete(':name')
  @HttpCode(204)
  async remove(@Param('name') name: string) {
    await this.storage.delete(`${FOLDER}/${name}`);
  }
}
