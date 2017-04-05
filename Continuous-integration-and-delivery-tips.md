The `scripts` property of a `package.json` provides many useful commands for automating build, test, and deploy tasks. This repository uses the following scripts to automate test and build tasks.

> :white_check_mark: **All scripts are optional, but recommended**. You don't have to use _any_ of these scripts. Omitting one or all will do no harm (but it won't help much, either).

> :white_check_mark: **Task-runners are not required**. You can execute these tasks without additional task-running frameworks like `grunt` or `gulp`.

> :information_source: **Reference** the article [`npm-scripts`: How npm handles the "scripts" field](https://docs.npmjs.com/misc/scripts) for more information.

## 1. Testing with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `npm test` command runs these scripts in the following order:

1. `pretest` runs before any specs are executed
2. `test` executes your specs
3. `posttest` executes follow-up tasks, e.g., [`nsp`](https://www.npmjs.com/package/nsp)

## 2. Versioning with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `npm version` command runs these scripts in the following order:

1. `preversion`
2. `version`
3. `postversion`

### 2.1. Organize before you bump

Versioning requires coordinating several configuration management tasks that you don't want to try and remember. (Trust me.)

> ###### :white_check_mark: Recommended CHANGELOG workflow
>
> 1. Make changes
> 2. Commit those changes
> 3. Make sure Travis turns green
> 4. Bump version in package.json
> 5. conventionalChangelog
> 6. Commit package.json and CHANGELOG.md files
> 7. Tag
> 8. Push
>
> **Reference** [`conventional-changelog-cli`:
 Recommended workflow](https://www.npmjs.com/package/conventional-changelog-cli#recommended-workflow) for details.

### 2.2.  `npm version`

> :white_check_mark: This command executes the `preversion`, `version`, and `postversion` scripts in sequence. It also bumps your `package.json`'s version.

```
$ npm version patch --force -m "v%s"
```

> :information_source: `npm version` is part of the Node package manager. Run `npm version --help` at the root of your project before you go crazy with it.

###### References

* ["Update package.json version automatically."](http://stackoverflow.com/a/39396977)
* `package.json`'s [`preversion`](https://github.com/gregswindle/eslint-plugin-crc/blob/develop/package.json#L40) and [`postversion`](https://github.com/gregswindle/eslint-plugin-crc/blob/develop/package.json#L42) scripts

### 2.3. Remove a tag

You can use the git tag command to put a permanent marker on a specific commit. Later, you can use the tag to compare the tagged commit to other, future commits in the future. When you push to your remote repository, the tag goes along.

For example, if you have created a tag called v0.1.4 in a Git repository you would remove it from your repository by executing the following two commands:

```bash
$ git tag -d v0.1.4
$ git push origin :refs/tags/v0.1.4
```

### 2.4. Rename a tag

First, create `NEW` as an alias of `OLD`:  

```
$ tag NEW OLD
```

Then, delete OLD:

```
$ tag -d OLD
```
###### Reference

["How do you rename a git tag?"](http://stackoverflow.com/a/1873932)

## 3. Branching

When you're finished with a branch -- i.e., there has been a merged pull request -- you should delete your working branch.

### 3.1. Add a remote

In most cases, the first clone or fork of a `git` repos creates a `remote` with the alias `origin`. Sometimes our Verizon colleagues won't have access to GitHub.com, however. In those cases, we can create another `remote` and point it to Verizon's internal `Bitbucket` repositories.

> :white_check_mark: **Standard naming conventions for Verizon remotes**
> If `origin` isn't pointing at an internal Verizon repos, keep it simple, and use `vz` as your alternate remote alias.
> BTW, there is no standard naming convention for this scenario, yet. :neutral_face:

```
$ git remote add vz <remote-uri>
# Verify the new remote
$ git remote -v
```

###### Reference

[Adding a Remote](https://help.github.com/articles/adding-a-remote/)

### 3.2. Change a remote's URL

If you want to change `origin`'s repository:

```
$ git remote set-url origin <new-url>
```

###### Reference

[Changing a remote's URL](https://help.github.com/articles/changing-a-remote-s-url/)

### 3.3. Delete a _local_ branch

```
$ git branch -d <branch_name>
```

### 3.4. Delete a _remote_ branch

```
$ git push origin --delete <branch_name>
```

## 4. Delivery with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

Once all features are done, done, and done for [MVP 1](https://github.com/gregswindle/eslint-plugin-crc/milestone/1), I'll bump the project to [semantic version](http://semver.org/) 1.0.0 and publish the project on the public [npm registery](https://www.npmjs.com/).

> :information_source: The wiki page [**Semantic versioning**](Semantic-versioning) explains how this project versions its product.
