/** A small model of a web service. The limits are round numbers, chosen to show what breaks first. */
export type Setup = { servers: number; shards: number; index: boolean; cache: boolean; queue: boolean; limit: boolean };
export const FULL = 1_000_000;
const SERVER = 2000, QUICK = 10_000, SCAN = 400, WRITES = 0.1, HIT = 0.95, GIVE_UP = 10_000;

export function simulate(want: number, s: Setup) {
  const cap = s.servers * SERVER, dbCap = s.shards * (s.index ? QUICK : SCAN);
  // What one request asks of the database while the person waits.
  const each = (1 - WRITES) * (s.cache ? 1 - HIT : 1) + (s.queue ? 0 : WRITES);
  const most = Math.min(cap, dbCap / each), let_in = s.limit ? Math.min(want, most * 0.85) : want;
  const served = Math.min(let_in, cap), asked = served * each, dbDone = Math.min(asked, dbCap);
  // Of the requests that reach a full database, the ones that need it can fail.
  const dbFail = asked > dbCap ? ((asked - dbCap) / asked) * each : 0;
  const serverLoad = cap ? let_in / cap : let_in ? 9 : 0, dbLoad = asked / dbCap, wait = (load: number, ms: number) => (load >= 1 ? GIVE_UP : Math.min(GIVE_UP, ms / (1 - load)));
  const refused = (want - let_in) / want, lostDoor = (let_in - served) / want, lostDb = (served / want) * dbFail;
  return {
    serverLoad, dbLoad, refused, lostDoor, lostDb,
    ok: Math.max(0, 1 - refused - lostDoor - lostDb),
    slow: Math.min(GIVE_UP, wait(serverLoad, 12) + wait(dbLoad, s.index ? 8 : 180)),
    /** Writes that the queue gains each second, after the database has used its free time. */
    pile: s.queue ? served * WRITES - (dbCap - dbDone) : 0,
  };
}
