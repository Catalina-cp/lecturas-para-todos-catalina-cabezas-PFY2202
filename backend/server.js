import { createApp } from './src/app.js';

const PORT = Number(process.env.PORT) || 4000;

createApp().listen(PORT, () => {
  console.log(`Backend mock escuchando en http://localhost:${PORT}`);
  console.log(`  REST:    http://localhost:${PORT}/api/users  |  /api/genres`);
  console.log(`  GraphQL: http://localhost:${PORT}/graphql`);
});
