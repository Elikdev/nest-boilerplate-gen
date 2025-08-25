import { Injectable<% if (includePostgreSQL) { %>, NotFoundException<% } %> } from '@nestjs/common';<% if (includePostgreSQL) { %>
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, FindOptionsSelect } from 'typeorm';
import { User } from '../../entities/User.entity';<% } %><% if (includeEventEmitters) { %>
import { EventEmitter2 } from '@nestjs/event-emitter';
import { EVENTS } from '../../common/config/events';<% } %>
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(<% if (includePostgreSQL) { %>
    @InjectRepository(User) private usersRepository: Repository<User>,<% } %><% if (includeEventEmitters) { %>
    private readonly eventEmitter: EventEmitter2,<% } %>
  ) {}

  async create(createUserDto: CreateUserDto)<% if (includePostgreSQL) { %>: Promise<User><% } %> {<% if (includePostgreSQL) { %>
    const newUser = this.usersRepository.create(createUserDto);
    const user = await this.usersRepository.save(newUser);<% } else { %>
    // Implement user creation logic here
    const user = { id: Date.now(), ...createUserDto };<% } %><% if (includeEventEmitters) { %>
    
    // Emit user created event
    this.eventEmitter.emit(EVENTS.USER_CREATED, user);<% } %>
    
    return user;
  }

  async findAll()<% if (includePostgreSQL) { %>: Promise<User[]><% } %> {<% if (includePostgreSQL) { %>
    return await this.usersRepository.find({
      order: { name: 'ASC' },
    });<% } else { %>
    // Implement find all users logic here
    return [];<% } %>
  }

  async findOne(id: number)<% if (includePostgreSQL) { %>: Promise<User><% } %> {<% if (includePostgreSQL) { %>
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;<% } else { %>
    // Implement find one user logic here
    return { id, name: 'Sample User', email: 'user@example.com' };<% } %>
  }

  async update(id: number, updateUserDto: UpdateUserDto)<% if (includePostgreSQL) { %>: Promise<User><% } %> {<% if (includePostgreSQL) { %>
    const user = await this.findOne(id);
    await this.usersRepository.update(id, updateUserDto);
    const updatedUser = await this.findOne(id);<% } else { %>
    // Implement user update logic here
    const updatedUser = { id, ...updateUserDto };<% } %><% if (includeEventEmitters) { %>
    
    // Emit user updated event
    this.eventEmitter.emit(EVENTS.USER_UPDATED, updatedUser);<% } %>
    
    return updatedUser;
  }

  async remove(id: number): Promise<void> {<% if (includePostgreSQL) { %>
    const user = await this.findOne(id);
    await this.usersRepository.remove(user);<% } else { %>
    // Implement user removal logic here<% } %><% if (includeEventEmitters) { %>
    
    // Emit user deleted event
    this.eventEmitter.emit(EVENTS.USER_DELETED, { id });<% } %>
  }
}
