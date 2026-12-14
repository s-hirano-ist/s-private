import type { PoolClient } from "pg";
import { Pool } from "pg";
import { startReadDbAcquire } from "s-private-backend/api/read-timing";

type ConnectCallback = Parameters<Pool["connect"]>[0];

export class TimedPgPool extends Pool {
	override connect(): Promise<PoolClient>;
	override connect(callback: ConnectCallback): void;
	override connect(callback?: ConnectCallback): Promise<PoolClient> | void {
		const complete = startReadDbAcquire();
		if (callback) {
			super.connect(
				complete
					? (error, client, release) => {
							complete(Boolean(error));
							callback(error, client, release);
						}
					: callback,
			);
			return;
		}
		const pending = super.connect();
		if (!complete) return pending;
		return pending.then(
			(client) => {
				complete(false);
				return client;
			},
			(error: unknown) => {
				complete(true);
				throw error;
			},
		);
	}
}
