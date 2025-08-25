import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';<% if (includeSwagger) { %>
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';<% } %><% if (includeJWT) { %>
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';<% } %>
import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';

<% if (includeSwagger) { %>@ApiTags('Users')<% } %><% if (includeJWT) { %>
@UseGuards(JwtAuthGuard)<% } %>
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  <% if (includeSwagger) { %>@ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })<% } %>
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  <% if (includeSwagger) { %>@ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Users retrieved successfully' })<% } %>
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  <% if (includeSwagger) { %>@ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User retrieved successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })<% } %>
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  <% if (includeSwagger) { %>@ApiOperation({ summary: 'Update user by ID' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })<% } %>
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  <% if (includeSwagger) { %>@ApiOperation({ summary: 'Delete user by ID' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })<% } %>
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.userService.remove(id);
  }
}
