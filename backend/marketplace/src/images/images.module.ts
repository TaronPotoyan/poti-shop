import { Module } from '@nestjs/common';
import { ImagesController } from './images.controller';
import { StorageModule } from '@taronpotoyan/shoes-market-shared';

@Module({
  imports: [StorageModule],
  controllers: [ImagesController],
})
export class ImagesModule {}
