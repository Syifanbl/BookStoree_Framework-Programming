
import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './entities/book-entity.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class BooksService {
    constructor(
        @InjectRepository(Book)
        private readonly bookRepository: Repository<Book>
    ) {}

    // mencari semua data buku
    async findAll(): Promise<Book[]> {
        return await this.bookRepository.find({
            order: { createdAt: 'ASC' }
        });
    }

    // mencari data buku berdasarkan id
    async findById(id: string): Promise<Book> {
        const book = await this.bookRepository.findOne({
            where: { id }
        });

        if (!book) {
            throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
        }

        return book;
    }

    // menyimpan data buku
    async create(book: CreateBookDto): Promise<Book> {
        const newBook = this.bookRepository.create(book);
        return await this.bookRepository.save(newBook);
    }

    // menghapus data buku berdasarkan id
    async removeEventListener(
        id: string
    ): Promise<{ message: string; deleteId: string }> {
        await this.findById(id);

        await this.bookRepository.softDelete(id);

        return {
            message: `Buku ${id} berhasil dihapus`,
            deleteId: id
        };
    }
}

