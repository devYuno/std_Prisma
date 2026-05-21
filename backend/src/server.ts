import routes from './Routes/routes.ts';
import express from 'express';

const app = express();
const port = 8080;

routes(app);
app.listen(port, () => console.log(`Acesse: http://localhost:${port}/`));

