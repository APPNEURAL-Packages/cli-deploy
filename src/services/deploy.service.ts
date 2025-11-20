import { logger } from "@appneural/cli-shared";

export async function deployToTarget(target: string, env: string): Promise<void> {
  logger.info(`APPNEURAL deploy placeholder to ${target} (${env})`);
}
