import { loadEnvConfig } from "@next/env";
import { createConfig, envConfigProvider, objectConfigProvider } from "@gotch/nextsignal";

// Load root .env files for runtimes that do not run inside Next.js, such as
// `npm run worker`, ORM config files, and one-off scripts.
loadEnvConfig(process.cwd());

const defaultConfig = {
  app: {
    name: "MoodMap",
    environment: "development"
  },
  logging: {
    level: "info"
  },
  worker: {
    enabled: false
  }
};

export const config = createConfig({
  providers: [
    objectConfigProvider(defaultConfig, "defaults"),
    envConfigProvider({ prefix: "NEXTSIGNAL_" })
  ]
});
