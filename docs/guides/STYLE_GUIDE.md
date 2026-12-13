# Code style

Use TypeScript, two spaces, single quotes and descriptive names. Use PascalCase for components and classes, camelCase for functions and snake_case for API fields. Validate unknown input at the boundary and bind SQL parameters. Keep session checks on the server.

Run `npm run lint` separately in each package. The [backend Oxlint rules](../../backend/.oxlintrc.json) reject floating promises. The [frontend ESLint config](../../frontend/eslint.config.mjs) covers Next.js and TypeScript. Include empty, loading and error states for new data views. Add regression coverage for changes to access control.
