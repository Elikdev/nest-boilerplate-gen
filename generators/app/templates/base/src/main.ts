import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';<% if (includeSwagger) { %>
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';<% } %>
import * as rtracer from 'cls-rtracer';
import { RequestMethod } from '@nestjs/common';
import * as fs from 'fs';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(rtracer.expressMiddleware());

  const isStaging = process.env.NODE_ENV === 'staging';
  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction) {
    app.use(
      helmet({
        crossOriginEmbedderPolicy: false,
        crossOriginOpenerPolicy: {
          policy: 'same-origin'
        },
        contentSecurityPolicy: {
          directives: {
            defaultSrc: [`'self'`],
            scriptSrc: [`'self'`, `'unsafe-inline'`, `'unsafe-eval'`],
            styleSrc: [`'self'`, `'unsafe-inline'`],
            imgSrc: [`'self'`, 'data:'],
            connectSrc: [`'self'`],
          },
        },
        originAgentCluster: false
      })
    );
  } else {
    app.use(
      helmet({
        crossOriginEmbedderPolicy: false,
        crossOriginOpenerPolicy: false,
        crossOriginResourcePolicy: false,
        contentSecurityPolicy: false,
        originAgentCluster: false
      })
    );
  }

  const isDevelopment = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';
  if (
    process.env.NODE_ENV &&
    ['production', 'staging'].includes(process.env.NODE_ENV)
  ) {
    const whitelist = process.env.ALLOWED_URLS?.split(';');
    const corsOptions = {
      origin: function (origin: string | undefined, callback: any) {
        if (!origin) {
          //for bypassing postman req with  no origin
          return callback(null, true);
        }
        if (whitelist?.indexOf(origin) !== -1) {
          callback(null, true);
        } else {
          callback(new Error('Not allowed by CORS'));
        }
      },
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'x-requested-with'],
      credentials: true,
    };
    app.enableCors(corsOptions);
  } else {
    app.enableCors();
  }

  app.setGlobalPrefix('/api', {
    exclude: [{ path: '', method: RequestMethod.GET }],
  });
  const port = process.env.PORT ? Number(process.env.PORT) : 3000;
<% if (includeSwagger) { %>
  const config = new DocumentBuilder()
    .setTitle('<%= projectName %> API Documentation')
    .setDescription('API endpoints for <%= projectName %>')
    .setVersion('1.0')
    .addServer(process.env.API_URL || 'http://localhost:' + port, 'Server')
    .addTag('<%= projectName %> API')<% if (includeJWT) { %>
    .addBearerAuth()<% } %>
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    explorer: true,
    customSiteTitle: 'API Documentation',
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'list',
      filter: true,
      tryItOutEnabled: true
    },
    customCss: '.swagger-ui .topbar { display: none }'
  });
  
  app.use((req, res, next) => {
    if (req.url.startsWith('/docs')) {
      res.removeHeader('Cross-Origin-Opener-Policy');
      res.removeHeader('Cross-Origin-Embedder-Policy');
      res.removeHeader('Origin-Agent-Cluster');
    }
    next();
  });<% } %>
  await app.listen(port, () => {
    fs.mkdir(`uploads`, { recursive: true }, (err) => {
      if (err) {
        console.log(err);
      } else {
        console.log('Upload folder created');
      }
    });
    console.log(`App listening on port ${port}`);
  });
}
bootstrap();
