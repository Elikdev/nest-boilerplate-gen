import { IsEmail, IsNotEmpty, IsString } from 'class-validator';<% if (includeSwagger) { %>
import { ApiProperty } from '@nestjs/swagger';<% } %>

export class LoginDto {
  <% if (includeSwagger) { %>@ApiProperty({ example: 'user@example.com' })<% } %>
  @IsEmail()
  @IsNotEmpty()
  email: string;

  <% if (includeSwagger) { %>@ApiProperty({ example: 'password123' })<% } %>
  @IsString()
  @IsNotEmpty()
  password: string;
}
