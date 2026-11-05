import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookAuthor } from './entities/book-author.entity.js';
import { BookAuthorsService } from './book-authors.service.js';
import { BookAuthorsController } from './book-authors.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([BookAuthor])],
  providers: [BookAuthorsService],
  controllers: [BookAuthorsController],
})
export class BookAuthorsModule {}