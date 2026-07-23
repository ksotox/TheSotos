import { defineConfig } from "astro/config";

const repository = process.env.GITHUB_REPOSITORY ?? "YOUR_GITHUB_USERNAME/usvi-honeymoon-interactive-guide";
const [owner, repo] = repository.split("/");
const isUserSite = repo === `${owner}.github.io`;

export default defineConfig({
  output: "static",
  site: isUserSite
    ? `https://${owner}.github.io`
    : `https://${owner}.github.io/${repo}`,
  base: isUserSite ? undefined : `/${repo}`,
  trailingSlash: "always",
  build: {
    format: "directory"
  }
});
