// src/user/user.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  // --- Registration Logic ---
  async registerUser(email: string, password_plain: string): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new BadRequestException('User with this email already exists.');
    }

    // Hash the password before saving
    const salt = await bcrypt.genSalt();
    const password = await bcrypt.hash(password_plain, salt);

    const newUser = this.userRepository.create({ email, password });
    return this.userRepository.save(newUser);
  }

  // --- Utility Find Logic ---
  async findOne(email: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { email } });
  }

  // --- Password Validation Logic ---
  async validateUser(
    email: string,
    password_plain: string,
  ): Promise<User | null> {
    const user = await this.findOne(email);

    if (user && (await bcrypt.compare(password_plain, user.password))) {
      // Return the user without the password property for security
      const { password, ...result } = user;
      return result as User;
    }
    return null;
  }
}
