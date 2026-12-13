# Changesets

Add a changeset for each pull request that changes the published design-system
package. Choose `patch` for a fix, `minor` for a backward-compatible feature,
or `major` for a breaking change:

```md
---
"@erashishmehta/design-system": patch
---

Describe the user-facing change.
```

After the pull request is merged to `main`, CI applies pending changesets,
updates the package version and changelog, creates a version tag, and publishes
a GitHub Release. This repository does not publish the package to npm.
