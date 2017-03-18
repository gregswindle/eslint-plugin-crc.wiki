## Continuous integration (CI) tips with Node.js

### 1. Run test and deploy tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `scripts` property of a `package.json` provides many useful commands for automating build, test, and deploy tasks. This repository uses the following scripts to automate test and build tasks.

> :white_check_mark: **All scripts are optional, but recommended**. You don't have to use _any_ of these scripts. Omitting one or all will do no harm (but it won't help much, either).

> :white_check_mark: **Task-runners are not required**. You can execute these tasks without additional task-running frameworks like `grunt` or `gulp`.

> :information_source: **Reference** the article [`npm-scripts`: How npm handles the "scripts" field](https://docs.npmjs.com/misc/scripts) for more information.

#### 1.1. `test` tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `npm test` command runs these scripts in the following order:

* `pretest`
* `test`
* `posttest`

## 2. Continuous delivery (CD) tips with Node.js

#### 2.1. `version` tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

The `npm version` command runs these scripts in the following order:

* `preversion`
* `version`
* `postversion`

#### 2.2. `publish` (delivery) tasks with [`npm-scripts`](https://docs.npmjs.com/misc/scripts)

Once all features are done, done, and done for [MVP 1](https://github.com/gregswindle/eslint-plugin-crc/milestone/1), I'll bump the project to [semantic version](http://semver.org/) 1.0.0 and publish the project on the public [npm registery](https://www.npmjs.com/).
