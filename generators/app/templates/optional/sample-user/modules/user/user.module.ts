import { Module } from '@nestjs/common';<% if (includePostgreSQL) { %>
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entities/User.entity';<% } %>
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  imports: [<% if (includePostgreSQL) { %>
    TypeOrmModule.forFeature([User]),<% } %>],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
