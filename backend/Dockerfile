FROM node:22-slim
WORKDIR /app
COPY . .
RUN npm install --omit=dev && for d in gateway services/*; do (cd $d && npm install --omit=dev) || exit 1; done
# fixes Windows line endings
RUN sed -i 's/\r$//' start-render.sh
CMD ["bash", "start-render.sh"]