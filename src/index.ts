import { Command } from "commander";
import { registerDeployCommands } from "./commands/deploy.js";

export default function register(program: Command): void {
  registerDeployCommands(program);
}
