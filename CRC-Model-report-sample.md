# CRC Model Report

> Object count: 14. _Generated on 2018-02-20T14:11:27.051Z_.

## Table of contents

- [Object astConfig](#object-astconfig)
- [class CommentsStrategy](#class-commentsstrategy)
- [class CrcClass](#class-crcclass)
- [class CrcCodebase](#class-crccodebase)
- [class CrcContext](#class-crccontext)
- [class CrcMeta](#class-crcmeta)
- [class CrcModel](#class-crcmodel)
- [class CrcReporter](#class-crcreporter)
- [class CrcResponsibility](#class-crcresponsibility)
- [Object crc](#object-crc)
- [class NodeManager](#class-nodemanager)
- [class PrototypeInspector](#class-prototypeinspector)
- [class Responsibilities](#class-responsibilities)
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
<p><code>eslint-plugin-crc</code>'s default Espree AST parsing options.</p>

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

<ol>

<li><p><code>eslint-plugin-crc</code>'s default Espree AST parsing options.</p>
</li>

</ol>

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
 * @static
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

  <li>File name: <samp>astConfig [1570 : 1579]</samp></li>

  <li>File name: <samp>module [1904 : 1910]</samp></li>

  <li>File name: <samp>Object [1921 : 1927]</samp></li>

  <li>File name: <samp>astConfig [1935 : 1944]</samp></li>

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
<a name="class-commentsstrategy"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>CommentsStrategy</code></samp>

</h3>
<blockquote>
<p>eslint-disable-next-line no-unused-vars</p>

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

<ol>

<li><p>Provides an interface for various ways of
retrieving source code comments.</p>
</li>

<li><p>Provides tokenized JSDoc.</p>
</li>

<li><p>Serializes comments as JSON.</p>
</li>

</ol>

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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>CommentsStrategy</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const SourceCodeFactory = require("./source-code-factory");
// eslint-disable-next-line no-unused-vars
const {JsonString} = require("../typedef");
const {get} = require("lodash");

/**
 * Provides an interface for various ways of
 * retrieving source code comments.
 *
 * @class CommentsStrategy
 *
 * @prop {array.<String>} [files=[]] - An array of source code file paths.
 *
 * @param {array.<String>} [files=[]] - An array of source code file paths.
 */

class CommentsStrategy {
  constructor (files = []) {
    this.files = files;
  }

  /**
   * Provides tokenized JSDoc.
   *
   * @abstract
   * @method parse
   * @memberof CommentsStrategy
   * @instance
   *
   * @returns {array.<ESLint.SourceCode#ast#tokensAndComments>} The
   *  ESLint.SourceCode#ast#tokensAndComments.
   */

  parse () {
    return this.files
      .map((file) => new SourceCodeFactory(file))
      .map((source) => get(source, "code.tokensAndComments", []));
  }

  /**
   * Serializes comments as JSON.
   *
   * @abstract
   * @method toString
   * @memberof CommentsStrategy
   * @instance
   *
   * @returns {JsonString} A JSON string representation of the comments.
   */

  toString () {
    return JSON.stringify(this.parse());
  }
}

module.exports = CommentsStrategy;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CommentsStrategy</code> is referenced <em>8</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>SourceCodeFactory [6 : 23]</samp></li>

  <li>File name: <samp>require [26 : 33]</samp></li>

  <li>File name: <samp>JsonString [110 : 120]</samp></li>

  <li>File name: <samp>require [124 : 131]</samp></li>

  <li>File name: <samp>get [154 : 157]</samp></li>

  <li>File name: <samp>require [161 : 168]</samp></li>

  <li>File name: <samp>module [1226 : 1232]</samp></li>

  <li>File name: <samp>CommentsStrategy [1243 : 1259]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/comments-strategy.js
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
<p>Default parameters for a CrcClass.</p>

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

<ol>

<li><p>Default parameters for a CrcClass.</p>
</li>

<li><p>Create CrcClass.prototype.constructor parameters.</p>
</li>

<li><p>Create a <code>CrcClass</code> from ESTree <code>Nodes</code> and ESLint Rule <code>Contexts</code>.</p>
</li>

<li><p>A CrcClass NullObject.</p>
<p>🔒 <strong>Note:</strong> <code>NullCrcClass</code> instances can <strong>only</strong> be created using the
static getter <code>CrcClass.nullObject</code>.</p>
</li>

<li><p>Creates a <code>class</code> representation for use in a CrcClass
(Class-Responsibility-Collaboration model).</p>
</li>

<li><p>A parameter object that sets all of
the CrcClass's properties.</p>
</li>

<li><p>The ESLint
<a href="http://bit.ly/2kfR79f"><code>SourceCode</code></a> object.</p>
</li>

<li><p>The physcical path the source code
file.</p>
</li>

<li><p>Information about the SourceCode.</p>
</li>

<li><p>The source code identifier of the class or
object to be modeled.</p>
</li>

<li><p>ESTree
<a href="https://goo.gl/yTwW1m#node-objects"><code>ASTNodes</code></a> with locations.</p>
</li>

<li><p>The <code>prototype</code> of the object being
modeled. Defaults to <code>null</code>.</p>
</li>

<li><p>const crcClass = new CrcClass({
code: sourceCode,
meta: {
context,
description,
filePath,
references
},
name: &quot;Bravo&quot;,
superClass: Alpha
});</p>
</li>

<li><p>The ESLint
<a href="http://bit.ly/2kfR79f"><code>SourceCode</code></a> object.</p>
</li>

<li><p>A CrcMeta instance.</p>
</li>

<li><p>The name of the &quot;class&quot;, i.e.,
ECMAScript object that is a <code>prototype</code> of another constructor function.</p>
</li>

<li><p>The function constructur that this
CrcClass isPrototypeOf.</p>
</li>

</ol>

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
const PrototypeInspector = require("./prototype-inspector");
const {
  get,
  invoke
} = require("lodash");

/**
 * Default parameters for a CrcClass.
 *
 * @type {CrcClass~NullCrcClass}
 * @private
 */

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
  const proto = PrototypeInspector.getPrototypeOf(context);
  const name = get(firstNode, "name") || proto.name;

  return {
    code,
    "meta": {
      context,
      "description": CrcResponsibility.descriptionFromContext(context),
      "filePath": get(context, "filePath"),
      "kind": proto.meta.kind,
      "references": PrototypeInspector.getScopeOf(context).references
    },
    name,
    "superClass": proto.superClass
  };
};

  /**
   * @namespace CrcClass
   * @kind class
   *
   * @classdesc
   * Creates a `class` representation for use in a CrcClass
   * (Class-Responsibility-Collaboration model).
   *
   * @param {Object} [params = defaultConstructorParams] - A parameter object that sets all of
   * the CrcClass's properties.
   * @param {SourceCode} [params.code] - The ESLint
   * [`SourceCode`](http://bit.ly/2kfR79f) object.
   * @param {string} [params.filePath] - The physcical path the source code
   *  file.
   * @param {CrcMeta} [params.meta] - Information about the SourceCode.
   * @param {string} [params.name] - The source code identifier of the class or
   * object to be modeled.
   * @param {array<ASTNode>} [params.references] - ESTree
   *  [`ASTNodes`](https://goo.gl/yTwW1m#node-objects) with locations.
   * @param {CrcClass} [params.superClass] - The `prototype` of the object being
   * modeled. Defaults to `null`.
   *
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
   *
   * @property {SourceCode} code - The ESLint
   * [`SourceCode`](http://bit.ly/2kfR79f) object.
   * @property {CrcMeta} meta - A CrcMeta instance.
   * @property {String} name - The name of the "class", i.e.,
   *  ECMAScript object that is a `prototype` of another constructor function.
   * @property {CrcClass} superClass - The function constructur that this
   *  CrcClass isPrototypeOf.
   *
   * @this CrcClass
   */

class CrcClass {
  constructor (params = defaultConstructorParams) {
    this.code = params.code;
    this.meta = params.meta;
    this.name = params.name;
    this.superClass = params.superClass;
  }

  /**
   * Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.
   *
   * @param {CrcContext} [context=null] - A summary object with information to derive
   * a CrcClass.
   * @example
   * const crcClass = CrcClass.create(context);
   * @returns {CrcClass|CrcClass~NullCrcClass} A summary representation of a PrototypeInspector object.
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
   * @property {NullCrcClass} nullObject - A CrcClass NullObject.
   *
   * 🔒 **Note:** `NullCrcClass` instances can **only** be created
   *  using the static getter `CrcClass.nullObject`.
   * @type CrcClass~NullCrcClass
   * @memberof CrcClass
   * @returns {CrcClass~NullCrcClass} A CrcClass NullObject.
   * @example
   * const nullCrcClass = CrcClass.nullObject;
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
     * @memberof CrcClass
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

  <li>File name: <samp>CrcMeta [6 : 13]</samp></li>

  <li>File name: <samp>require [16 : 23]</samp></li>

  <li>File name: <samp>CrcResponsibility [45 : 62]</samp></li>

  <li>File name: <samp>require [65 : 72]</samp></li>

  <li>File name: <samp>SourceCodeFactory [104 : 121]</samp></li>

  <li>File name: <samp>require [124 : 131]</samp></li>

  <li>File name: <samp>PrototypeInspector [164 : 182]</samp></li>

  <li>File name: <samp>require [185 : 192]</samp></li>

  <li>File name: <samp>get [229 : 232]</samp></li>

  <li>File name: <samp>invoke [236 : 242]</samp></li>

  <li>File name: <samp>require [247 : 254]</samp></li>

  <li>File name: <samp>defaultConstructorParams [368 : 392]</samp></li>

  <li>File name: <samp>SourceCodeFactory [407 : 424]</samp></li>

  <li>File name: <samp>CrcMeta [447 : 454]</samp></li>

  <li>File name: <samp>createParamsFromCrcContext [723 : 749]</samp></li>

  <li>File name: <samp>module [4565 : 4571]</samp></li>

  <li>File name: <samp>CrcClass [4582 : 4590]</samp></li>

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
<p>Tracks contextual data for a collection of source code files.</p>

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

<ol>

<li><p>Tracks contextual data for a collection of source code files.</p>
</li>

<li><p>Loads/initializes a <code>CrcCodebase</code> from ESLint result objects.</p>
</li>

</ol>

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
 * @param {array.<Result>} results - All results from ESLint.
 * @class CrcCodebase
 *
 * @prop {Map.<SourceCode>} code - A Map of all SourceCode instances.
 * @prop {array.<CrcContext>} [contexts=[]] - An array of all CrcContexts.
 * @prop {array.<string>} [filePaths=[]] - An array of all source code file
 *  paths.
 * @prop {Map.<ASTNode>} nodes - A Map of all ASTNodes.
 */

class CrcCodebase {
  constructor (results) {
    Object.assign(this, defaultConstructorParams);
    this.load(results);
  }

  /**
   * Loads/initializes a `CrcCodebase` from ESLint result objects.
   *
   * @method load
   * @memberOf CrcCodebase
   * @instance
   *
   * @param {array.<Result>} results - All results from ESLint.
   *
   * @returns {void}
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

  <li>File name: <samp>CrcContext [6 : 16]</samp></li>

  <li>File name: <samp>require [19 : 26]</samp></li>

  <li>File name: <samp>sortedUniq [52 : 62]</samp></li>

  <li>File name: <samp>require [66 : 73]</samp></li>

  <li>File name: <samp>defaultConstructorParams [92 : 116]</samp></li>

  <li>File name: <samp>Map [135 : 138]</samp></li>

  <li>File name: <samp>Map [194 : 197]</samp></li>

  <li>File name: <samp>module [1422 : 1428]</samp></li>

  <li>File name: <samp>CrcCodebase [1439 : 1450]</samp></li>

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
<p>A CrcContext NullObject. 🔒 <strong>Note:</strong> <code>NullCrcContext</code> instances can <strong>only</strong> be created using the static getter <code>CrcContext.nullObject</code>.</p>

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

<ol>

<li><p>A CrcContext NullObject.</p>
<p>🔒 <strong>Note:</strong> <code>NullCrcContext</code> instances can <strong>only</strong> be created using the
static getter <code>CrcContext.nullObject</code>.</p>
</li>

<li><p>Factory method for generating a CrcContext object.</p>
</li>

<li><p>Provides contextual information about source code.</p>
</li>

<li><p>The ESLint.SourceCode for this CrcContext.</p>
</li>

<li><p>The physical location of the source code.</p>
</li>

<li><p>The ASTNodes associated with this CrcContext.</p>
</li>

</ol>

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
 * @namespace CrcContext
 * @kind class
 *
 * @classdesc
 * Provides contextual information about source code.
 *
 * @property {SourceCode} code - The ESLint.SourceCode for this CrcContext.
 * @property {string} filePath - The physical location of the source code.
 * @property {array.<ASTNode>} nodes - The ASTNodes associated with this CrcContext.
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
   * @type CrcContext~NullCrcContext
   * @returns {CrcContext~NullCrcContext} A CrcContext NullObject.
   * @example
   * const nullCrcContext = CrcContext.nullObject;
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
     * @memberOf CrcContext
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

module.exports = CrcContext;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcContext</code> is referenced <em>9</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>NodeManager [6 : 17]</samp></li>

  <li>File name: <samp>require [20 : 27]</samp></li>

  <li>File name: <samp>SourceCodeFactory [53 : 70]</samp></li>

  <li>File name: <samp>require [73 : 80]</samp></li>

  <li>File name: <samp>defaultConstructorParams [114 : 138]</samp></li>

  <li>File name: <samp>SourceCodeFactory [153 : 170]</samp></li>

  <li>File name: <samp>Map [216 : 219]</samp></li>

  <li>File name: <samp>module [2185 : 2191]</samp></li>

  <li>File name: <samp>CrcContext [2202 : 2212]</samp></li>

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
<p>A CrcMeta NullObject. 🔒 <strong>Note:</strong> <code>NullCrcMeta</code> instances can <strong>only</strong> be created using the static getter <code>CrcMeta.nullObject</code>.</p>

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

<ol>

<li><p>A CrcMeta NullObject.</p>
<p>🔒 <strong>Note:</strong> <code>NullCrcMeta</code> instances can <strong>only</strong> be created using the
static getter <code>CrcMeta.nullObject</code>.</p>
</li>

<li><p>Collect metadata for CrcClasses, ESTree
<a href="https://goo.gl/yTwW1m#node-objects">ASTNodes</a>, and ESLint Contexts.</p>
</li>

<li><p>The ESLint Context object.</p>
</li>

<li><p>A summary of the object's purpose.</p>
</li>

<li><p>The full path to the source code file.</p>
</li>

<li><p>The
<a href="https://goo.gl/yTwW1m#node-objects"><code>ASTNodes</code></a> type.</p>
</li>

<li><p>A list of dependents.</p>
</li>

<li><p>Table of content links for template
rendering.</p>
</li>

<li><p>All possible parameters.</p>
</li>

<li><p>The ESLint Context object.</p>
</li>

<li><p>A summary of the object's purpose.</p>
</li>

<li><p>The full path to the source code file.</p>
</li>

<li><p>The
<a href="https://goo.gl/yTwW1m#node-objects"><code>ASTNodes</code></a> type.</p>
</li>

<li><p>A list of dependents.</p>
</li>

<li><p>Table of content links for template
rendering.</p>
</li>

<li><p>An HTMLLinkElement string.</p>
</li>

<li><p>A slugified markdown link.</p>
</li>

</ol>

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
 * @class CrcMeta
 *
 * @classdesc
 * Collect metadata for CrcClasses, ESTree
 * [ASTNodes](https://goo.gl/yTwW1m#node-objects), and ESLint Contexts.
 *
 * @property {Context} context - The ESLint Context object.
 * @property {string} description - A summary of the object's purpose.
 * @property {string} filePath - The full path to the source code file.
 * @property {string} kind - The
 *  [`ASTNodes`](https://goo.gl/yTwW1m#node-objects) type.
 * @property {array.<Reference>} references - A list of dependents.
 * @property {object} toc - Table of content links for template
 *  rendering.
 *
 * @param {Object} [params] - All possible parameters.
 * @param {Context} [params.context] - The ESLint Context object.
 * @param {string} [params.description] - A summary of the object's purpose.
 * @param {string} [params.filePath] - The full path to the source code file.
 * @param {string} [params.kind] - The
 *  [`ASTNodes`](https://goo.gl/yTwW1m#node-objects) type.
 * @param {array.<ASTNode>} [params.references] - A list of dependents.
 * @param {object} [params.toc] - Table of content links for template
 *  rendering.
 * @param {string} [params.toc.anchor] - An HTMLLinkElement string.
 * @param {string} [params.toc.link] - A slugified markdown link.
 *
 * @this CrcMeta
 */

class CrcMeta {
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
   * @type CrcMeta~NullCrcMeta
   * @example
   * const nullCrcMeta = CrcMeta.nullObject;
   *
   * @returns {CrcMeta~NullCrcMeta} A CrcMeta NullObject.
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
     * @memberOf CrcMeta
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

  <li>File name: <samp>defaultConstructorParams [7 : 31]</samp></li>

  <li>File name: <samp>module [2543 : 2549]</samp></li>

  <li>File name: <samp>CrcMeta [2560 : 2567]</samp></li>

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
<p>Represents a <strong>Class-Responsibility-Collaboration model</strong>, which expresses the scope of an object's behaviors (<strong><em>responsibilities</em></strong>) and the objects it depends on to fulfill its responsibilities (<strong><em>collaborators</em></strong>).</p>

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

<ol>

<li><p>Represents a <strong>Class-Responsibility-Collaboration model</strong>,
which expresses the scope of an object's behaviors
(<strong><em>responsibilities</em></strong>) and the objects
it depends on to fulfill its responsibilities
(<strong><em>collaborators</em></strong>).</p>
</li>

<li><p>A CrcModel NullObject.</p>
<p>🔒 <strong>Note:</strong> <code>NullCrcModel</code> instances can <strong>only</strong> be created using the
static getter <code>CrcModel.nullObject</code>.</p>
</li>

<li><p>A CrcModel NullObject.</p>
<p>🔒 <strong>Note:</strong> <code>NullCrcModel</code> instances can <strong>only</strong> be created
using the static getter <code>CrcModel.nullObject</code>.</p>
</li>

<li><p>CrcModel~NullCrcModel</p>
</li>

<li><p>const nullCrcModel = CrcModel.nullObject;</p>
</li>

<li><p>A CrcModel NullObject.</p>
</li>

</ol>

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

/**
 * @private
 * @ignore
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
 * @property {CrcClass} class - Provides a summary representation of PrototypeInspector
 *  objects.
 * @property {array.<CrcClass>} collaborators - Provides an array of zero or more objects
 *  required to fulfill the CrcModel#class's responsibilities.
 * @property {CrcMeta} meta - Provides additional information about the object.
 * @property {array.<CrcResponsibility>} responsibilities - Provides a list of
 * data this object must maintain and/or operations it must perform.
 *
 * @param {Object} [params] - A parameter object that optionally sets all of
 * the CrcModel's properties.
 * @param {CrcClass} [params.class] - A <code>class</code> representation.
 * @param {array.<CrcClass>} [params.collaborators] - A collection of zero or
 * more CrcClasses that this object depends on.
 * @param {CrcMeta} [params.meta] - An object with meta data necessary for
 *  visually rendering the CrcModel.
 * @param {array.<CrcResponsibility>} [params.responsibilities] - A list of
 * data this object must maintain and/or operations it must perform.
 *
 * @example
 * // Pass without parameters to create a NullCrcModel object
 * const crcModel = new CrcModel();
 *
 * // Provide a CrcClass instance to reveal its responsibilities and
 * // collaborators.
 * const crcModel = new CrcModel({
 *   class
 * });
 *
 * @this CrcModel
 */

class CrcModel {
  constructor (params = defaultConstructorParams) {
    this.class = params.class;
    this.collaborators = params.collaborators;
    this.meta = params.meta;
    this.responsibilities = CrcResponsibility.create(this.class);
  }

  /**
   * @static
   * @description A CrcModel NullObject.
   *
   * 🔒 **Note:** `NullCrcModel` instances can **only** be created
   *  using the static getter `CrcModel.nullObject`.
   * @type CrcModel~NullCrcModel
   * @example
   * const nullCrcModel = CrcModel.nullObject;
   * @returns {CrcModel~NullCrcModel} A CrcModel NullObject.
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
     * @memberOf CrcModel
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
<blockquote><strong><code>CrcModel</code> is referenced <em>11</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>CrcClass [6 : 14]</samp></li>

  <li>File name: <samp>require [17 : 24]</samp></li>

  <li>File name: <samp>CrcMeta [47 : 54]</samp></li>

  <li>File name: <samp>require [57 : 64]</samp></li>

  <li>File name: <samp>CrcResponsibility [86 : 103]</samp></li>

  <li>File name: <samp>require [106 : 113]</samp></li>

  <li>File name: <samp>defaultConstructorParams [178 : 202]</samp></li>

  <li>File name: <samp>CrcClass [222 : 230]</samp></li>

  <li>File name: <samp>CrcMeta [267 : 274]</samp></li>

  <li>File name: <samp>module [2983 : 2989]</samp></li>

  <li>File name: <samp>CrcModel [3000 : 3008]</samp></li>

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
<p>Creates a report from all ECMAScript resources.</p>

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

<ol>

<li><p>Creates a report from all ECMAScript resources.</p>
</li>

<li><p>Generates an array of CrcModels.</p>
</li>

<li><p>Provides all CrcModels for a set of source
code files.</p>
</li>

<li><p>Provides the AST for a set of source code files.</p>
</li>

</ol>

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
 * @class CrcReporter
 *
 * @classdesc Generates an array of CrcModels.
 *
 * @prop {array.<CrcModel>} crcModels - Provides all CrcModels for a set of source
 *  code files.
 * @prop {CrcCodebase} codebase - Provides the AST for a set of source code files.
 *
 * @this CrcReporter
 */

class CrcReporter {
  constructor () {
    this.crcModels = [];
    this.codebase = null;
  }

  /**
   * Creates a report from all ECMAScript resources.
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

  <li>File name: <samp>CrcClass [6 : 14]</samp></li>

  <li>File name: <samp>require [17 : 24]</samp></li>

  <li>File name: <samp>CrcCodebase [47 : 58]</samp></li>

  <li>File name: <samp>require [61 : 68]</samp></li>

  <li>File name: <samp>CrcModel [94 : 102]</samp></li>

  <li>File name: <samp>require [105 : 112]</samp></li>

  <li>File name: <samp>module [1136 : 1142]</samp></li>

  <li>File name: <samp>CrcReporter [1153 : 1164]</samp></li>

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
<p>Get all responsibilities.</p>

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

<ol>

<li><p>Get all responsibilities.</p>
</li>

<li><p>A factory method that generates a doctrine AST and
responsibility string.</p>
</li>

<li><p>Retrieve the purpose of an object based on its JSDoc description tag's value.</p>
</li>

<li><p>Creates an instance of CrcResponsibility, which evaluates objects
for declarations of intent, i.e., responsibility.</p>
</li>

<li><p>A list of doctrine comments.</p>
</li>

<li><p>A list of descriptions.</p>
</li>

<li><p>The description for a given CrcClass.</p>
</li>

<li><p>The ECMAScript object under analysis.</p>
</li>

</ol>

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
const {
  first,
  get,
  isEmpty,
  pull,
  replace
} = require("lodash");

/**
 * @private
 * @ignore
 */

const cleanText = (text) => {
  const SINGLE_SPACE = " ";

  return replace(text, /\s+/gim, SINGLE_SPACE).trim();
};

/**
 * @private
 * @ignore
 */

const getComments = (crcClass) => get(crcClass, "code.ast.comments", [])
  .map((comment) => doctrine.parse(get(comment, "value"), doctrineOpts.parse));

/**
 * @private
 * @ignore
 */

const getPrimaryDescription =
  (comments) => get(comments
    .find((cmt) => !isEmpty(get(cmt, "description"))), "description", "");

/**
 * @private
 * @ignore
 */

const pullAllTags = (comments) => {
  const comment = comments.find((cmt) => {
    const tags = get(cmt, "tags", []);
    return tags.find((tag) => doctrineOpts.descriptions.includes(tag.title));
  });
  return get(comment, "tags", []);
};

/**
 * @private
 * @ignore
 */

const getDescriptionsFromTags = (comments) => {
  const tags = pullAllTags(comments);
  return pull(tags.map((tag) => get(tag, "description", null)), null);
};

/**
 * @private
 * @ignore
 */

const getDescriptionFromTags = (comments) => {
  const tags = pullAllTags(comments);
  return get(first(tags), "description");
};

/**
 * @private
 * @ignore
 */

const getDescriptionFromContext = (context) => {
  const cxtComments = context.code.ast.comments;
  const comments = cxtComments.map((comment) => doctrine.parse(comment.value, {
    "recoverable": true,
    "sloppy": true,
    "unwrap": true
  }));

  const description =
    getPrimaryDescription(comments) || getDescriptionFromTags(comments);

  return cleanText(description);
};

/**
 * @private
 * @ignore
 */

const getDescription =
  (crcClass) => cleanText(getDescriptionFromContext(crcClass.meta.context));

/**
 * @private
 * @ignore
 */

const getAllDescriptions = (comments) => {
  const descriptions =
    comments
      .filter((comment) => !isEmpty(get(comment, "description")))
      .map((comment) => get(comment, "description"))
      .filter((description) => !description.startsWith("eslint-disable"));
  const tagDescriptions = getDescriptionsFromTags(comments);
  return descriptions.concat(tagDescriptions);
};

/**
 * @class CrcResponsibility
 *
 * @classdesc
 * Creates an instance of CrcResponsibility, which evaluates objects
 * for declarations of intent, i.e., responsibility.
 *
 * @property {array.<Comment>} comments - A list of doctrine comments.
 * @property {array.<string>} descriptions - A list of descriptions.
 * @property {string} primary - The description for a given CrcClass.
 *
 * @param {CrcClass} crcClass - The ECMAScript object under analysis.
 *
 * @this CrcResponsibility
 */

class CrcResponsibility {
  constructor (crcClass) {
    this.comments = getComments(crcClass);
    this.descriptions = getAllDescriptions(this.comments);
    this.primary = getDescription(crcClass);
  }

  /**
   * Get all responsibilities.
   *
   * @memberof CrcResponsibility
   * @instance
   *
   * @returns {array.<string>} An arrary of resposibilities.
   */

  valueOf () {
    return this.descriptions;
  }

  /**
   * A factory method that generates a doctrine AST and
   * responsibility string.
   *
   * @static
   * @param {ASTNode} node - An ESLint representation of ECMAScript programming
   * elements.
   * @param {Context} context - A summary object with SourceCode and file info.
   * @returns {CrcResponsibility} An object with a doctrine AST and the
   * stated responsibility for the node.
   */

  static create (crcClass) {
    return new CrcResponsibility(crcClass);
  }

  /**
   * Retrieve the purpose of an object based on its JSDoc description tag's value.
   *
   * @static
   * @method descriptionFromContext
   * @param {CrcContext} context - The context of the object.
   * @returns {string} A declaration of purpose.
   */

  static descriptionFromContext (context) {
    return getDescriptionFromContext(context);
  }
}

module.exports = CrcResponsibility;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>CrcResponsibility</code> is referenced <em>21</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>doctrine [6 : 14]</samp></li>

  <li>File name: <samp>require [17 : 24]</samp></li>

  <li>File name: <samp>doctrineOpts [44 : 56]</samp></li>

  <li>File name: <samp>require [59 : 66]</samp></li>

  <li>File name: <samp>first [97 : 102]</samp></li>

  <li>File name: <samp>get [106 : 109]</samp></li>

  <li>File name: <samp>isEmpty [113 : 120]</samp></li>

  <li>File name: <samp>pull [124 : 128]</samp></li>

  <li>File name: <samp>replace [132 : 139]</samp></li>

  <li>File name: <samp>require [144 : 151]</samp></li>

  <li>File name: <samp>cleanText [202 : 211]</samp></li>

  <li>File name: <samp>getComments [352 : 363]</samp></li>

  <li>File name: <samp>getPrimaryDescription [538 : 559]</samp></li>

  <li>File name: <samp>pullAllTags [705 : 716]</samp></li>

  <li>File name: <samp>getDescriptionsFromTags [978 : 1001]</samp></li>

  <li>File name: <samp>getDescriptionFromTags [1171 : 1193]</samp></li>

  <li>File name: <samp>getDescriptionFromContext [1334 : 1359]</samp></li>

  <li>File name: <samp>getDescription [1749 : 1763]</samp></li>

  <li>File name: <samp>getAllDescriptions [1882 : 1900]</samp></li>

  <li>File name: <samp>module [4011 : 4017]</samp></li>

  <li>File name: <samp>CrcResponsibility [4028 : 4045]</samp></li>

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
<p>Create class-responsibilities-collaborators reporting model objects.</p>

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

<ol>

<li><p>Create class-responsibilities-collaborators
reporting model objects.</p>
</li>

<li><hr>
<h2>Requirements</h2>
</li>

<li><hr>
<h2>Plugin Definition</h2>
</li>

</ol>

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
 * @module crc
 */

/*
 *---------------------------------------------------------------------------
 * Requirements
 *---------------------------------------------------------------------------
 */

/**
 * @private
 * @ignore
 */

const requireIndex = require("requireindex");

/**
 * @private
 * @ignore
 */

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

  <li>File name: <samp>requireIndex [320 : 332]</samp></li>

  <li>File name: <samp>require [335 : 342]</samp></li>

  <li>File name: <samp>crc [399 : 402]</samp></li>

  <li>File name: <samp>requireIndex [405 : 417]</samp></li>

  <li>File name: <samp>__dirname [418 : 427]</samp></li>

  <li>File name: <samp>module [618 : 624]</samp></li>

  <li>File name: <samp>crc [635 : 638]</samp></li>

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
<p>A utility object that manages <a href="https://goo.gl/yTwW1m#node-objects"><code>ASTNode</code></a> identity and parsing.</p>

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

<ol>

<li><p>A utility object that manages <a href="https://goo.gl/yTwW1m#node-objects"><code>ASTNode</code></a> identity and parsing.</p>
</li>

<li><p>Provides all nodes within an <code>eslint.SourceCode</code>
object.</p>
</li>

<li><p>Gets a unique key for <a href="https://goo.gl/yTwW1m#node-objects"><code>ASTNodes</code></a> in source code
files.</p>
</li>

</ol>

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
const PrototypeInspector = require("./prototype-inspector");
const {get} = require("lodash");

/**
 * A utility object that manages [`ASTNode`](https://goo.gl/yTwW1m#node-objects) identity and parsing.
 *
 * @class
 */

class NodeManager {
  /**
   * Provides all nodes within an `eslint.SourceCode`
   *  object.
   *
   * @static
   * @param {string} namespace  The full path to a source file appended with
   *  a hash (#) to identify specific objects.
   * @param {SourceCode} sourceCode An `eslint.SourceCode` object.
   *
   * @returns {Map.<string, ASTNode>} A Map of all [`ASTNodes`](https://goo.gl/yTwW1m#node-objects), referencable by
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
   * Gets a unique key for [`ASTNodes`](https://goo.gl/yTwW1m#node-objects) in source code
   *  files.
   *
   * @static
   * @param {string} filePath - The path to the file with source code.
   * @param {ASTNode} node    - The [`ASTNode`](https://goo.gl/yTwW1m#node-objects) within a source code file.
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
   * @static getNodeName - Provides the name of an [`ASTNode`](https://goo.gl/yTwW1m#node-objects).
   *
   * @param {ASTNode} node - The [`ASTNode`](https://goo.gl/yTwW1m#node-objects) within a source code file.
   *
   * @returns {string} The name of an [`ASTNode`](https://goo.gl/yTwW1m#node-objects), prepended by `/#`.
   */

  static getNodeName (node) {
    const nodeName = get(node, "id.name");
    if (nodeName) {
      return `/${nodeName}`;
    }
    return "";
  }
}

Object.assign(NodeManager, PrototypeInspector);

module.exports = NodeManager;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>NodeManager</code> is referenced <em>11</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>estraverse [6 : 16]</samp></li>

  <li>File name: <samp>require [19 : 26]</samp></li>

  <li>File name: <samp>PrototypeInspector [48 : 66]</samp></li>

  <li>File name: <samp>require [69 : 76]</samp></li>

  <li>File name: <samp>get [110 : 113]</samp></li>

  <li>File name: <samp>require [117 : 124]</samp></li>

  <li>File name: <samp>Object [2047 : 2053]</samp></li>

  <li>File name: <samp>NodeManager [2061 : 2072]</samp></li>

  <li>File name: <samp>PrototypeInspector [2074 : 2092]</samp></li>

  <li>File name: <samp>module [2096 : 2102]</samp></li>

  <li>File name: <samp>NodeManager [2113 : 2124]</samp></li>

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
<a name="class-prototypeinspector"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>PrototypeInspector</code></samp>

</h3>
<blockquote>
<p>Detects the prototype of an object whenever possible.</p>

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

<ol>

<li><p>Detects the prototype of an object whenever possible.</p>
</li>

<li><p>Returns a prototype <a href="https://goo.gl/yTwW1m#node-objects"><code>ASTNode</code></a>.</p>
</li>

<li><p>Returns the <a href="https://goo.gl/AXjJ84#scope-interface"><code>Scope</code></a> for
a given Context.</p>
</li>

</ol>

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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>PrototypeInspector</code> details...</summary>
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
  const descriptor =
    "ExpressionStatement > [left.property.name=\"prototype\"]" +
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
 * Detects the prototype of an object whenever possible.
 *
 * @class
 * @throws {TypeError} ⛔️  **Note:** PrototypeInspector does not have a
 * working constructor. Invoking new PrototypeInspector will throw a TypeError.
 */

class PrototypeInspector {
  constructor () {
    const msg = "PrototypeInspector is static and does not " +
      "have a working constructor.";
    throw new TypeError(msg);
  }

  /**
   * Returns a prototype [`ASTNode`](https://goo.gl/yTwW1m#node-objects).
   *
   * @param {ASTNode} node - A node to check. This node type is one of
   *   `Program`, `FunctionDeclaratikon`, `FunctionExpression`, and
   *   `ArrowFunctionExpression`.
   * @memberOf PrototypeInspector
   * @returns {ASTNode} The node's prototype.
   * @static
   */

  static getPrototypeOf (node) {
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
      proto = get(fns, index)(node);
      if (isString(get(proto, "name"))) {
        break;
      }
    }

    return proto;
  }

  /**
   * Returns the [`Scope`](https://goo.gl/AXjJ84#scope-interface) for
   * a given Context.
   *
   * @param {CrcContext} context - A CrcContext instance.
   * @memberOf PrototypeInspector
   * @returns {Scope} The ESLint [`Scope`](https://goo.gl/AXjJ84#scope-interface).
   * @static
   */

  static getScopeOf (context) {
    const scopeManager = eslintScope.analyze(context.code.ast);
    return scopeManager.acquire(context.code.ast);
  }
}

module.exports = PrototypeInspector;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>PrototypeInspector</code> is referenced <em>17</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>eslintScope [6 : 17]</samp></li>

  <li>File name: <samp>require [20 : 27]</samp></li>

  <li>File name: <samp>esquery [51 : 58]</samp></li>

  <li>File name: <samp>require [61 : 68]</samp></li>

  <li>File name: <samp>first [91 : 96]</samp></li>

  <li>File name: <samp>get [100 : 103]</samp></li>

  <li>File name: <samp>isString [107 : 115]</samp></li>

  <li>File name: <samp>require [120 : 127]</samp></li>

  <li>File name: <samp>nullResult [178 : 188]</samp></li>

  <li>File name: <samp>queryContext [311 : 323]</samp></li>

  <li>File name: <samp>visitClass [463 : 473]</samp></li>

  <li>File name: <samp>visitNewExpression [786 : 804]</samp></li>

  <li>File name: <samp>getSuperClass [1187 : 1200]</samp></li>

  <li>File name: <samp>visitObjectExpression [1469 : 1490]</samp></li>

  <li>File name: <samp>visitPrototypeConstructor [2085 : 2110]</samp></li>

  <li>File name: <samp>module [4079 : 4085]</samp></li>

  <li>File name: <samp>PrototypeInspector [4096 : 4114]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/prototype-inspector.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-responsibilities"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>Responsibilities</code></samp>

</h3>
<blockquote>
<p>Determines the responsibilities of an object.</p>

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

<ol>

<li><p>Determines the responsibilities of an object.</p>
</li>

</ol>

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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>Responsibilities</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const DocumentationCommentsStrategy =
  require("./comment-strategies/documentation-comments-strategy");

/**
 * Determines the responsibilities of an object.
 *
 * @class Responsibilities
 */

class Responsibilities {
  constructor (crcClass) {
    this.comments = new DocumentationCommentsStrategy([crcClass.meta.filePath]);
    this.class = crcClass;
    this.descriptions = null;
    this.primary = null;
  }
}

module.exports = Responsibilities;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>Responsibilities</code> is referenced <em>4</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>DocumentationCommentsStrategy [6 : 35]</samp></li>

  <li>File name: <samp>require [40 : 47]</samp></li>

  <li>File name: <samp>module [416 : 422]</samp></li>

  <li>File name: <samp>Responsibilities [433 : 449]</samp></li>

</ol>

</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/Users/swindle/Projects/github/gregswindle/eslint-plugin-crc/lib/crc/responsibilities.js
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
<p>A helper object that generates ESLint <a href="https://goo.gl/Gp7Xjs#sourcecode"><code>SourceCode</code></a> objects.</p>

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

<ol>

<li><p>A helper object that generates ESLint
<a href="https://goo.gl/Gp7Xjs#sourcecode"><code>SourceCode</code></a> objects.</p>
</li>

<li><p>Generates an AST from source code text.</p>
</li>

<li><p>A <a href="https://goo.gl/Gp7Xjs#sourcecode"><code>SourceCode</code></a> NullObject.</p>
<p>🔒 <strong>Note:</strong> <code>NullSourceCode</code> instances can <strong>only</strong> be created
using the static getter <code>SourceCode.nullObject</code>.</p>
</li>

<li><p>An ESLint <a href="https://goo.gl/Gp7Xjs#sourcecode"><code>SourceCode</code></a> NullObject.</p>
<p>🔒 <strong>Note:</strong> <code>NullSourceCode</code> instances can <strong>only</strong> be created using the
static getter <code>SourceCode.nullObject</code>.</p>
</li>

</ol>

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
 * A helper object that generates ESLint
 * [`SourceCode`](https://goo.gl/Gp7Xjs#sourcecode) objects.
 *
 * @class
 */

class SourceCodeFactory {
  constructor (filePath) {
    // eslint-disable-next-line security/detect-non-literal-fs-filename
    const src = fs.readFileSync(path.resolve(filePath)).toString();
    const ast = SourceCodeFactory.getAst(src);
    this.code = SourceCodeFactory.create(src, ast);
  }

  /**
   * @static Factory method for creating an ESLint SourceCode object.
   *
   * @param {string} src - The raw source code.
   * @param {AST} ast - An Abstract Syntax Tree.
   *
   * @returns {SourceCode} An ESLint
   *  [SourceCode](https://goo.gl/Gp7Xjs#sourcecode) object.
   * @memberOf SourceCodeFactory
   */

  static create (src, ast) {
    try {
      return new SourceCode(src, ast);
    } catch (err) {
      crcLogger.error(err, "Returning a NullSourceCode object.");
    }
    return SourceCodeFactory.nullObject;
  }

  /**
   * Generates an AST from source code text.
   *
   * @static
   * @param {string} src - The source code text.
   * @returns {ASTNode} An ESTree spec-compliant ASTNode.
   * @memberof SourceCodeFactory
   */

  static getAst (src) {
    return espree.parse(src, astConfig);
  }

  /**
   * A [`SourceCode`](https://goo.gl/Gp7Xjs#sourcecode) NullObject.
   *
   * 🔒 **Note:** `NullSourceCode` instances can **only** be created
   *  using the static getter `SourceCode.nullObject`.
   *
   * @static
   * @type NullSourceCode
   * @example
   * const nullSourceCode = SourceCode.nullObject;
   * @returns {NullSourceCode} A
   * [`SourceCode`](https://goo.gl/Gp7Xjs#sourcecode) NullObject.
   */

  static get nullObject () {
    /**
     * An ESLint [`SourceCode`](https://goo.gl/Gp7Xjs#sourcecode) NullObject.
     *
     * 🔒 **Note:** `NullSourceCode` instances can **only** be created using the
     *  static getter `SourceCode.nullObject`.
     *
     * @extends SourceCode
     * @protected
     * @inner
     * @memberOf SourceCodeFactory
     * @example
     * const nullSourceCode = SourceCode.nullObject;
     * @see [`SourceCode`](https://goo.gl/Gp7Xjs#sourcecode)
     */

    class NullSourceCode extends SourceCode {}

    const emptyCode = "";
    const nullAst = espree.parse(emptyCode, astConfig);

    return new NullSourceCode(emptyCode, nullAst);
  }

  /**
   * @static parse - Generate an ESLint
   * [`SourceCode`](https://goo.gl/Gp7Xjs#sourcecode) object from an ESLint
   * {@link  https://goo.gl/XMjsa1#the-result-object Result}
   * object's `filePath`.
   *
   * @param {Result} result - An ESLint
   * {@link  https://goo.gl/XMjsa1#the-result-object Result} object.
   *
   * @returns {SourceCode} An ESLint
   * [`SourceCode`](https://goo.gl/Gp7Xjs#sourcecode) object.
   *
   * @see ESLint formatter
   * {@link  https://goo.gl/XMjsa1#the-result-object Result}
   */

  static parse (result) {
    return new SourceCodeFactory(result.filePath).code;
  }
}

module.exports = SourceCodeFactory;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong><code>SourceCodeFactory</code> is referenced <em>14</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>

<ol>

  <li>File name: <samp>astConfig [6 : 15]</samp></li>

  <li>File name: <samp>require [18 : 25]</samp></li>

  <li>File name: <samp>crcLogger [49 : 58]</samp></li>

  <li>File name: <samp>require [61 : 68]</samp></li>

  <li>File name: <samp>espree [93 : 99]</samp></li>

  <li>File name: <samp>require [102 : 109]</samp></li>

  <li>File name: <samp>fs [127 : 129]</samp></li>

  <li>File name: <samp>require [132 : 139]</samp></li>

  <li>File name: <samp>path [159 : 163]</samp></li>

  <li>File name: <samp>require [166 : 173]</samp></li>

  <li>File name: <samp>SourceCode [190 : 200]</samp></li>

  <li>File name: <samp>require [204 : 211]</samp></li>

  <li>File name: <samp>module [3179 : 3185]</samp></li>

  <li>File name: <samp>SourceCodeFactory [3196 : 3213]</samp></li>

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

---

Thanks for using [`eslint-plugin-crc`](https://github.com/gregswindle/eslint-plugin-crc#eslint-plugin-crc)!

[![PRs Welcome][makeapullrequest-image]][makeapullrequest-url] We welcome contributions with GitHub **issues** and **pull requests**.

[makeapullrequest-image]: https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square
[makeapullrequest-url]: http://makeapullrequest.com
