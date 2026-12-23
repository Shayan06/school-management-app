declare module "connect-pg-simple" {
  import session from "express-session";
  import { Pool } from "pg";

  interface PgSessionOptions {
    pool?: Pool;
    conString?: string;
    tableName?: string;
    createTableIfMissing?: boolean;
    pruneSessionInterval?: number | false;
  }

  function connectPgSimple(
    session: typeof import("express-session")
  ): new (options?: PgSessionOptions) => session.Store;

  export default connectPgSimple;
}