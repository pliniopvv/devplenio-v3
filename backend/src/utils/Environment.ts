import { existsSync } from 'fs';
import * as dotenv from 'dotenv';

let env = '.env';
let envDev = '.env.dev';

if (existsSync(envDev)) dotenv.config({ path: envDev });
else if (existsSync(env)) dotenv.config({ path: env });
