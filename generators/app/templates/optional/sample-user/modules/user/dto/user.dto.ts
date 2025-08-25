import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsBoolean,
} from 'class-validator';<% if (includeSwagger) { %>
import { ApiProperty, PartialType } from '@nestjs/swagger';<% } %>
import { Role, UserStatus } from '../../../common/types';

export class CreateUserDto {
  <% if (includeSwagger) { %>@ApiProperty({ example: 'John Doe' })<% } %>
  @IsNotEmpty()
  @IsString()
  name: string;

  <% if (includeSwagger) { %>@ApiProperty({ example: 'john.doe@example.com' })<% } %>
  @IsEmail()
  @IsNotEmpty()
  email: string;

  <% if (includeSwagger) { %>@ApiProperty({ example: 'johndoe' })<% } %>
  @IsNotEmpty()
  @IsString()
  username: string;

  <% if (includeSwagger) { %>@ApiProperty({ example: false, required: false })<% } %>
  @IsOptional()
  @IsBoolean()
  isAdmin?: boolean;

  <% if (includeSwagger) { %>@ApiProperty({ example: Role.USER, required: false })<% } %>
  @IsOptional()
  @IsString()
  role?: string;

  <% if (includeSwagger) { %>@ApiProperty({ example: UserStatus.ACTIVE, required: false })<% } %>
  @IsOptional()
  @IsString()
  status?: UserStatus;
}

<% if (includeSwagger) { %>export class UpdateUserDto extends PartialType(CreateUserDto) {}<% } else { %>export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsBoolean()
  isAdmin?: boolean;

  @IsOptional()
  @IsString()
  role?: string;

  @IsOptional()
  @IsString()
  status?: UserStatus;
}<% } %>
