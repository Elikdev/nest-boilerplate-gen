# NestJS Boilerplate Generator

A Yeoman generator for creating customizable NestJS boilerplate projects based on analyzed patterns from existing NestJS applications.

## Features

This generator creates a NestJS boilerplate with the following optional features:

- **Database Support**: PostgreSQL with TypeORM, MongoDB with TypeORM, or both
- **Redis**: Redis integration with cluster support
- **JWT Authentication**: Complete JWT auth setup with guards and strategies
- **Swagger Documentation**: Auto-generated API documentation
- **Scheduled Tasks**: Cron jobs with @nestjs/schedule
- **Event Emitters**: Event-driven architecture with @nestjs/event-emitter
- **Sample Entity**: Example User entity/model with CRUD operations
- **Docker Support**: Ready-to-use Dockerfile
- **Common Patterns**: Filters, interceptors, middleware, guards, and more

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Yeoman (`npm install -g yo`)

### Install the Generator

```bash
# Navigate to the generator directory
cd nest-boilerplate-gen

# Install dependencies
npm install

# Link the generator globally
npm link
```

## Usage

### Generate a New Project

```bash
# Create a new directory for your project
mkdir my-nestjs-project
cd my-nestjs-project

# Run the generator
yo nestjs-boilerplate
```

### Interactive Prompts

The generator will ask you the following questions:

1. **Project Name**: The name of your NestJS application
2. **Database Type**: Choose from:
   - PostgreSQL (TypeORM)
   - MongoDB (TypeORM)
   - Both PostgreSQL and MongoDB
   - None
3. **Redis Support**: Include Redis integration
4. **JWT Authentication**: Include JWT auth module
5. **Swagger Documentation**: Include API documentation
6. **Scheduled Tasks**: Include cron jobs support
7. **Event Emitters**: Include event system
8. **Sample Entity**: Include a sample User entity with CRUD
9. **Docker Support**: Include Dockerfile

### Example Usage

```bash
$ yo nestjs-boilerplate

     _-----_     ╭──────────────────────────╮
    |       |    │   Welcome to the NestJS  │
    |--(o)--|    │     Boilerplate          │
   `---------´   │      generator!          │
    ( _´U`_ )    ╰──────────────────────────╯
    /___A___\   /
     |  ~  |     
   __'.___.'__   
 ´   `  |° ´ Y ` 

? What is your project name? my-awesome-api
? Which database would you like to use? PostgreSQL (TypeORM)
? Would you like to include Redis support? No
? Would you like to include JWT authentication? Yes
? Would you like to include Swagger API documentation? Yes
? Would you like to include scheduled tasks (cron jobs)? No
? Would you like to include event emitters? Yes
? Would you like to include a sample User entity/model? Yes
? Would you like to include Docker support? Yes
```

## Generated Project Structure

```
my-nestjs-project/
├── src/
│   ├── common/
│   │   ├── config/
│   │   ├── decorators/
│   │   ├── guards/
│   │   ├── middlewares/
│   │   ├── pipes/
│   │   └── types/
│   ├── config/
│   ├── entities/
│   ├── helpers/
│   ├── modules/
│   │   ├── auth/      # JWT auth (if selected)
│   │   ├── redis/     # Redis module (if selected)
│   │   └── user/      # Sample user module (if selected)
│   ├── services/
│   └── utils/
├── test/
├── .env.example
├── .gitignore
├── .prettierrc
├── Dockerfile         # If Docker selected
├── README.md
├── jest.config.js
├── nest-cli.json
├── package.json
└── tsconfig.json
```

## Development Workflow

After generating your project:

1. **Setup Environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run the Application**:
   ```bash
   # Development
   npm run start:dev
   
   # Production
   npm run start:prod
   ```

4. **Access Documentation** (if Swagger is enabled):
   Visit `http://localhost:3000/docs`

## Features Generated

### Base Features (Always Included)

- NestJS application with proper structure
- Global exception filters and response interceptors
- Request logging middleware
- Health check endpoints
- Jest testing setup
- ESLint and Prettier configuration
- TypeScript configuration

### Optional Features

#### PostgreSQL + TypeORM
- Database configuration with environment variables
- TypeORM setup with migrations support
- SSL configuration support
- Sample User entity (if selected)

#### MongoDB + TypeORM
- MongoDB connection configuration
- TypeORM MongoDB setup
- Sample Log model (if selected)

#### Redis
- Redis module with cluster support
- Redis service with common operations
- Environment-based configuration

#### JWT Authentication
- Complete auth module with login endpoint
- JWT strategy and guards
- Passport integration
- DTOs for authentication

#### Swagger Documentation
- Auto-configured Swagger setup
- API documentation for all endpoints
- Authentication support in docs

#### Event Emitters
- Event constants and service
- Sample event listeners and emitters
- Integration with business logic

#### Scheduled Tasks
- Sample cron jobs with different intervals
- Task service with common patterns

#### Docker
- Production-ready Dockerfile
- Multi-stage build optimization

## Testing the Generator

To test the generator during development:

```bash
# In the generator directory
cd ~/Documents/personal-dev/nest-boilerplate-gen

# Make changes to the generator
# Then test it
cd /tmp
mkdir test-project && cd test-project
yo nestjs-boilerplate
```

## Customization

The generator is built to be extensible. You can:

1. Add new optional features by creating templates in `generators/app/templates/optional/`
2. Modify the base templates in `generators/app/templates/base/`
3. Update the generator logic in `generators/app/index.js`

## Architecture Patterns

This generator implements common NestJS patterns:

- **Modular Architecture**: Feature-based modules
- **Dependency Injection**: Proper service injection
- **Guard-based Authentication**: JWT guards and strategies
- **Interceptors**: Response transformation
- **Exception Filters**: Global error handling
- **Event-Driven Architecture**: Event emitters for decoupling
- **Configuration Management**: Environment-based config

## Troubleshooting

### Generator Not Found
If you get "yo: nestjs-boilerplate command not found":
```bash
npm link
```

### Template Errors
If templates aren't copying correctly:
1. Check file paths in `index.js`
2. Ensure template files exist in the correct directories
3. Verify EJS templating syntax

### Dependency Issues
If npm install fails in generated projects:
1. Check `package.json` template for correct dependencies
2. Ensure version compatibility
3. Clear npm cache: `npm cache clean --force`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add your changes
4. Test the generator
5. Submit a pull request

## License

MIT License - feel free to use this generator for your projects!

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review the generated project structure
3. Verify all dependencies are installed correctly

---

**Happy coding with NestJS! 🚀**
