# Security Policy

## Reporting a vulnerability

Please do not open a public GitHub issue for security vulnerabilities.

Report issues privately to the maintainers with:

- A description of the vulnerability and its potential impact.
- Steps to reproduce or a proof of concept.
- Affected routes, files, or dependencies.

We will acknowledge the report and work on a fix before any public disclosure.

## Security practices

- Dependencies are reviewed through Dependabot and `npm audit`.
- Static analysis runs via CodeQL on pushes, pull requests, and a weekly schedule.
- Pull requests run linting, TypeScript type checking, production builds, and dependency review.
