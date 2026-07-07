import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { BookEntity } from './entities/book.entity';
import { Repository } from 'typeorm';






@Injectable()
export class BooksService {
  constructor(@InjectRepository(BookEntity) private readonly bookRepository: Repository<BookEntity>){

  }

  async create(createBookDto: CreateBookDto) {
    const book = this.bookRepository.create(createBookDto);
    return await this.bookRepository.save(book);
  }

  async findAll() : Promise<BookEntity[]> {
    return this.bookRepository.find();
  }

  async findOne(id: number) {
    const book = this.bookRepository.findOneBy({id});
    if(!book){

    }
    return book;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    return `This action removes a #${id} book`;
  }
}
