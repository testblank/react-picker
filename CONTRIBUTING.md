# Contributing

Thanks for helping improve React Picker. Contributions are welcome through GitHub pull requests.

## Set up the project

The package and its development tooling require Node.js 22.18 or newer. Install
dependencies with:

```sh
npm ci
```

Run the checks before opening a pull request:

```sh
npm run typecheck
npm test
npm run build
```

To try the demos locally, start the development server and open
`/examples/picker.html` or `/examples/multi-picker.html`:

```sh
npm run dev
```

## Open a pull request

1. Fork the repository and create a branch for your change.
2. Keep the change focused and include tests for behavior changes.
3. Update documentation when changing user-facing behavior or the public API.
4. Open a pull request against `main` and describe the motivation, implementation,
   and checks you ran.

The GitHub Actions CI workflow runs the type check, tests, and build on pull
requests for Node.js 24 and 26.
