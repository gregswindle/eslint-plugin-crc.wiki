## Continuous integration (CI) tips with Node.js

## 1. Run test and deploy tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `scripts` property of a `package.json` provides many useful commands for automating build, test, and deploy tasks. This repository uses the following scripts to automate test and build tasks.

> :white_check_mark: **All scripts are optional, but recommended**. You don't have to use _any_ of these scripts. Omitting one or all will do no harm (but it won't help much, either).

> :white_check_mark: **Task-runners are not required**. You can execute these tasks without additional task-running frameworks like `grunt` or `gulp`.

> :information_source: **Reference** the article [`npm-scripts`: How npm handles the "scripts" field](https://docs.npmjs.com/misc/scripts) for more information.

### 1.1. `test` tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `npm test` command runs these scripts in the following order:

* `pretest`
* `test`
* `posttest`

## 2. Versioning tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `npm version` command runs these scripts in the following order:

* `preversion`
* `version`
* `postversion`

### 2.1.  `npm version`

> :white_check_mark: This command executes the `preversion`, `version`, and `postversion` scripts in sequence.

```
$ npm version patch --force -m "%s"
```

###### References

* ["Update package.json version automatically."](http://stackoverflow.com/a/39396977)
* `package.json`'s [`preversion`](https://github.com/gregswindle/eslint-plugin-crc/blob/develop/package.json#L40) and [`postversion`](https://github.com/gregswindle/eslint-plugin-crc/blob/develop/package.json#L42) scripts

### 2.2. Remove a tag

You can use the git tag command to put a permanent marker on a specific commit. Later, you can use the tag to compare the tagged commit to other, future commits in the future. When you push to your remote repository, the tag goes along.

For example, if you have created a tag called v0.1.4 in a Git repository you would remove it from your repository by executing the following two commands:

```bash
$ git tag -d v0.1.4
$ git push origin :refs/tags/v0.1.4
```

### 2.3. Rename a tag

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

## 3. Branch removal

When you're finished with a branch -- i.e., there has been a merged pull request -- you should delete your working branch.

### 3.1. Delete a _local_ branch

```
$ git branch -d <branch_name>
```

### 3.2. Delete a _remote_ branch

```
$ git push origin --delete <branch_name>
```

## 4. Delivery tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

Once all features are done, done, and done for [MVP 1](https://github.com/gregswindle/eslint-plugin-crc/milestone/1), I'll bump the project to [semantic version](http://semver.org/) 1.0.0 and publish the project on the public [npm registery](https://www.npmjs.com/).
