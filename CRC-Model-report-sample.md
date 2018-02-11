# CRC Model Report

> Object count: 16. _Generated on 2018-02-11T23:25:30.162Z_.

## Table of contents

- [class astConfig](#class-astconfig)
- [class CrcClass](#class-crcclass)
- [class CrcCodebase](#class-crccodebase)
- [class CrcContext](#class-crccontext)
- [class CrcMeta](#class-crcmeta)
- [class CrcModel](#class-crcmodel)
- [class CrcReporter](#class-crcreporter)
- [class CrcResponsibility](#class-crcresponsibility)
- [class __dirname](#class-__dirname)
- [class NodeManager](#class-nodemanager)
- [class NullCrcClass](#class-nullcrcclass)
- [class NullCrcMeta](#class-nullcrcmeta)
- [class NullCrcModel](#class-nullcrcmodel)
- [class NullSourceCode](#class-nullsourcecode)
- [class getPrototypeOf](#class-getprototypeof)
- [class SourceCodeFactory](#class-sourcecodefactory)

## CRC Models

<a name="class-astconfig"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>astConfig</code></samp>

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

<ol>

<li><strong>attachComment</strong>: Provide "Attach comments to the closest relevant
 node as leadingComments and trailingComments."</li>

<li><strong>comment</strong>: Provide "Create a top-level comments array containing
 all comments."</li>

<li><strong>ecmaFeatures</strong>: Provide ""</li>

<li><strong>ecmaFeatures.experimentalObjectRestSpread</strong>: Provide "Allow
 experimental object rest/spread."</li>

<li><strong>ecmaFeatures.globalReturn</strong>: Provide "Enable return in global
 scope."</li>

<li><strong>ecmaFeatures.impliedStrict</strong>: Provide "Enable implied strict mode
 (if ecmaVersion >= 5)."</li>

<li><strong>ecmaFeatures.jsx</strong>: Provide "Enable JSX parsing."</li>

<li><strong>ecmaVersion</strong>: Provide "Specify the version of ECMAScript syntax
 you want to use. Valid versions are:

* 3
* 5 (default)
* 6 (2015)
* 7 (2016)
* 8 (2017)
* 9

You can also set to 2015 (same as 6), 2016 (same as 7), or 2017
(same as 8) to use the year-based naming."</li>

<li><strong>loc</strong>: Provide "Attach line/column location information to each
 node."</li>

<li><strong>range</strong>: Provide "Attach range information to each node."</li>

<li><strong>sourceType</strong>: Provide "Specify which type of script you're parsing
 (script or module, default is script)."</li>

<li><strong>tokens</strong>: Provide "Create a top-level tokens array containing
 all tokens. `tokens` must be set to `true` in order for CRC models to
 maintain a list of "references", i.e., where they themselves are referenced."</li>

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

module.exports = Object.freeze(astConfig);

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/ast-config.js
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
eslint-disable-next-line max-len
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
const NullCrcMeta = require("./null-crc-meta");
const NullSourceCode = require("./null-source-code");
const prototypable = require("./prototypable");
const {
  chain,
  find,
  first,
  get,
  invoke
} = require("lodash");

const defaultConstructorParams = {
  "code": new NullSourceCode(),
  "meta": new NullCrcMeta(),
  "name": null,
  "superClass": null
};

// eslint-disable-next-line max-len
const findNode = (name, astNodes) => astNodes.filter((node) => find(node.declarations, {
  "id": {
    name
  }
}));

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
  const name = get(firstNode, "name");
  const body = get(code, "ast.body") || [];
  const srcNode = findNode(name, body);
  const proto = prototypable.getPrototypeOf(context);

  return {
    code,
    "meta": {
      context,
      "filePath": get(context, "filePath"),
      "kind": get(first(srcNode), "kind") || "class",
      "references": getReferences(name, code)
    },
    "name": name || proto.name,
    "superClass": proto.superClass
  };
};

const getReferences = (name, sourceCode) => {
  const tokens = get(sourceCode, "ast.tokens");
  return chain(tokens)
    .filter((token) => name === token.value)
    .sortBy(["start"])
    .value();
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
   * @param {CrcMeta} [params.meta] - Information about the bo
   * @param {string} [params.name] - The source code identifier of the class or
   * object to be modeled.
   * @param {array<ASTNode>} [params.references] - ASTNodes with locations.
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
   * a CrcModel.
   * @example
   * const crcClass = CrcClass.create(context);
   * @returns {CrcClass} A summary representation of a prototypable object.
   */

  static create (context) {
    const params = createParamsFromCrcContext(context);
    return new CrcClass(params);
  }

  static get nullObject () {
    class NullCrcClass extends CrcClass {}
    return new NullCrcClass(defaultConstructorParams);
  }
}

module.exports = CrcClass;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/crc-class.js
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

  /**
   * Factory method for generating a CrcCodebase object.
   *
   * @static
   * @param {array.<Result>} results - An ESLint Rule Result array.
   * @example
   * const codeBaseContext = CrcCodebase.create(results);
   * @returns {CrcCodebase} A CrcCodebase object.
   */

  static parse (results) {
    return new CrcCodebase(results);
  }
}

module.exports = CrcCodebase;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/crc-codebase.js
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
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/crc-context.js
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
Represents as prototypal summary object used for reporting.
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
  "references": []
};

/**
 * Represents as prototypal summary object used for reporting.
 *
 * @class
 */

class CrcMeta {
  /**
   * Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.
   *
   * @param {Object} [params] - All possible parameters.
   * @param {Context} [params.context] - The ESLint Context object.
   * @param {string} [params.description] - A summary of the object's purpose.
   * @param {string} [params.filePath] - The full path to the source code file.
   * @param {string} [params.kind] - The ASTNode type.
   * @param {array.<ASTNode>} [params.references] - A list of dependents.
   */

  constructor (params = defaultConstructorParams) {
    this.context = params.context;
    this.description = params.description;
    this.filePath = params.filePath;
    this.kind = params.kind;
    this.references = params.references;
  }

  static get nullObject () {
    class NullCrcMeta extends CrcMeta {}
    return new NullCrcMeta(defaultConstructorParams);
  }
}

module.exports = CrcMeta;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/crc-meta.js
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

<ol>

<li><strong>class</strong>: Provide "A summary representation of prototypable
 objects."</li>

<li><strong>collaborators</strong>: Provide "An array of zero or more objects
 required to fulfill the CrcModel#class's responsibilities."</li>

<li><strong>meta</strong>: Provide "Additional information."</li>

<li><strong>responsibilities</strong>: Provide "A list of
data this object must maintain and/or operations it must perform."</li>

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
const CrcResponsibility = require("./crc-responsibility");

/**
 * Default parameters for a CrcModel NullObject.
 *
 * @private
 */

const defaultConstructorParams = {
  "class": new CrcClass(),
  "collaborators": [],
  "meta": {
    "description": null,
    "toc": {
      "anchor": null,
      "link": null
    }
  },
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
   * @param {object} [params.meta] - An object with meta data necessary for
   *  visually rendering the CrcModel.
   * @param {array.<CrcResponsibility>} [params.responsibilities] - A list of
   * data this object must maintain and/or operations it must perform.
   */

  constructor (params = defaultConstructorParams) {
    this.class = params.class;
    this.collaborators = params.collaborators;
    this.meta = params.meta;
    this.responsibilities =
      CrcResponsibility.create(params.class).all;
    CrcResponsibility.assign(this.class);

    // Console.log(this.responsibilities);
  }

  static get nullObject () {
    class NullCrcModel extends CrcModel {}
    return new NullCrcModel(defaultConstructorParams);
  }
}

module.exports = CrcModel;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/crc-model.js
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
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/crc-reporter.js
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
const {
  eq,
  first,
  flatMapDeep,
  get,
  isEmpty,
  pick,
  property
} = require("lodash");

const createResponsibility = (tag) => pick(tag, [
  "description",
  "name"
]);

const pluckResponsibilities = (comments) => {
  const responsibilities = [];
  comments.forEach((comment) => {
    const tags = get(comment, "tags");
    return tags.forEach((tag) => {
      if (!isEmpty(tag.name) && eq(tag.title, "property")) {
        responsibilities.push(createResponsibility(tag));
      }
    });
  });
  return responsibilities;
};

/**
 * Evaluates objects for declarations of intent, i.e., responsibility.
 *
 */

class CrcResponsibility {
  constructor (crcClass) {
    this.comments = getComments(crcClass);
    this.all = pluckResponsibilities(this.comments);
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

  static assign (crcClass) {
    setDescription(crcClass);
  }
}

const getComments = (crcClass) => {
  const comments = get(crcClass, "code.ast.comments");
  if (!isEmpty(comments)) {
    return comments.map((comment) => doctrine.parse(comment.value, {
      "recoverable": true,
      "sloppy": true,
      "unwrap": true
    }));
  }
  return [];
};

const getDescriptions = (crcClass) => {
  const comments = getComments(crcClass);
  return flatMapDeep(comments, property("description"));
};

const getDescription = (crcClass) => first(getDescriptions(crcClass));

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
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/crc-responsibility.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-__dirname"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>__dirname</code></samp>

</h3>
<blockquote>
Create class-responsibilities-collaborators
reporting model objects.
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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>__dirname</code> details...</summary>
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
 * ----------------------------------------------------------------------------
 * Requirements
 * ----------------------------------------------------------------------------
 */

const requireIndex = require("requireindex");

/*
 * ----------------------------------------------------------------------------
 * Plugin Definition
 * ----------------------------------------------------------------------------
 */

module.exports = requireIndex(__dirname);

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/index.js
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
A utility object that manages ASTNode identity and parsing.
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
const SourceCodeFactory = require("./source-code-factory");
const estraverse = require("estraverse");
const prototypable = require("./prototypable");
const {get} = require("lodash");

/**
 * A utility object that manages ASTNode identity and parsing.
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
   * @returns {Map.<string, ASTNode>} A Map of all nodes, referencable by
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
   * @static getNamespace - Provides a unique key for ASTNodes in source code
   *  files.
   *
   * @param {string} filePath - The path to the file with source code.
   * @param {ASTNode} node    - The ASTNode within a source code file.
   *
   * @returns {string} The source code file path followed by #Identifier.name
   *  (if applicable).
   */

  static getNamespace (filePath, node) {
    return `${filePath}${NodeManager.getNodeName(node)}`;
  }

  /**
   * @static getNodeName - Provides the name of an ASTNode.
   *
   * @param {ASTNode} node - The ASTNode within a source code file.
   *
   * @returns {string} The name of an ASTNode, prepended by `/#`.
   */

  static getNodeName (node) {
    const nodeName = get(node, "id.name");
    if (nodeName) {
      return `/${nodeName}`;
    }
    return "";
  }

  /**
   * @static parse - Extracts all nodes from a single eslint Result object.
   *
   * @param {Result} result - The eslint Result object with ASTNodes.
   *
   * @returns {Map.<string, ASTNode>} A Map of all nodes withing multiple
   *  source code files, referencable by source file.
   */

  static parse (result) {
    const code = SourceCodeFactory.parse(result);
    const namespace = NodeManager.getNamespace(result.filePath);
    return NodeManager.getAllNodes(namespace, code);
  }
}

Object.assign(NodeManager, prototypable);

module.exports = NodeManager;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/node-manager.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-nullcrcclass"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>NullCrcClass</code></samp>

</h3>
<blockquote>
Create a `class` representation for use in a CrcClass
(Class-Responsibility-Collaboration model).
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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>NullCrcClass</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const NullCrcMeta = require("./null-crc-meta");
const NullSourceCode = require("./null-source-code");

const defaultConstructorParams = {
  "code": new NullSourceCode(),
  "meta": new NullCrcMeta(),
  "name": null,
  "superClass": null
};

class NullCrcClass {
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
   * @param {CrcMeta} [params.meta] - Information about the bo
   * @param {string} [params.name] - The source code identifier of the class or
   * object to be modeled.
   * @param {array<ASTNode>} [params.references] - ASTNodes with locations.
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
}

module.exports = NullCrcClass;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/null-crc-class.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-nullcrcmeta"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>NullCrcMeta</code></samp>

</h3>
<blockquote>
Represents as prototypal summary object used for reporting.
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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>NullCrcMeta</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const defaultConstructorParams = {
  "context": null,
  "description": "",
  "filePath": null,
  "kind": "class",
  "references": []
};

/**
 * Represents as prototypal summary object used for reporting.
 *
 * @class
 */

class NullCrcMeta {
  /**
   * Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.
   *
   * @param {Object} [params] - All possible parameters.
   * @param {Context} [params.context] - The ESLint Context object.
   * @param {string} [params.description] - A summary of the object's purpose.
   * @param {string} [params.filePath] - The full path to the source code file.
   * @param {string} [params.kind] - The ASTNode type.
   * @param {array<ASTNode>} [params.references] - A list of dependents.
   */

  constructor (params = defaultConstructorParams) {
    this.context = params.context;
    this.description = params.description;
    this.filePath = params.filePath;
    this.kind = params.kind;
    this.references = params.references;
  }
}

module.exports = NullCrcMeta;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/null-crc-meta.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-nullcrcmodel"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>NullCrcModel</code></samp>

<sub>extends <code>CrcClass</code></sub>

</h3>
<blockquote>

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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>NullCrcModel</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const CrcClass = require("./crc-class");

class NullCrcModel extends CrcClass {

}

module.exports = NullCrcModel;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/null-crc-model.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-nullsourcecode"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>NullSourceCode</code></samp>

<sub>extends <code>SourceCode</code></sub>

</h3>
<blockquote>
Eslint.SourceCode NullObject.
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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>NullSourceCode</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
const astConfig = require("./ast-config");
const espree = require("espree");
const {SourceCode} = require("eslint");

const emptyCode = "";
const nullAst = espree.parse(emptyCode, astConfig);

/**
 * Eslint.SourceCode NullObject.
 *
 * @extends SourceCode
 */

/**
 * Returns an eslint.SourceCode NullObject.
 *
 * @returns {SourceCode} An eslint.SourceCode NullObject.
 */

class NullSourceCode extends SourceCode {
  constructor () {
    super(emptyCode, nullAst);
  }

  static create () {
    return new NullSourceCode();
  }
}

module.exports = NullSourceCode;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/null-source-code.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>
<a name="class-getprototypeof"></a>
<table width="100%">
<thead>
<tr valign="top" align="left">
<th colspan="2">
<h3><samp><a rel="noopener"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class"
            title="The class declaration creates a new class with a given name using prototype-based inheritance.">class</a><code>getPrototypeOf</code></samp>

</h3>
<blockquote>
Detect the prototype of an ASTNode.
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
<summary><img src="icon-javascript-filled-25.png" alt="Select to toggle details" align="top" title="Select to toggle details"><code>getPrototypeOf</code> details...</summary>
<dl><dt><p><strong>Source code</strong></dt>
<dd>
<blockquote>

```js
/**
 * Detect the prototype of an ASTNode.
 *
 * @exports eslint-plugin-crc/crc/prototypable
 */


const esquery = require("esquery");
const {
  first,
  get,
  isString
} = require("lodash");

const nullResult = {
  "name": null,
  "superClass": {
  }
};

const queryContext = (context, descriptor) => first(esquery.match(
  context.code.ast,
  esquery.parse(descriptor)
));

const visitClass = (context) => {
  const descriptor = ":matches(ClassDeclaration, ClassExpression)";
  const node = queryContext(context, descriptor);
  return {
    "name": get(node, "id.name"),
    "superClass": get(node, "superClass")
  };
};

const visitNewExpression = (context) => {
  const descriptor = "ExpressionStatement > [left.property.name=\"prototype\"]" +
    "[right.type=\"NewExpression\"]";
  const node = queryContext(context, descriptor);
  return {
    "name": get(node, "left.object.name"),
    "superClass": get(node, "right.callee")
  };
};

const getSuperClass = (context, node) => {
  const superClassName = get(
    first(get(node, "right.arguments")),
    "object.name"
  );
  return first(esquery.match(
    context.code.ast,
    esquery.parse(`Identifier[name="${superClassName}"]`)
  ));
};

const visitObjectExpression = (context) => {
  const descriptor = ":matches(VariableDeclaration, AssignmentExpression" +
    "[left.property.name=\"prototype\"][right.type=\"CallExpression\"]," +
    "[right.callee.object.name=\"Object\"]" +
    "[callee.property.name=\"create\"][arguments]" +
    " [object][property.name=\"prototype\"])";
  const node = queryContext(context, descriptor);
  const superClass = getSuperClass(context, node);
  return {
    "name": get(node, "left.object.name"),
    superClass
  };
};

const visitPrototypeConstructor = (context) => {
  const descriptor = "AssignmentExpression" +
    "[left.property.name=\"constructor\"][right.type=\"Identifier\"]";
  const node = queryContext(context, descriptor);
  return {
    "name": get(node, "left.object.object.name"),
    "superClass": get(node, "right")
  };
};

const getPrototypeOf = (node) => {
  let index = 0;
  const ONE = 1;
  const fns = [
    visitClass,
    visitNewExpression,
    visitObjectExpression,
    visitPrototypeConstructor
  ];

  for (; index < fns.length; index += ONE) {
    const proto = fns[index](node);
    if (isString(proto.name)) {
      return proto;
    }
  }
  nullResult.name = get(node.nodes.get(node.filePath), "name");
  return nullResult;
};


module.exports = {
  /**
   * Returns a prototype ASTNode.
   *
   * @param {ASTNode} node - A node to check. This node type is one of
   *   `Program`, `FunctionDeclaratikon`, `FunctionExpression`, and
   *   `ArrowFunctionExpression`.
   * @returns {ASTNode} The node's prototype.
   */
  getPrototypeOf
};

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/prototypable.js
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
A helper object that generates eslint SourceCode objects.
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
const NullSourceCode = require("./null-source-code.js");
const astConfig = require("./ast-config");
const crcLogger = require("../crc-logger");
const espree = require("espree");
const fs = require("fs-extra");
const path = require("path");
const {SourceCode} = require("eslint");

/**
 * A helper object that generates eslint SourceCode objects.
 */

class SourceCodeFactory {
  /**
   * @static Factory method for creating an ESLint SourceCode object.
   *
   * @param {string} src - The raw source code.
   * @param {ASTNode} ast - An Abstract Syntax Tree.
   *
   * @returns {SourceCode} An ESLint SourceCode object.
   */

  static create (src, ast) {
    try {
      return new SourceCode(src, ast);
    } catch (err) {
      crcLogger.error(err, "Returning a NullSourceCode object.");
    }
    return new NullSourceCode();
  }

  static getAst (src) {
    return espree.parse(src, astConfig);
  }

  static parse (result) {
    const src = SourceCodeFactory.toSourceString(result.filePath);
    const ast = SourceCodeFactory.getAst(src);
    return SourceCodeFactory.create(src, ast);
  }

  static toSourceString (filePath) {
    // eslint-disable-next-line security/detect-non-literal-fs-filename
    return fs.readFileSync(path.resolve(filePath)).toString();
  }
}

module.exports = SourceCodeFactory;

```

</blockquote>
</dd><dt><p><strong>References</strong></dt>
<dd>
<blockquote><strong>Square is referenced <em>n</em> times in <em>n<sub>1</sub></em> files.</strong><br><br>
<ol>
<li>TODO: reference one.</li>
<li>TODO: reference two.</li>
<li>TODO: reference one.</li>
</ol>
</blockquote>
</dd><dt><p><strong>Path</strong></dt>
<dd>
<blockquote>
/eslint-plugin-crc/lib/crc/source-code-factory.js
</blockquote>
</dd>
</dl>
</details>
</td>
</tr>
</tfoot>
</table>