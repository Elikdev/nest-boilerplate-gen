const Generator = require('yeoman-generator');
const chalk = require('chalk');
const yosay = require('yosay');

module.exports = class extends Generator {
  constructor(args, opts) {
    super(args, opts);
  }

  async prompting() {
    // Have Yeoman greet the user.
    this.log(
      yosay(`Welcome to the ${chalk.red('NestJS Boilerplate')} generator!`)
    );

    const prompts = [
      {
        type: 'input',
        name: 'projectName',
        message: 'What is your project name?',
        default: 'my-nestjs-app',
        validate: (input) => {
          if (!input || input.trim() === '') {
            return 'Project name is required';
          }
          return true;
        }
      },
      {
        type: 'list',
        name: 'databaseType',
        message: 'Which database would you like to use?',
        choices: [
          { name: 'PostgreSQL (TypeORM)', value: 'postgresql' },
          { name: 'MongoDB (TypeORM)', value: 'mongodb' },
          { name: 'Both PostgreSQL and MongoDB', value: 'both' },
          { name: 'None', value: 'none' }
        ],
        default: 'postgresql'
      },
      {
        type: 'confirm',
        name: 'includeRedis',
        message: 'Would you like to include Redis support?',
        default: false
      },
      {
        type: 'confirm',
        name: 'includeJWT',
        message: 'Would you like to include JWT authentication?',
        default: true
      },
      {
        type: 'confirm',
        name: 'includeSwagger',
        message: 'Would you like to include Swagger API documentation?',
        default: true
      },
      {
        type: 'confirm',
        name: 'includeCronJobs',
        message: 'Would you like to include scheduled tasks (cron jobs)?',
        default: false
      },
      {
        type: 'confirm',
        name: 'includeEventEmitters',
        message: 'Would you like to include event emitters?',
        default: true
      },
      {
        type: 'confirm',
        name: 'includeSampleEntity',
        message: 'Would you like to include a sample User entity/model?',
        default: true
      },
      {
        type: 'confirm',
        name: 'includeDocker',
        message: 'Would you like to include Docker support?',
        default: true
      }
    ];

    return this.prompt(prompts).then(props => {
      // To access props later use this.props.someAnswer;
      this.props = props;
      
      // Set database specific flags
      this.props.includePostgreSQL = props.databaseType === 'postgresql' || props.databaseType === 'both';
      this.props.includeMongoDB = props.databaseType === 'mongodb' || props.databaseType === 'both';
      this.props.includeDatabase = this.props.includePostgreSQL || this.props.includeMongoDB;

      this.log(chalk.green('Configuration complete!'));
    });
  }

  writing() {
    const templateContext = {
      projectName: this.props.projectName,
      includePostgreSQL: this.props.includePostgreSQL,
      includeMongoDB: this.props.includeMongoDB,
      includeDatabase: this.props.includeDatabase,
      includeRedis: this.props.includeRedis,
      includeJWT: this.props.includeJWT,
      includeSwagger: this.props.includeSwagger,
      includeCronJobs: this.props.includeCronJobs,
      includeEventEmitters: this.props.includeEventEmitters,
      includeSampleEntity: this.props.includeSampleEntity,
      includeDocker: this.props.includeDocker
    };

    // Copy base template files
    this._copyBaseFiles(templateContext);

    // Copy optional feature files
    if (this.props.includePostgreSQL) {
      this._copyPostgreSQLFiles(templateContext);
    }

    if (this.props.includeMongoDB) {
      this._copyMongoDBFiles(templateContext);
    }

    if (this.props.includeRedis) {
      this._copyRedisFiles(templateContext);
    }

    if (this.props.includeJWT) {
      this._copyJWTFiles(templateContext);
    }

    if (this.props.includeCronJobs) {
      this._copyCronJobsFiles(templateContext);
    }

    if (this.props.includeEventEmitters) {
      this._copyEventEmittersFiles(templateContext);
    }

    if (this.props.includeSampleEntity) {
      this._copySampleUserFiles(templateContext);
    }

    if (this.props.includeDocker) {
      this._copyDockerFiles(templateContext);
    }

    // Copy additional config files
    this._copyAdditionalFiles(templateContext);
  }

  _copyBaseFiles(context) {
    // Copy main files with templating
    this.fs.copyTpl(
      this.templatePath('base/package.json'),
      this.destinationPath('package.json'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('base/src/app.module.ts'),
      this.destinationPath('src/app.module.ts'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('base/src/main.ts'),
      this.destinationPath('src/main.ts'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('base/src/app.controller.ts'),
      this.destinationPath('src/app.controller.ts'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('base/.env.example'),
      this.destinationPath('.env.example'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('base/test/app.e2e-spec.ts'),
      this.destinationPath('test/app.e2e-spec.ts'),
      context
    );

    // Copy static files
    this.fs.copy(
      this.templatePath('base/tsconfig.json'),
      this.destinationPath('tsconfig.json')
    );

    this.fs.copy(
      this.templatePath('base/nest-cli.json'),
      this.destinationPath('nest-cli.json')
    );

    this.fs.copy(
      this.templatePath('base/jest.config.js'),
      this.destinationPath('jest.config.js')
    );

    // Copy helper files
    this.fs.copy(
      this.templatePath('base/src/helpers/'),
      this.destinationPath('src/helpers/')
    );

    // Copy common files
    this.fs.copy(
      this.templatePath('base/src/common/'),
      this.destinationPath('src/common/')
    );

    // Create empty directories with .gitkeep files
    this.fs.copy(
      this.templatePath('base/src/modules/.gitkeep'),
      this.destinationPath('src/modules/.gitkeep')
    );
    this.fs.copy(
      this.templatePath('base/src/services/.gitkeep'),
      this.destinationPath('src/services/.gitkeep')
    );
    this.fs.copy(
      this.templatePath('base/src/utils/.gitkeep'),
      this.destinationPath('src/utils/.gitkeep')
    );
    this.fs.copy(
      this.templatePath('base/src/entities/.gitkeep'),
      this.destinationPath('src/entities/.gitkeep')
    );
    this.fs.copy(
      this.templatePath('base/src/config/.gitkeep'),
      this.destinationPath('src/config/.gitkeep')
    );
  }

  _copyPostgreSQLFiles(context) {
    this.fs.copy(
      this.templatePath('optional/postgresql/config/postgres.datasource.ts'),
      this.destinationPath('src/config/postgres.datasource.ts')
    );

    if (context.includeSampleEntity) {
      this.fs.copy(
        this.templatePath('optional/postgresql/entities/User.entity.ts'),
        this.destinationPath('src/entities/User.entity.ts')
      );
    }
  }

  _copyMongoDBFiles(context) {
    this.fs.copy(
      this.templatePath('optional/mongodb/config/mongodb.datasource.ts'),
      this.destinationPath('src/config/mongodb.datasource.ts')
    );

    if (context.includeSampleEntity) {
      this.fs.copy(
        this.templatePath('optional/mongodb/entities/Log.model.ts'),
        this.destinationPath('src/entities/Log.model.ts')
      );
    }
  }

  _copyRedisFiles(context) {
    this.fs.copy(
      this.templatePath('optional/redis/'),
      this.destinationPath('src/modules/redis/')
    );
  }

  _copyJWTFiles(context) {
    this.fs.copyTpl(
      this.templatePath('optional/jwt/auth.module.ts'),
      this.destinationPath('src/modules/auth/auth.module.ts'),
      context
    );

    this.fs.copy(
      this.templatePath('optional/jwt/auth.service.ts'),
      this.destinationPath('src/modules/auth/auth.service.ts')
    );

    this.fs.copyTpl(
      this.templatePath('optional/jwt/auth.controller.ts'),
      this.destinationPath('src/modules/auth/auth.controller.ts'),
      context
    );

    this.fs.copy(
      this.templatePath('optional/jwt/jwt.strategy.ts'),
      this.destinationPath('src/modules/auth/jwt.strategy.ts')
    );

    this.fs.copyTpl(
      this.templatePath('optional/jwt/dto/login.dto.ts'),
      this.destinationPath('src/modules/auth/dto/login.dto.ts'),
      context
    );
  }

  _copyCronJobsFiles(context) {
    this.fs.copy(
      this.templatePath('optional/cron-jobs/tasks.service.ts'),
      this.destinationPath('src/services/tasks.service.ts')
    );
  }

  _copyEventEmittersFiles(context) {
    this.fs.copy(
      this.templatePath('optional/event-emitters/events.ts'),
      this.destinationPath('src/common/config/events.ts')
    );

    this.fs.copy(
      this.templatePath('optional/event-emitters/events.service.ts'),
      this.destinationPath('src/services/events.service.ts')
    );
  }

  _copySampleUserFiles(context) {
    this.fs.copyTpl(
      this.templatePath('optional/sample-user/modules/user/user.module.ts'),
      this.destinationPath('src/modules/user/user.module.ts'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('optional/sample-user/modules/user/user.service.ts'),
      this.destinationPath('src/modules/user/user.service.ts'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('optional/sample-user/modules/user/user.controller.ts'),
      this.destinationPath('src/modules/user/user.controller.ts'),
      context
    );

    this.fs.copyTpl(
      this.templatePath('optional/sample-user/modules/user/dto/user.dto.ts'),
      this.destinationPath('src/modules/user/dto/user.dto.ts'),
      context
    );
  }

  _copyDockerFiles(context) {
    this.fs.copy(
      this.templatePath('optional/docker/Dockerfile'),
      this.destinationPath('Dockerfile')
    );
  }

  _copyAdditionalFiles(context) {
    // Create .gitignore
    const gitignoreContent = `# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage
*.lcov

# nyc test coverage
.nyc_output

# Dependency directories
node_modules/
jspm_packages/

# TypeScript cache
*.tsbuildinfo

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env
.env.test
.env.production

# build output
dist/
build/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Logs
logs/
*.log

# TypeORM
ormconfig.env

# Uploads
uploads/
`;

    this.fs.write(this.destinationPath('.gitignore'), gitignoreContent);

    // Create .prettierrc
    const prettierrc = `{
  "singleQuote": true,
  "trailingComma": "all",
  "tabWidth": 2,
  "semi": true,
  "printWidth": 80,
  "endOfLine": "lf"
}`;

    this.fs.write(this.destinationPath('.prettierrc'), prettierrc);

    // Create README.md
    const readmeContent = `# ${context.projectName}

A NestJS application generated with the NestJS Boilerplate Generator.

## Features

- ✅ NestJS Framework
${context.includePostgreSQL ? '- ✅ PostgreSQL with TypeORM' : ''}
${context.includeMongoDB ? '- ✅ MongoDB with TypeORM' : ''}
${context.includeRedis ? '- ✅ Redis Support' : ''}
${context.includeJWT ? '- ✅ JWT Authentication' : ''}
${context.includeSwagger ? '- ✅ Swagger API Documentation' : ''}
${context.includeCronJobs ? '- ✅ Scheduled Tasks (Cron Jobs)' : ''}
${context.includeEventEmitters ? '- ✅ Event Emitters' : ''}
${context.includeSampleEntity ? '- ✅ Sample User Entity/Model' : ''}
${context.includeDocker ? '- ✅ Docker Support' : ''}

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
${context.includePostgreSQL ? '- PostgreSQL' : ''}
${context.includeMongoDB ? '- MongoDB' : ''}
${context.includeRedis ? '- Redis' : ''}

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Copy environment variables:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

4. Update the \`.env\` file with your configuration

### Running the Application

\`\`\`bash
# Development
npm run start:dev

# Production
npm run start:prod
\`\`\`

### API Documentation

${context.includeSwagger ? 'Visit http://localhost:3000/docs to view the Swagger API documentation.' : 'API documentation is not included in this setup.'}

### Testing

\`\`\`bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
\`\`\`

${context.includeDocker ? `### Docker

\`\`\`bash
# Build Docker image
docker build -t ${context.projectName.toLowerCase()} .

# Run Docker container
docker run -p 3000:3000 ${context.projectName.toLowerCase()}
\`\`\`
` : ''}

## Project Structure

\`\`\`
src/
├── common/          # Shared modules, guards, decorators
├── config/          # Configuration files
├── entities/        # Database entities
├── helpers/         # Helper functions and utilities
├── modules/         # Feature modules
├── services/        # Business logic services
├── utils/           # Utility functions
├── app.module.ts    # Root module
└── main.ts          # Application entry point
\`\`\`

## License

This project is [MIT licensed](LICENSE).
`;

    this.fs.write(this.destinationPath('README.md'), readmeContent);
  }

  install() {
    // Skip automatic installation - let user do it manually
    // This avoids compatibility issues with different Yeoman versions
  }

  end() {
    this.log(yosay(`${chalk.green('Success!')} Your NestJS project has been generated!`));
    this.log(chalk.yellow('Next steps:'));
    this.log('1. Navigate to your project directory');
    this.log(chalk.cyan('2. Install dependencies: npm install'));
    this.log('3. Copy .env.example to .env and configure your environment variables');
    this.log('4. Run npm run start:dev to start the development server');
    if (this.props.includeSwagger) {
      this.log('5. Visit http://localhost:3000/docs for API documentation');
    }
    this.log(chalk.green('Happy coding! 🚀'));
  }
};
