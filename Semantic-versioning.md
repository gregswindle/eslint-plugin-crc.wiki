## How this project uses Semantic Versioning (semver)

This product uses the [Semantic Versioning 2.0 specification](http://semver.org/) for communicating changes by type to both humans and software agents.

### 1. Bump principles

> :white_check_mark: **Bumps** are `major`, `minor`, or `patch` increments.

#### 1.1. Bumps are not related to releases

This project increments its product's semver without regard to a release.

#### 1.2. One change, one bump

Every change intended for the `master` branch must have an associated semver increment.

> :person_with_pouting_face: **Am I bumping promiscuously?**

> Nah. If we can agree that release versions - aka "marketing" versions - serve a separate purpose from semver, then it makes sense that semver strictly reflects software product changes.

> Remember, semver is not only for humans, but also dependency management user-agents.

### 2. Rules and guidelines

#### 2.1. Every change is tagged

No matter what: each `patch`, `minor`, and `major` change has an associated tag in Git.

#### 2.2. Every change is logged

Likewise, all changes are recorded and published in a running CHANGELOG.

> :white_check_mark: This project uses the angular preset for [`conventional-changelog`](https://github.com/conventional-changelog/conventional-changelog).

#### 2.3. Enforce strict commit message formats

In order to automatically generate meaningful CHANGELOGs, contributors must adhere to the a commit message format.

> :white_check_mark: This project follows the [angular convention](https://github.com/bcoe/conventional-changelog-standard/blob/master/convention.md) for Git commit messages.

### 3. Definitions of "change"

#### 3.1. `patch`: defect fixes, new _non-functional_ features, and refactoring changes

For example, if I add CI/CD stuff to the project or fix a defect, each addition or fix includes a `patch` bump.

#### 3.2. `minor`: new features and reversions

Likewise, once I've completed a milestone, I bump the `minor` version. For example, if an MVP release consists of four milestones, then there will be four `minor` version increments. In other words, if we start at

> `1.0.0`

and add four features before the republishing on npm, the next public version of the product will be

> `1.4.0`

#### 3.3. `major`: breaking changes

If a change at any point during a development iteration results in backwards incompatibility, the `major` version will be incremented.

#### 3.4. The `1.0.0` release exception

The only exception to this approach will be the initial launch of the product, which will be versioned at 1.0.0. Anything before or after the 1.0.0 release will resume following the aforementioned principles, rules, and guidelines.

## 2. Release versions vs. semantic versions

This product does not make a distinction between release versions and semantic versions, since its target users/consumers are

* Software developers
* Software architects and designers
* Build, test, and integration engineers

If this product were targeting lay-people or a larger consumer base, I would also use a simpler "release version", e.g., an integer with a release date. But I ain't.
