
import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { RegisterDto } from '../books/dto/register.dto.js';
import { User } from '../auth/entities/user-entity.js';
import { LoginDto } from './dto/login.dto.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // Register
  register(registerDto: RegisterDto): User {
    const newUser = new User();
    newUser.id = 1;
    newUser.username = registerDto.username;
    newUser.email = registerDto.email;
    newUser.password = registerDto.password;

    return newUser;
  }

  // Login menggunakan email dan password
  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(
      loginDto.email,
    );

    if (!user) {
      throw new UnauthorizedException(
        'Email atau password salah',
      );
    }

    const passwordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!passwordValid) {
      throw new UnauthorizedException(
        'Email atau password salah',
      );
    }

    const payload = {
      sub: user.id,
    };

    return {
      message: 'Login berhasil',
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  // Forgot password
  forgotPassword() {
    return 'Link reset password berhasil dikirim ke email';
  }

  // Reset password
  resetPassword() {
    return 'Password berhasil diubah';
  }
}
