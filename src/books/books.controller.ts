import { Controller, Get, Post, Body, Patch, Param, Delete, Req, ParseIntPipe, BadRequestException, UseGuards } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import type { Request } from 'express';
import { AuthGuard } from '@nestjs/passport';


const IdValidationPipe = new ParseIntPipe({
  errorHttpStatusCode: 400,
  exceptionFactory: () => new BadRequestException('The ID must be a valid number!')
});


@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}
  
  @UseGuards(AuthGuard('jwt'))  
  @Post()
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }
  
  @Get()
  findAll() {
    return this.booksService.findAll();
  }
  
  @Get(':id')
  findOne(@Param('id', IdValidationPipe) id: string) {
    return this.booksService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.update(+id, updateBookDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.booksService.remove(+id);
  }
}
