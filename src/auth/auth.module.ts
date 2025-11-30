// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { UserService } from '../user/user.service';
import { UserModule } from '../user/user.module';

@Module({
  imports: [UserModule], // Import UserModule
  controllers: [AuthController],
  providers: [UserService], // Provide UserService if not provided by UserModule (cleaner to export it from UserModule)
})
export class AuthModule {}
