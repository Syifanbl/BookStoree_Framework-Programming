import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AuthorsService } from './authors.service.js';
import { CreateAuthorDto } from './dto/create-author.dto.js';
import { UpdateAuthorDto } from './dto/update-author.dto.js';
@Controller('authors')
export class AuthorsController {
    constructor(private readonly authorsService: AuthorsService) {}

    @Get()
    getAuthors() {
        return this.authorsService.findAll();
    }

    @Get(':id')
    getAuthorById(@Param('id') id: string) {
        return this.authorsService.findById(id);
    }

    @Post()
    createAuthor(@Body() createAuthorDto: CreateAuthorDto) {
        return this.authorsService.create(createAuthorDto);
    }

    @Put(':id')
    updateAuthor(@Param('id') id: string, @Body() updateAuthorDto: UpdateAuthorDto) {
        return this.authorsService.update(id, updateAuthorDto);
    }

    @Delete(':id')
    deleteAuthor(@Param('id') id: string) {
        return this.authorsService.remove(id);
    }
}