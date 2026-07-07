import { Injectable } from '@nestjs/common';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserEntity } from '../users/entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import { LoginAuthDto } from './dto/login-auth.dto';
import { UsersService } from '../users/users.service';
import { compare, hash } from 'bcrypt';
import { CreateAuthDto } from './dto/create-auth.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService, private readonly userService: UsersService){

  }


  create(createAuthDto: CreateAuthDto) {
    return 'This action adds a new auth';
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
  async login(user: any){
    const payload = {
      username: user.username,
      sub: user.id
    }
    return {
      accessToken: this.jwtService.sign(payload)
    }
  }


  async validateUser(username: string, pass: string){
    const user = await this.userService.findOneByUsername(username);

    if(user && (await compare(pass, user.password))){
      const {password, ...result} = user;
      return result;
    }
    return null;
  }


  async register(createUserDto: CreateUserDto){
    const hashedPassword = await hash(createUserDto.password, 10);

    return this.userService.create({
      ...createUserDto,
      password: hashedPassword
    })

  }

}
