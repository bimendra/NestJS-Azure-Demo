// src/auth/auth.controller.ts
import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { UserService } from '../user/user.service';

@Controller('auth')
export class AuthController {
  constructor(private userService: UserService) {}

  // POST /auth/register
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() userData: { email: string; password: string }) {
    if (!userData.email || !userData.password) {
      throw new BadRequestException('Email and password are required.');
    }
    // Call the service to create the user
    const user = await this.userService.registerUser(
      userData.email,
      userData.password,
    );

    // Return a simplified response
    return {
      message: 'User registered successfully',
      user: { id: user.id, email: user.email },
    };
  }

  // POST /auth/login
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() userData: { email: string; password: string }) {
    if (!userData.email || !userData.password) {
      throw new BadRequestException('Email and password are required.');
    }

    // Validate credentials using the service
    const user = await this.userService.validateUser(
      userData.email,
      userData.password,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Success response (In a real app, you would generate and return a JWT here)
    return {
      message: 'Login successful',
      user: { id: user.id, email: user.email },
      // token: 'YOUR_JWT_TOKEN_HERE'
    };
  }
}
