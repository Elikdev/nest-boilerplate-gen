FROM node:21

COPY ./package.json /app/package.json
WORKDIR /app/

RUN npm i -g npm@9.1.1 && \
    npm i -f && \
    find /app/node_modules/ ! -user root | xargs chown root:root

# Copy app
COPY . /app/

# Post install 
RUN npm run build

ENV PORT=3000
EXPOSE $PORT

# execute start script
CMD ["npm", "run", "start:prod"]
