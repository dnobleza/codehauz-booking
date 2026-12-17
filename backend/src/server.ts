import 'dotenv/config';
import app from './app';
import { env } from './config/env';
import logger from './utils/logger';

app.listen(env.PORT, () => {
  logger.info(`Server is now listening in port ${env.PORT}`);
});
