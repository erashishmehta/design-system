# Changesets

Add a changeset for each pull request that changes the versioned design-system
package. Choose `patch` for a fix, `minor` for a backward-compatible feature,
or `major` for a breaking change:

```md
---
"@erashishmehta/design-system": patch
---

Describe the user-facing change.
```

After a pull request with changesets is merged to `main`, CI creates or updates
a **Version Packages** pull request. Review and merge it to update the package
version and changelog and create a version tag and GitHub Release. This
repository does not publish the package to npm.

The release workflow uses the `RELEASE_TOKEN` repository secret so checks run
for the generated pull request. Configure a fine-grained token with Contents
and Pull requests read/write access for this repository.
