# GitHub Setup and Deployment

## 1. Create the repository

Recommended repository name:

```text
usvi-honeymoon-interactive-guide
```

Use a public repository on GitHub Free, or a plan that supports Pages for the chosen repository visibility.

## 2. Push the project

```bash
git init
git add .
git commit -m "Initial USVI honeymoon guide architecture"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/usvi-honeymoon-interactive-guide.git
git push -u origin main
```

## 3. Enable Pages

1. Open the repository on GitHub.
2. Select **Settings**.
3. Select **Pages** under Code and automation.
4. Under Build and deployment, choose **GitHub Actions**.
5. Open the Actions tab and run **Deploy Astro site to GitHub Pages** if it did not start automatically.

## 4. Optional API secret

1. Open **Settings → Secrets and variables → Actions**.
2. Create a repository secret:
   - Name: `SKYSCANNER_API_KEY`
   - Value: approved partner key
3. Do not add the key to `.env.example`, source JSON or browser JavaScript.

## 5. Custom domain

For a custom domain:

1. Configure the custom domain in GitHub Pages settings.
2. Add `public/CNAME` with only the domain.
3. Set the Astro `site` value to the custom domain.
4. Remove the project-repository `base` value when the custom domain serves from root.

## 6. Verification

Confirm:

- All navigation routes work from the project subpath.
- The Actions build passes.
- The deployed site contains no `.env`, raw provider response or API key.
- Scenario prices remain visibly labeled.
- The requested dates remain December 20–25, 2026.
