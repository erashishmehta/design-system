# Commit-based releases

Use Conventional Commit messages for changes that affect the design-system
package. For example:

```text
fix: correct Loader accessibility label
feat: add Loader atom
feat!: replace the Button color API
```

Use `fix:` for patch releases, `feat:` for minor releases, and `!` or a
`BREAKING CHANGE:` footer for major releases. Merge the change to `main`; after
CI passes, Release Please creates or updates a release PR. Merge that PR to
update the version and changelog and create the GitHub tag and Release. The
package is not published to npm.

When squash-merging a pull request, make its final commit title a Conventional
Commit (for example, `feat: add Loader atom`), because Release Please reads the
commit message to determine the version bump.

Configure the `RELEASE_TOKEN` repository secret with Contents, Issues, and Pull
requests read/write access so the release PR triggers CI checks.
