# CRC Model Report

> Object count: 12. _Generated on 2018-02-14T15:40:06.104Z_.

## Table of contents

- [Object astConfig](#object-astconfig)
- [class CrcClass](#class-crcclass)
- [class CrcCodebase](#class-crccodebase)
- [class CrcContext](#class-crccontext)
- [class CrcMeta](#class-crcmeta)
- [class CrcModel](#class-crcmodel)
- [class CrcReporter](#class-crcreporter)
- [class CrcResponsibility](#class-crcresponsibility)
- [Object crc](#object-crc)
- [class NodeManager](#class-nodemanager)
- [Object prototypable](#object-prototypable)
- [class SourceCodeFactory](#class-sourcecodefactory)

## CRC Models

<a name="object-astconfig"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object"
            title="The Object constructor creates an object wrapper.">Object</a><code>astConfig</code></samp>

<samp>extends</samp> <code>astConfig</code>

</h3>
<blockquote>
`eslint-plugin-crc`&#39;s default Espree AST parsing options.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>astConfig</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
/**
 * `eslint-plugin-crc`'s default Espree AST parsing options.
 *
 * @constant
 * @type {object}
 * @name astConfig
 * @property {boolean} attachComment - Attach comments to the closest relevant
 *  node as leadingComments and trailingComments.
 * @property {boolean} comment - Create a top-level comments array containing
 *  all comments.
 * @property {object} ecmaFeatures
 * @property {boolean} ecmaFeatures.experimentalObjectRestSpread - Allow
 *  experimental object rest/spread.
 * @property {boolean} ecmaFeatures.globalReturn - Enable return in global
 *  scope.
 * @property {boolean} ecmaFeatures.impliedStrict - Enable implied strict mode
 *  (if ecmaVersion >= 5).
 * @property {boolean} ecmaFeatures.jsx - Enable JSX parsing.
 * @property {number} ecmaVersion - Specify the version of ECMAScript syntax
 *  you want to use. Valid versions are:
 *
 * * 3
 * * 5 (default)
 * * 6 (2015)
 * * 7 (2016)
 * * 8 (2017)
 * * 9
 *
 * You can also set to 2015 (same as 6), 2016 (same as 7), or 2017
 * (same as 8) to use the year-based naming.
 * @property {boolean} loc - Attach line/column location information to each
 *  node.
 * @property {boolean} range - Attach range information to each node.
 * @property {enum} sourceType - Specify which type of script you're parsing
 *  (script or module, default is script).
 * @property {boolean} tokens - Create a top-level tokens array containing
 *  all tokens. `tokens` must be set to `true` in order for CRC models to
 *  maintain a list of "references", i.e., where they themselves are referenced.
 *
 * @see module:eslint-plugin-crc/crc
 */

const astConfig = {

  "attachComment": true,

  "comment": true,

  "ecmaFeatures": {

    "experimentalObjectRestSpread": true,

    "globalReturn": true,

    "impliedStrict": true,

    "jsx": true
  },

  "ecmaVersion": 6,

  "loc": true,

  "range": true,

  "sourceType": "module",

  "tokens": true
};

/**
 * @alias astConfig
 */

module.exports = Object.freeze(astConfig);

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>astConfig</code> is referenced <em>4</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/ast-config.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-crcclass"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CrcClass</code></samp>

</h3>
<blockquote>
Create CrcClass.prototype.constructor parameters.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CrcClass</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const CrcMeta = require("./crc-meta");
const CrcResponsibility = require("./crc-responsibility");
const SourceCodeFactory = require("./source-code-factory");
const prototypable = require("./prototypable");
const {
  get,
  invoke
} = require("lodash");

const defaultConstructorParams = {
  "code": SourceCodeFactory.nullObject,
  "meta": CrcMeta.nullObject,
  "name": null,
  "superClass": null
};

/**
 * Create CrcClass.prototype.constructor parameters.
 *
 * @param {CrcContext} context - A CrcContext object.
 *
 * @returns {type} Constructor parameters for a new CrcContext.
 * @ignore
 * @private
 */

const createParamsFromCrcContext = (context) => {
  const code = get(context, "code");
  const nodes = get(context, "nodes");
  const firstNode = get(invoke(nodes, "values().next()"), "value");
  const proto = prototypable.getPrototypeOf(context);
  const name = get(firstNode, "name") || proto.name;

  return {
    code,
    "meta": {
      context,
      "description": CrcResponsibility.descriptionFromContext(context),
      "filePath": get(context, "filePath"),
      "kind": proto.meta.kind,
      "references": prototypable.getScopeOf(context).references
    },
    name,
    "superClass": proto.superClass
  };
};

class CrcClass {
  /**
   * Create a `class` representation for use in a CrcClass
   * (Class-Responsibility-Collaboration model).
   *
   * @param {Object} [params] - A parameter object that sets all of
   * the CrcClass's properties.
   * @param {SourceCode} [params.code] - The ESLint
   * {@link http://bit.ly/2kfR79f `SourceCode`} object.
   * @param {string} [params.filePath] - The physcical path the source code
   *  file.
   * @param {CrcMeta} [params.meta] - Information about the SourceCode.
   * @param {string} [params.name] - The source code identifier of the class or
   * object to be modeled.
   * @param {array<ASTNode>} [params.references] - ESTree
   *  {@link https://goo.gl/yTwW1m#node-objects ASTNodes} with locations.
   * @param {CrcClass} [params.superClass] - The `prototype` of the object being
   * modeled. Defaults to `null`.
   * @example
   * const crcClass = new CrcClass({
   *   code: sourceCode,
   *   meta: {
   *     context,
   *     description,
   *     filePath,
   *     references
   *   },
   *   name: "Bravo",
   *   superClass: Alpha
   * });
   */

  constructor (params = defaultConstructorParams) {
    this.code = params.code;
    this.meta = params.meta;
    this.name = params.name;
    this.superClass = params.superClass;
  }

  /**
   * Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.
   *
   * @param {CrcContext} context - A summary object with information to derive
   * a CrcClass.
   * @example
   * const crcClass = CrcClass.create(context);
   * @returns {CrcClass} A summary representation of a prototypable object.
   */

  static create (context = null) {
    if (context) {
      const params = createParamsFromCrcContext(context);
      return new CrcClass(params);
    }
    return CrcClass.nullObject;
  }

  /**
   * @static
   * @description A CrcClass NullObject.
   *
   * 🔒 **Note:** `NullCrcClass` instances can **only** be created
   *  using the static getter `CrcClass.nullObject`.
   * @type NullCrcClass
   * @returns {NullCrcClass} A CrcClass NullObject.
   */

  static get nullObject () {
    /**
     * A CrcClass NullObject.
     *
     * 🔒 **Note:** `NullCrcClass` instances can **only** be created using the
     *  static getter `CrcClass.nullObject`.
     *
     * @extends CrcClass
     * @protected
     * @inner
     * @example
     * const nullCrcClass = CrcClass.nullObject;
     */

    class NullCrcClass extends CrcClass {}

    return new NullCrcClass(defaultConstructorParams);
  }
}

module.exports = CrcClass;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcClass</code> is referenced <em>17</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/crc-class.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-crccodebase"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CrcCodebase</code></samp>

</h3>
<blockquote>
Tracks contextual data for a collection of source code files.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CrcCodebase</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const CrcContext = require("./crc-context");
const {sortedUniq} = require("lodash");

const defaultConstructorParams = {
  "code": new Map(),
  "contexts": [],
  "filePaths": [],
  "nodes": new Map()
};

/**
 * Tracks contextual data for a collection of source code files.
 *
 */

class CrcCodebase {
  constructor (results) {
    Object.assign(this, defaultConstructorParams);
    this.load(results);
  }

  /**
   * Adds.
   *
   * @param {array.<Result>} results - All
   *
   * @returns {type} Description.
   */

  load (results) {
    results.forEach((result) => {
      const context = CrcContext.parse(result);
      this.contexts.push(context);
      this.filePaths.push(result.filePath);
      context.nodes.forEach((node, namespace) => {
        if (!this.nodes.has(namespace)) {
          this.nodes.set(namespace, node);
        }
      });
    });
    this.filePaths = sortedUniq(this.filePaths);
  }
}

module.exports = CrcCodebase;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcCodebase</code> is referenced <em>9</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/crc-codebase.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-crccontext"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CrcContext</code></samp>

</h3>
<blockquote>
Provides contextual information about source code.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CrcContext</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const NodeManager = require("./node-manager");
const SourceCodeFactory = require("./source-code-factory");

const defaultConstructorParams = {
  "code": SourceCodeFactory.create(),
  "filePath": null,
  "nodes": new Map()
};

/**
 * Provides contextual information about source code.
 *
 */

class CrcContext {
  constructor (params = defaultConstructorParams) {
    this.code = params.code;
    this.filePath = NodeManager.getNamespace(params.filePath);
    this.nodes = params.nodes;
  }

  /**
   * @static
   * @description A CrcContext NullObject.
   *
   * 🔒 **Note:** `NullCrcContext` instances can **only** be created
   *  using the static getter `CrcContext.nullObject`.
   * @type NullCrcContext
   * @returns {NullCrcContext} A CrcContext NullObject.
   */

  static get nullObject () {
    /**
     * A CrcContext NullObject.
     *
     * 🔒 **Note:** `NullCrcContext` instances can **only** be created using the
     *  static getter `CrcContext.nullObject`.
     *
     * @extends CrcContext
     * @protected
     * @inner
     * @example
     * const nullCrcContext = CrcContext.nullObject;
     */

    class NullCrcContext extends CrcContext {}

    return new NullCrcContext();
  }

  /**
   * Factory method for generating a CrcContext object.
   *
   * @static
   * @param {Result} result - An ESLint Rule Result.
   * with ESQuery selectors.
   * @example
   * const context = CrcContext.parse(result);
   * @returns {CrcContext} A CrcContext object.
   */

  static parse (result) {
    const code = SourceCodeFactory.parse(result);
    const {filePath} = result;
    const nodes = NodeManager.getAllNodes(
      NodeManager.getNamespace(filePath),
      code
    );

    return new CrcContext({
      code,
      filePath,
      nodes
    });
  }
}

/**
 * @alias module:eslint-plugin-crc/crc/CrcContext
 */

module.exports = CrcContext;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcContext</code> is referenced <em>9</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/crc-context.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-crcmeta"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CrcMeta</code></samp>

</h3>
<blockquote>
A summary object used for reporting.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CrcMeta</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js

const defaultConstructorParams = {
  "context": null,
  "description": "",
  "filePath": null,
  "kind": "class",
  "references": [],
  "toc": {
    "anchor": null,
    "link": null
  }
};

/**
 * A summary object used for reporting.
 *
 * @class
 */

class CrcMeta {
  /**
   * Collect metadata for CrcClasses, ESTree
   * {@link https://goo.gl/yTwW1m#node-objects ASTNodes}, and ESLint Contexts.
   *
   * @param {Object} [params] - All possible parameters.
   * @param {Context} [params.context] - The ESLint Context object.
   * @param {string} [params.description] - A summary of the object's purpose.
   * @param {string} [params.filePath] - The full path to the source code file.
   * @param {string} [params.kind] - The
   * {@link https://goo.gl/yTwW1m#node-objects ASTNode} type.
   * @param {array.<ASTNode>} [params.references] - A list of dependents.
   * @param {object} [params.toc] - Table of content links for template
   *  rendering.
   * @param {string} [params.toc.anchor] - An HTMLLinkElement string.
   * @param {string} [params.toc.link] - A slugified markdown link.
   * @constructor
   */

  constructor (params = defaultConstructorParams) {
    this.context = params.context;
    this.description = params.description;
    this.filePath = params.filePath;
    this.kind = params.kind;
    this.references = params.references;
    this.toc = params.toc;
  }

  /**
   * @static
   * @description A CrcMeta NullObject.
   *
   * 🔒 **Note:** `NullCrcMeta` instances can **only** be created
   *  using the static getter `CrcMeta.nullObject`.
   * @type NullCrcMeta
   * @returns {NullCrcMeta} A CrcMeta NullObject.
   */

  static get nullObject () {
    /**
     * A CrcMeta NullObject.
     *
     * 🔒 **Note:** `NullCrcMeta` instances can **only** be created using the
     *  static getter `CrcMeta.nullObject`.
     *
     * @extends CrcMeta
     * @protected
     * @inner
     * @example
     * const nullCrcMeta = CrcMeta.nullObject;
     */

    class NullCrcMeta extends CrcMeta {}
    return new NullCrcMeta();
  }
}

module.exports = CrcMeta;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcMeta</code> is referenced <em>3</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/crc-meta.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-crcmodel"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CrcModel</code></samp>

</h3>
<blockquote>
Default parameters for a CrcModel NullObject.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CrcModel</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const CrcClass = require("./crc-class");
const CrcMeta = require("./crc-meta");
const CrcResponsibility = require("./crc-responsibility");
const {get} = require("lodash");

/**
 * Default parameters for a CrcModel NullObject.
 *
 * @private
 */

const defaultConstructorParams = {
  "class": new CrcClass(),
  "collaborators": [],
  "meta": CrcMeta.nullObject,
  "responsibilities": []
};

/**
 * Represents a <strong>Class-Responsibility-Collaboration model</strong>,
 * which expresses the scope of an object's behaviors
 * (<strong><em>responsibilities</em></strong>) and the objects
 * it depends on to fulfill its responsibilities
 * (<strong><em>collaborators</em></strong>).
 *
 * @property {CrcClass} class - A summary representation of prototypable
 *  objects.
 * @property {array.<CrcClass>} collaborators - An array of zero or more objects
 *  required to fulfill the CrcModel#class's responsibilities.
 * @property {CrcMeta} meta - Additional information.
 * @property {array.<CrcResponsibility>} responsibilities - A list of
 * data this object must maintain and/or operations it must perform.
 * @example
 * // Pass without parameters to create a NullCrcModel object
 * const crcModel = new CrcModel();
 *
 * // Provide a CrcClass instance to reveal its responsibilities and
 * // collaborators.
 * const crcModel = new CrcModel({
 *   class
 * });
 */

class CrcModel {
  /**
   * Create a shadow Class-Responsibility-Collaboration model.
   *
   * @class
   * @param {Object} [params] - A parameter object that optionally sets all of
   * the CrcModel's properties.
   * @param {CrcClass} [params.class] - A <code>class</code> representation.
   * @param {array.<CrcClass>} [params.collaborators] - A collection of zero or
   * more CrcClasses that this object depends on.
   * @param {CrcMeta} [params.meta] - An object with meta data necessary for
   *  visually rendering the CrcModel.
   * @param {array.<CrcResponsibility>} [params.responsibilities] - A list of
   * data this object must maintain and/or operations it must perform.
   */

  constructor (params = defaultConstructorParams) {
    this.class = params.class;
    this.collaborators = params.collaborators;
    this.meta = params.meta;
    this.responsibilities =
      get(CrcResponsibility.create(params.class), "all") || [];
    CrcResponsibility.assign(this.class);
  }

  /**
   * @static
   * @description A CrcModel NullObject.
   *
   * 🔒 **Note:** `NullCrcModel` instances can **only** be created
   *  using the static getter `CrcModel.nullObject`.
   * @type NullCrcModel
   * @returns {NullCrcModel} A CrcModel NullObject.
   */

  static get nullObject () {
    /**
     * A CrcModel NullObject.
     *
     * 🔒 **Note:** `NullCrcModel` instances can **only** be created using the
     *  static getter `CrcModel.nullObject`.
     *
     * @extends CrcModel
     * @protected
     * @inner
     * @example
     * const nullCrcModel = CrcModel.nullObject;
     */

    class NullCrcModel extends CrcModel {}
    return new NullCrcModel();
  }
}

module.exports = CrcModel;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcModel</code> is referenced <em>13</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/crc-model.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-crcreporter"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CrcReporter</code></samp>

</h3>
<blockquote>
Generates an array of `CrcClasses`.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CrcReporter</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const CrcClass = require("./crc-class");
const CrcCodebase = require("./crc-codebase");
const CrcModel = require("./crc-model");

/**
 * Generates an array of `CrcClasses`.
 */

class CrcReporter {
  constructor () {
    this.crcModels = [];
    this.codebase = null;
  }

  /**
   * Create a report from all ECMAScript resources.
   *
   * @param {array.<Result>} results - A list of result objects.
   *
   * @returns {array.<CrcModel>} A list of CrcModels.
   */

  report (results) {
    this.codebase = new CrcCodebase(results);

    const crcClasses = [];
    this.codebase.contexts.forEach((context) => {
      const crcClass = CrcClass.create(context);
      crcClasses.push(crcClass);
    });

    this.crcModels = crcClasses.map((crcClass) => new CrcModel({
      "class": crcClass,
      "collaborators": [],
      "responsibilities": []
    }));

    return this.crcModels;
  }
}

module.exports = CrcReporter;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcReporter</code> is referenced <em>8</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/crc-reporter.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-crcresponsibility"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CrcResponsibility</code></samp>

</h3>
<blockquote>
Evaluates objects for declarations of intent, i.e., responsibility.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CrcResponsibility</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const doctrine = require("doctrine");
const doctrineOpts = require("./doctrine-opts");

const {first, get, isEmpty, replace} = require("lodash");

const getDescriptionFromTags = (comments) => {
  const comment = comments.find((cmt) => {
    const tags = get(cmt, "tags", []);
    return tags.find((tag) => doctrineOpts.descriptions.includes(tag.title));
  });
  const tags = get(comment, "tags", []);
  return get(first(tags), "description");
};

const getPrimaryDescription =
  (comments) => get(
    comments.find((comment) => !isEmpty(comment.description)),
    "description"
  );

/**
 * Evaluates objects for declarations of intent, i.e., responsibility.
 *
 */

class CrcResponsibility {
  constructor (crcClass) {
    this.comments = getComments(crcClass);

    // This.all = getDescriptionsFromTags(this.comments);
  }

  /**
   * A factory method that generates a
   * {@link https://github.com/eslint/doctrine doctrine} AST and
   * responsibility string (if found).
   *
   * @param {ASTNode} node - An ESLint representation of ECMAScript programming
   * elements.
   * @param {Context} context - A summary object with `SourceCode` and file info.
   * @returns {CrcResponsibility} An object with a `doctrine` AST and the
   * stated responsibility for the `node`.
   */

  static create (crcClass) {
    return new CrcResponsibility(crcClass);
  }

  static descriptionFromContext (context) {
    const cxtComments = get(context, "code.ast.comments", []);
    const comments = cxtComments.map((comment) => doctrine.parse(comment.value, {
      "recoverable": true,
      "sloppy": true,
      "unwrap": true
    }));

    const description =
      getPrimaryDescription(comments) || getDescriptionFromTags(comments);

    return replace(description, /\s+/gim, " ").trim();
  }

  static assign (crcClass) {
    setDescription(crcClass);
  }
}

const getComments = (crcClass) => {
  const comments = get(crcClass, "code.ast.comments", []);
  return comments.map((comment) => doctrine.parse(comment.value, doctrineOpts.parse));
};

const getDescription =
  (crcClass) => CrcResponsibility.descriptionFromContext(crcClass.meta.context);

/**
 * Assigns a value to CrcClass#description, if one exists in JSDoc comments.
 *
 * @param {CrcClass} crcClass - The object/class we want to describe.
 *
 * @returns {void} Void.
 *
 * @example
 * setDescription(crcClass);
 * @ignore
 * @private
 */

const setDescription = (crcClass) => {
  crcClass.meta.description = getDescription(crcClass);
};

module.exports = CrcResponsibility;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcResponsibility</code> is referenced <em>16</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/crc-responsibility.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="object-crc"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object"
            title="The Object constructor creates an object wrapper.">Object</a><code>crc</code></samp>

<samp>extends</samp> <code>requireIndex</code>

</h3>
<blockquote>
Create class-responsibilities-collaborators reporting model objects.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>crc</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
/**
 * Create class-responsibilities-collaborators
 * reporting model objects.
 *
 * @module eslint-plugin-crc/crc
 */

/*
 *---------------------------------------------------------------------------
 * Requirements
 *---------------------------------------------------------------------------
 */

const requireIndex = require("requireindex");
const crc = requireIndex(__dirname);

/*
 *----------------------------------------------------------------------------
 * Plugin Definition
 *----------------------------------------------------------------------------
 */

module.exports = crc;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>crc</code> is referenced <em>7</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/index.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-nodemanager"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>NodeManager</code></samp>

</h3>
<blockquote>
A utility object that manages {@link https://goo.gl/yTwW1m#node-objects ASTNode} identity and parsing.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>NodeManager</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const estraverse = require("estraverse");
const prototypable = require("./prototypable");
const {get} = require("lodash");

/**
 * A utility object that manages {@link https://goo.gl/yTwW1m#node-objects ASTNode} identity and parsing.
 */

class NodeManager {
  /**
   * @static getAllNodes - Provide all nodes within an `eslint.SourceCode`
   *  object.
   *
   * @param {string} namespace  The full path to a source file appended with
   *  a hash (#) to identify specific objects.
   * @param {SourceCode} sourceCode An `eslint.SourceCode` object.
   *
   * @returns {Map.<string, ASTNode>} A Map of all {@link https://goo.gl/yTwW1m#node-objects ASTNodes}, referencable by
   *  source file.
   */

  static getAllNodes (namespace, sourceCode) {
    const nodes = new Map();
    estraverse.traverse(sourceCode.ast, {
      enter (node) {
        const ns = NodeManager.getNamespace(namespace, node);
        nodes.set(ns, node);
      }
    });

    return nodes;
  }

  /**
   * @static getNamespace - Provides a unique key for {@link https://goo.gl/yTwW1m#node-objects ASTNodes} in source code
   *  files.
   *
   * @param {string} filePath - The path to the file with source code.
   * @param {ASTNode} node    - The {@link https://goo.gl/yTwW1m#node-objects ASTNode} within a source code file.
   *
   * @returns {string|null} The source code file path followed by #Identifier.name
   *  (if applicable).
   */

  static getNamespace (filePath, node) {
    if (filePath) {
      return `${filePath}${NodeManager.getNodeName(node)}`;
    }
    return null;
  }

  /**
   * @static getNodeName - Provides the name of an {@link https://goo.gl/yTwW1m#node-objects ASTNode}.
   *
   * @param {ASTNode} node - The {@link https://goo.gl/yTwW1m#node-objects ASTNode} within a source code file.
   *
   * @returns {string} The name of an {@link https://goo.gl/yTwW1m#node-objects ASTNode}, prepended by `/#`.
   */

  static getNodeName (node) {
    const nodeName = get(node, "id.name");
    if (nodeName) {
      return `/${nodeName}`;
    }
    return "";
  }
}

Object.assign(NodeManager, prototypable);

module.exports = NodeManager;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>NodeManager</code> is referenced <em>11</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/node-manager.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="object-prototypable"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object"
            title="The Object constructor creates an object wrapper.">Object</a><code>prototypable</code></samp>

<samp>extends</samp> <code>eslintScope</code>

</h3>
<blockquote>
Detect the prototype of an {@link https://goo.gl/yTwW1m#node-objects ASTNode}.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>prototypable</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const eslintScope = require("eslint-scope");
const esquery = require("esquery");
const {
  first,
  get,
  isString
} = require("lodash");

/**
 * @private
 * @ignore
 */

const nullResult = {
  "meta": {
    "kind": "Object"
  },
  "name": null,
  "superClass": {
  }
};

/**
 * @private
 * @ignore
 */

const queryContext = (context, descriptor) => first(esquery.match(
  context.code.ast,
  esquery.parse(descriptor)
));

/**
 * @private
 * @ignore
 */

const visitClass = (context) => {
  const descriptor = ":matches(ClassDeclaration, ClassExpression)";
  const node = queryContext(context, descriptor);
  return {
    "meta": {
      "kind": "class"
    },
    "name": get(node, "id.name"),
    "superClass": get(node, "superClass")
  };
};

/**
 * @private
 * @ignore
 */

const visitNewExpression = (context) => {
  const descriptor = "ExpressionStatement > [left.property.name=\"prototype\"]" +
    "[right.type=\"NewExpression\"]";
  const node = queryContext(context, descriptor);
  return {
    "meta": {
      "kind": "function"
    },
    "name": get(node, "left.object.name"),
    "superClass": get(node, "right.callee")
  };
};

/**
 * @private
 * @ignore
 */

const getSuperClass = (context, node) => {
  const superClassName = get(
    first(get(node, "declarations")),
    "id.name"
  );
  return first(esquery.match(
    context.code.ast,
    esquery.parse(`Identifier[name="${superClassName}"]`)
  ));
};

/**
 * @private
 * @ignore
 */

const visitObjectExpression = (context) => {
  const descriptor = ":matches(VariableDeclaration, AssignmentExpression" +
    "[left.property.name=\"prototype\"][right.type=\"CallExpression\"]," +
    "[right.callee.object.name=\"Object\"]" +
    "[callee.property.name=\"create\"][arguments]" +
    " [object][property.name=\"prototype\"])";
  const node = queryContext(context, descriptor);
  const superClass = getSuperClass(context, node);
  return {
    "meta": {
      "kind": "Object"
    },
    "name": get(context.nodes.get(context.filePath), "name"),
    superClass
  };
};

/**
 * @private
 * @ignore
 */

const visitPrototypeConstructor = (context) => {
  const descriptor = "AssignmentExpression" +
    "[left.property.name=\"constructor\"][right.type=\"Identifier\"]";
  const node = queryContext(context, descriptor);
  return {
    "meta": {
      "kind": "function"
    },
    "name": get(node, "left.object.object.name"),
    "superClass": get(node, "right")
  };
};

/**
 * @private
 * @ignore
 */

const getPrototypeOf = (node) => {
  let index = 0;
  const ONE = 1;
  let proto = nullResult;
  const fns = [
    visitClass,
    visitNewExpression,
    visitPrototypeConstructor,
    visitObjectExpression
  ];

  for (; index < fns.length; index += ONE) {
    proto = fns[index](node);
    if (isString(proto.name)) {
      break;
    }
  }

  return proto;
};

/**
 * @private
 * @ignore
 */

const getScopeOf = (context) => {
  const scopeManager = eslintScope.analyze(context.code.ast);
  return scopeManager.acquire(context.code.ast);
};

/**
 * Detect the prototype of an
 * {@link https://goo.gl/yTwW1m#node-objects ASTNode}.
 *
 * @name prototypable
 * @exports eslint-plugin-crc/crc/prototypable
 * @constant
 */

const prototypable = {
  /**
   * Returns a prototype {@link https://goo.gl/yTwW1m#node-objects ASTNode}.
   *
   * @param {ASTNode} node - A node to check. This node type is one of
   *   `Program`, `FunctionDeclaratikon`, `FunctionExpression`, and
   *   `ArrowFunctionExpression`.
   * @returns {ASTNode} The node's prototype.
   */

  getPrototypeOf,

  /**
   * Returns the {@link https://goo.gl/AXjJ84#scope-interface Scope} for
   * a given Context.
   *
   * @param {CrcContext} context - A CrcContext instance.
   * @returns {@link https://goo.gl/AXjJ84#scope-interface Scope} The scope.
   */

  getScopeOf
};

module.exports = prototypable;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>prototypable</code> is referenced <em>22</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/prototypable.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-sourcecodefactory"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>SourceCodeFactory</code></samp>

</h3>
<blockquote>
A helper object that generates ESLint {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode} objects.
</blockquote>
</th>
</tr>
<tr valign="top" align="left">
<th>Responsibilities</th>
<th>Collaborators</th>
</tr>
</thead>
<tbody>
<tr valign="top" align="left">
<td width="50%">
None found.

</td>
<td width="50%">
 None found.

</td>
</tr>
</tbody>
<tfoot valign="top" align="left">
<tr valign="top" align="left" width="100%">
<td bgcolor="#fcfcfc" colspan="2">
<details>
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>SourceCodeFactory</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const astConfig = require("./ast-config");
const crcLogger = require("../crc-logger");
const espree = require("espree");
const fs = require("fs-extra");
const path = require("path");
const {SourceCode} = require("eslint");

/**
 * @private
 * @ignore
 */

const toSourceString = (filePath) => fs.readFileSync(path.resolve(filePath)).toString();

/**
 * A helper object that generates ESLint
 * {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode} objects.
 *
 * @hideconstructor
 * @static
 */

class SourceCodeFactory {
  /**
   * @static Factory method for creating an ESLint SourceCode object.
   *
   * @param {string} src - The raw source code.
   * @param {AST} ast - An Abstract Syntax Tree.
   *
   * @returns {SourceCode} An ESLint {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode}
   *  object.
   */

  static create (src, ast) {
    try {
      return new SourceCode(src, ast);
    } catch (err) {
      crcLogger.error(err, "Returning a NullSourceCode object.");
    }
    return SourceCodeFactory.nullObject;
  }

  static getAst (src) {
    return espree.parse(src, astConfig);
  }

  /**
   * A {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode} NullObject.
   *
   * 🔒 **Note:** `NullSourceCode` instances can **only** be created
   *  using the static getter `SourceCode.nullObject`.
   *
   * @static
   * @type NullSourceCode
   * @returns {NullSourceCode} A
   * {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode} NullObject.
   */

  static get nullObject () {
    /**
     * An ESLint {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode} NullObject.
     *
     * 🔒 **Note:** `NullSourceCode` instances can **only** be created using the
     *  static getter `SourceCode.nullObject`.
     *
     * @extends SourceCode
     * @protected
     * @inner
     * @example
     * const nullSourceCode = SourceCode.nullObject;
     * @see {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode}
     */

    class NullSourceCode extends SourceCode {}

    const emptyCode = "";
    const nullAst = espree.parse(emptyCode, astConfig);

    return new NullSourceCode(emptyCode, nullAst);
  }

  /**
   * @static parse - Generate an ESLint
   * {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode} object from an ESLint
   * {@link  https://goo.gl/XMjsa1#the-result-object Result}
   * object's `filePath`.
   *
   * @param {Result} result - An ESLint
   * {@link  https://goo.gl/XMjsa1#the-result-object Result} object.
   *
   * @returns {SourceCode} An ESLint
   * {@link https://goo.gl/Gp7Xjs#sourcecode SourceCode} object.
   *
   * @see ESLint formatter
   * {@link  https://goo.gl/XMjsa1#the-result-object Result}
   */

  static parse (result) {
    const src = toSourceString(result.filePath);
    const ast = SourceCodeFactory.getAst(src);
    return SourceCodeFactory.create(src, ast);
  }
}

module.exports = SourceCodeFactory;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>SourceCodeFactory</code> is referenced <em>15</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

  <li>File name: <samp>[ : ]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/source-code-factory.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>