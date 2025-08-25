import { Controller, Get } from '@nestjs/common';<% if (includeSwagger) { %>
import { ApiTags, ApiOperation } from '@nestjs/swagger';<% } %>

<% if (includeSwagger) { %>@ApiTags('Health Check')<% } %>
@Controller()
export class AppController {
  <% if (includeSwagger) { %>@ApiOperation({ summary: 'Health check endpoint' })<% } %>
  @Get()
  getHello(): string {
    return '<%= projectName %> API is running!';
  }
  
  <% if (includeSwagger) { %>@ApiOperation({ summary: 'Health check endpoint for load balancers' })<% } %>
  @Get('health')
  healthCheck(): object {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: '<%= projectName %>',
    };
  }
}
