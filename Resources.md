> Articles, books, tools, and tutorials&mdash;with descriptions and refactoring catalog entries whenever available&mdash;to help you reduce software complexity and design debt.

## Table of contents

<!-- toc -->

- [1. Articles](#1-articles)
  * [1.1. Abstract syntax trees (ASTs)](#11-abstract-syntax-trees-asts)
  * [1.2. Refactoring](#12-refactoring)
- [2. Books](#2-books)
- [3. Tools](#3-tools)
- [4. Training and tutorials](#3-training-and-tutorials)

<!-- tocstop -->

<!-- tocend -->

## 1. Articles

### 1.1. Abstract syntax trees (ASTs)

1. [ESTree AST Descriptor Syntax](https://github.com/gregswindle/eslint-plugin-crc/wiki/ESTree-AST-Descriptor-Syntax)

    _Description:_

    > This document specifies the extensions to the core ESTree AST types to support the ES5, ES6 (ES2015), ES7 (ES2016), and ES8 (2017) grammars.

### 1.2. Refactoring

1. [Software Complexity: The Art of Naming](https://hackernoon.com/software-complexity-naming-6e02e7e6c8cb)

    _Description:_

    > What do function names imply? Why are some classes so confusing? When should we split functions? Good writing is an exercise in empathy and most of it comes down to good naming.

    _Refactoring catalog entries:_

    > * [Extract Class](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#extract-class) and [Extract Interface](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#extract-interface)
    > ¬
    > [Inline Class](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#inline-class)
    > * [Extract Method](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#extract-method)
    > ¬
    > [Inline Method](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#inline-method)
    > * [Extract Variable](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#extract-variable)
    > ¬
    > [Inline Temp](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#inline-temp)
    > * [Introduce Named Parameter](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#introduce-named-parameter)
    > ¬
     [Remove Named Parameter](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#remove-named-parameter)
    > * [Rename Method](https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#rename-method)


## 2. Books

> Nothing here, yet!

## 3. Tools

> Software designed to eliminate technical/design debt and reduce complexity.

<table>
<caption><code>eslint-plugin-crc</code> relies on the following dependencies.</caption>
<thead>
<tr>
<th><strong>Dependency</strong></th>
<th><strong>Description</strong></th>
<th><strong>Version</strong></th>
<th><strong>License</strong></th>
<th><strong>Type</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://github.com/trentm/node-bunyan#readme">bunyan@1.8.12</a></td>
<td>a JSON logging library for node.js services</td>
<td>1.8.12</td>
<td>MIT</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://github.com/eslint/doctrine">doctrine@2.1.0</a></td>
<td>JSDoc parser</td>
<td>2.1.0</td>
<td>Apache-2.0</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://github.com/jared-stilwell/escomplex">escomplex@2.0.0-alpha</a></td>
<td>Software complexity analysis of JavaScript-family abstract syntax trees.</td>
<td>2.0.0-alpha</td>
<td>MIT</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://eslint.org" rel="nofollow">eslint@4.16.0</a></td>
<td>An AST-based pattern checker for JavaScript.</td>
<td>4.16.0</td>
<td>MIT</td>
<td>production</td>
</tr>
<tr>
<td><a href="http://github.com/eslint/eslint-scope">eslint-scope@3.7.1</a></td>
<td>ECMAScript scope analyzer for ESLint</td>
<td>3.7.1</td>
<td>BSD-2-Clause</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://github.com/eslint/espree">espree@3.5.2</a></td>
<td>An Esprima-compatible JavaScript parser built on Acorn</td>
<td>3.5.2</td>
<td>BSD-2-Clause</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://github.com/jrfeenst/esquery#readme">esquery@1.0.0</a></td>
<td>A query library for ECMAScript AST using a CSS selector like query language.</td>
<td>1.0.0</td>
<td>BSD</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://lodash.com/" rel="nofollow">lodash@4.17.4</a></td>
<td>Lodash modular utilities.</td>
<td>4.17.4</td>
<td>MIT</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://github.com/sindresorhus/meow#readme">meow@4.0.0</a></td>
<td>CLI app helper</td>
<td>4.0.0</td>
<td>MIT</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://github.com/stephenhandley/requireindex#readme">requireindex@1.1.0</a></td>
<td>Write minimal node index.js files that require and export siblings by file basename</td>
<td>1.1.0</td>
<td>MIT</td>
<td>production</td>
</tr>
<tr>
<td><a href="https://github.com/babel/babel/tree/master/packages/babel-register">babel-register@6.26.0</a></td>
<td>babel require hook</td>
<td>6.26.0</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/bithound/cli.bithound.io">bithound@1.7.0</a></td>
<td>Commands for interacting with bitHound: <a href="https://bithound.io" rel="nofollow">https://bithound.io</a></td>
<td>1.7.0</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="http://chaijs.com" rel="nofollow">chai@4.1.2</a></td>
<td>BDD/TDD assertion library for node.js and the browser. Test framework agnostic.</td>
<td>4.1.2</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/nickmerwin/node-coveralls#readme">coveralls@3.0.0</a></td>
<td>takes json-cov output into stdin and POSTs to coveralls.io</td>
<td>3.0.0</td>
<td>BSD-2-Clause</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/clenemt/docdash#readme">docdash@0.4.0</a></td>
<td>A clean, responsive documentation template theme for JSDoc 3 inspired by lodash and minami</td>
<td>0.4.0</td>
<td>Apache-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/mozfreddyb/eslint-config-scanjs#readme">eslint-config-scanjs@1.0.0-beta4</a></td>
<td>umbrella config to get scanjs-like functionality from eslint</td>
<td>1.0.0-beta4</td>
<td>MPL-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/sindresorhus/eslint-config-xo-space#readme">eslint-config-xo-space@0.17.0</a></td>
<td>ESLint shareable config for XO with 2-space indent</td>
<td>0.17.0</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/benmosher/eslint-plugin-import">eslint-plugin-import@2.8.0</a></td>
<td>Import with sanity.</td>
<td>2.8.0</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/gajus/eslint-plugin-jsdoc#readme">eslint-plugin-jsdoc@3.3.1</a></td>
<td>JSDoc linting rules for ESLint.</td>
<td>3.3.1</td>
<td>BSD-3-Clause</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/mozfreddyb/eslint-plugin-no-unsafe-innerhtml/">eslint-plugin-no-unsafe-innerhtml@1.0.16</a></td>
<td>custom ESLint rule to disallows unsafe innerHTML, outerHTML and insertAdjacentHTML</td>
<td>1.0.16</td>
<td>MPL-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/mozilla/eslint-plugin-no-unsanitized/">eslint-plugin-no-unsanitized@2.0.2</a></td>
<td>ESLint rule to disallow unsanitized code</td>
<td>2.0.2</td>
<td>MPL-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/mysticatea/eslint-plugin-node#readme">eslint-plugin-node@5.2.1</a></td>
<td>Additional ESLint's rules for Node.js</td>
<td>5.2.1</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/xjamundx/eslint-plugin-promise#readme">eslint-plugin-promise@3.6.0</a></td>
<td>Enforce best practices for JavaScript promises</td>
<td>3.6.0</td>
<td>ISC</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/mozfreddyb/eslint-plugin-scanjs-rules/">eslint-plugin-scanjs-rules@0.2.1</a></td>
<td>ESLint plugin that contains ScanJS rules</td>
<td>0.2.1</td>
<td>MPL-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/nodesecurity/eslint-plugin-security#readme">eslint-plugin-security@1.4.0</a></td>
<td>Security rules for eslint</td>
<td>1.4.0</td>
<td>Apache-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/xjamundx/eslint-plugin-standard#readme">eslint-plugin-standard@3.0.1</a></td>
<td>ESlint Plugin for the Standard Linter</td>
<td>3.0.1</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/sindresorhus/eslint-plugin-unicorn#readme">eslint-plugin-unicorn@3.0.1</a></td>
<td>Various awesome ESLint rules</td>
<td>3.0.1</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/Rantanen/eslint-plugin-xss#readme">eslint-plugin-xss@0.1.9</a></td>
<td>Validates XSS related issues of mixing HTML and non-HTML content in variables.</td>
<td>0.1.9</td>
<td>ISC</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/jsdoc3/jsdoc#readme">jsdoc@3.5.5</a></td>
<td>An API documentation generator for JavaScript.</td>
<td>3.5.5</td>
<td>Apache-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/iShafayet/lec">lec@^1.0.1</a></td>
<td>Command Line Wrapper for Line Ending Corrector (An utility that makes sure your files have consistent line endings)</td>
<td>1.0.1</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/DavidWells/markdown-magic#readme">markdown-magic@0.1.20</a></td>
<td>Automatically update markdown files with content from external sources</td>
<td>0.1.20</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/camacho/markdown-magic-dependency-table#readme">markdown-magic-dependency-table@1.3.2</a></td>
<td>Generate table of information about dependencies automatically in markdown</td>
<td>1.3.2</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/camacho/markdown-magic-package-scripts#readme">markdown-magic-package-scripts@1.2.1</a></td>
<td>Print list of scripts in package.json with descriptions</td>
<td>1.2.1</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://mochajs.org" rel="nofollow">mocha@5.0.0</a></td>
<td>simple, flexible, fun test framework</td>
<td>5.0.0</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="http://nodemon.io" rel="nofollow">nodemon@1.14.11</a></td>
<td>Simple monitor script for use during development of a node.js app.</td>
<td>1.14.11</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/nodesecurity/nsp#readme">nsp@3.1.0</a></td>
<td>The Node Security (nodesecurity.io) command line interface</td>
<td>3.1.0</td>
<td>Apache-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/istanbuljs/nyc#readme">nyc@11.4.1</a></td>
<td>the Istanbul command line interface</td>
<td>11.4.1</td>
<td>ISC</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/xavi-/node-properties-parser#readme">properties-parser@0.3.1</a></td>
<td>A parser for .properties files written in javascript</td>
<td>0.3.1</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/semantic-release/semantic-release#readme">semantic-release@12.2.2</a></td>
<td>Automated semver compliant package publishing</td>
<td>12.2.2</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/jupiter/simple-mock">simple-mock@0.8.0</a></td>
<td>Super simple stubs and spies with 1-step sandbox restore</td>
<td>0.8.0</td>
<td>MIT</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/snyk/snyk#readme">snyk@1.69.1</a></td>
<td>snyk library and cli utility</td>
<td>1.69.1</td>
<td>Apache-2.0</td>
<td>dev</td>
</tr>
<tr>
<td><a href="https://github.com/conventional-changelog/standard-version#readme">standard-version@4.3.0</a></td>
<td>replacement for <code>npm version</code> with automatic CHANGELOG generation</td>
<td>4.3.0</td>
<td>ISC</td>
<td>dev</td>
</tr></tbody></table>

## 4. Training and tutorials

> Nothing here, yet!

<!-- ⛔️ Link references ⛔️  -->
[refactor-cat-class-extraction-url]: https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#class-extraction
[refactor-cat-composing-methods-url]: https://github.com/gregswindle/eslint-plugin-crc/wiki/Refactorings-by-category#composing-methods
