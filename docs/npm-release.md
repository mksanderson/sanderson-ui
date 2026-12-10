# npm releases

The package published to the public npm registry is built from
`projects/sanderson-ui`, not from the private root package. Pull requests and
manual runs of the **npm release** workflow build and validate the packed tarball.
They never publish. The workflow does not change the version in Git.

## One-time setup

After merging the workflow, add a GitHub Actions trusted publisher in the
[npm package settings](https://www.npmjs.com/package/sanderson-ui/access):

| Field | Value |
| --- | --- |
| Organization or user | `mksanderson` |
| Repository | `sanderson-ui` |
| Workflow filename | `npm-release.yml` |
| Environment name | `npm` |
| Allowed actions | Allow direct `npm publish`; no dist-tag management needed |

npm requires a first successful publish within two days of creating the trusted
publisher. Set this up when an actual release is ready, not to test a build.
No npm token is needed in GitHub. See [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/).
The GitHub `npm` environment can also be configured with required reviewers
or release-tag restrictions before enabling publishing.

## Release a version

1. Pick an unused stable version higher than the npm registry's published
   stable versions. Update `projects/sanderson-ui/package.json` in a PR
   and merge it into `master`.
2. Publish a **stable** GitHub Release with the matching tag (for example
   `v2.1.9` for package version `2.1.9`) pointing to the intended commit on
   `master`. Pushing a tag or merging the version PR alone does not publish.
3. Check the **npm release** workflow and confirm the version on npm.
   The publish job verifies and uses the tarball from the build job,
   with npm's short-lived OIDC credentials. It does not rebuild or install
   repository dependencies.

Use the GitHub workflow instead of the legacy local `npm run publish` command.
If a publish run fails, check whether the version is already on npm before
retrying. An already published version is rejected rather than overwritten.

Once the separate unit-test repair has landed, add the headless unit suite to
the build job before packing. This workflow currently gates on build and pack.
