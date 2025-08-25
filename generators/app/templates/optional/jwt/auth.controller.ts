import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';<% if (includeSwagger) { %>
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';<% } %>
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

<% if (includeSwagger) { %>@ApiTags('Authentication')<% } %>
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  <% if (includeSwagger) { %>@ApiOperation({ summary: 'User login' })
  @ApiResponse({ status: 200, description: 'User successfully logged in' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })<% } %>
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    return this.authService.login(user);
  }
}
