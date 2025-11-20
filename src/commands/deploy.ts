import { Command } from "commander";
import { logger } from "@appneural/cli-shared";
import { withTelemetry } from "@appneural/cli-shared";
import { withSpinner } from "@appneural/cli-shared";
import { ValidationError } from "@appneural/cli-shared";
import { deployToTarget } from "../services/deploy.service.js";

const TARGETS = new Set(["aws", "vercel", "railway", "render"]);
const ENVS = new Set(["dev", "staging", "prod"]);

export function registerDeployCommands(program: Command): void {
  program
    .command("deploy")
    .description("Run an APPNEURAL deployment")
    .requiredOption("--target <provider>", "Deployment target")
    .requiredOption("--env <environment>", "Deployment environment")
    .action((opts) =>
      withTelemetry("deploy:run", async () => {
        const target = String(opts.target);
        const environment = String(opts.env);
        if (!TARGETS.has(target)) {
          throw new ValidationError("APPNEURAL target not supported", { target });
        }
        if (!ENVS.has(environment)) {
          throw new ValidationError("APPNEURAL environment not supported", { environment });
        }
        await withSpinner("Running APPNEURAL deployment", async () => deployToTarget(target, environment));
        logger.success(`APPNEURAL deployed to ${target} (${environment})`);
      })
    );
}
