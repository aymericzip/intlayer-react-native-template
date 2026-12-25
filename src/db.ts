import { createDB } from '@intlayer/db';

/**
 * Intlayer Database client, imported as is in the app and on the server.
 *
 * Metro picks the client implementation for iOS, Android and the browser: it
 * reads `publicRead` tables with the public token and its writes raise
 * `SERVER_ONLY`. In Node or Bun (`db/seed.ts`), `db` does every operation with
 * the project access key (`auth.clientId` + `INTLAYER_CLIENT_SECRET`).
 */
export const db = createDB();
