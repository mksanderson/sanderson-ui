# sanderson-ui

The workspace runs its existing Angular 19 builder targets via Angular DevKit's
Architect CLI. It does not install the full `@angular/cli` package, which
previously brought vulnerable copies of `tar` into the development lockfile.

```sh
npm ci
npm run build      # production library build
npm run package    # build and create a local .tgz; does not publish
npm start          # demo application
npm test -- --no-watch
```

For other existing targets, use `npm exec -- architect project:target:configuration`.
Architect runs workspace targets; it does not provide Angular CLI commands like
`ng generate` or `ng update`. The library's Angular peer dependencies are unchanged.
