# `eslint-plugin-crc`<br>API documentation
> [![Inline docs](http://inch-ci.org/github/gregswindle/eslint-plugin-crc.svg?branch=develop&style=shields)](http://inch-ci.org/github/gregswindle/eslint-plugin-crc)

## Table of contents

<!-- toc -->

- [Modules](#modules)
- [eslint-plugin-crc/crc](#eslint-plugin-crccrc)
  * [module.exports ⏏](#moduleexports-%E2%8F%8F)
    + [module.exports.CrcClass](#moduleexportscrcclass)
    + [module.exports.CrcModel](#moduleexportscrcmodel)
- [eslint-plugin-crc/formatters/crc](#eslint-plugin-crcformatterscrc)
  * [module.exports(results) ⇒ string ⏏](#moduleexportsresults-%E2%87%92-string-%E2%8F%8F)
- [CrcClass](#crcclass)
  * [new CrcClass([params], ])](#new-crcclassparams-)
  * [CrcClass.factory(context) ⇒ [CrcClass](#CrcClass)](#crcclassfactorycontext-%E2%87%92-crcclass%23crcclass)
- [CrcContext](#crccontext)
  * [CrcContext.create(result, descriptorFactory) ⇒ [CrcContext](#CrcContext)](#crccontextcreateresult-descriptorfactory-%E2%87%92-crccontext%23crccontext)
- [CrcModel](#crcmodel)
  * [new CrcModel(params)](#new-crcmodelparams)
- [CrcReporter](#crcreporter)
  * [crcReporter.report(results) ⇒ [array.&lt;CrcClass&gt;](#CrcClass)](#crcreporterreportresults-%E2%87%92-arrayltcrcclassgt%23crcclass)
- [CrcResponsibility](#crcresponsibility)
  * [CrcResponsibility.create(node, context) ⇒ [CrcResponsibility](#CrcResponsibility)](#crcresponsibilitycreatenode-context-%E2%87%92-crcresponsibility%23crcresponsibility)
- [ClassMatcherCrcClass ⇐ [CrcClass](#CrcClass)](#classmatchercrcclass-%E2%87%90-crcclass%23crcclass)
  * [ClassMatcherCrcClass.descriptor ⇒ string](#classmatchercrcclassdescriptor-%E2%87%92-string)
  * [ClassMatcherCrcClass.factory(context) ⇒ [CrcClass](#CrcClass)](#classmatchercrcclassfactorycontext-%E2%87%92-crcclass%23crcclass)
- [astConfig : object](#astconfig--object)

<!-- tocstop -->

<!-- tocend -->

## Modules

<dl>
<dt><a href="#module_eslint-plugin-crc/crc">eslint-plugin-crc/crc</a></dt>
<dd><p><code>crc</code> module.</p>
</dd>
<dt><a href="#module_eslint-plugin-crc/formatters/crc">eslint-plugin-crc/formatters/crc</a></dt>
<dd><p>Markdown reporter</p>
</dd>
</dl>

<a name="module_eslint-plugin-crc/crc"></a>

## eslint-plugin-crc/crc
`crc` module.

**Author**: Greg Swindle <greg@swindle.net>  

* [eslint-plugin-crc/crc](#module_eslint-plugin-crc/crc)
    * [module.exports](#exp_module_eslint-plugin-crc/crc--module.exports) ⏏
        * [.CrcClass](#module_eslint-plugin-crc/crc--module.exports.CrcClass)
        * [.CrcModel](#module_eslint-plugin-crc/crc--module.exports.CrcModel)

<a name="exp_module_eslint-plugin-crc/crc--module.exports"></a>

### module.exports ⏏
Create class-responsibilities-collaborators
reporting model objects.

**Kind**: Exported member  
<a name="module_eslint-plugin-crc/crc--module.exports.CrcClass"></a>

#### module.exports.CrcClass
A `class` "summary" `Object` used for reporting.

**Kind**: static property of <code>[module.exports](#exp_module_eslint-plugin-crc/crc--module.exports)</code>  
**See**: CrcClass  
<a name="module_eslint-plugin-crc/crc--module.exports.CrcModel"></a>

#### module.exports.CrcModel
Represents a Class-Responsibility-Collaboration model, which
expresses the scope of an object's behaviors (**responsibilities**)
and the objects it depends on to fulfill its responsibilities
(**collaborators**).

**Kind**: static property of <code>[module.exports](#exp_module_eslint-plugin-crc/crc--module.exports)</code>  
**See**: CrcModel  
<a name="module_eslint-plugin-crc/formatters/crc"></a>

## eslint-plugin-crc/formatters/crc
Markdown reporter

**Author**: Greg Swindle  
<a name="exp_module_eslint-plugin-crc/formatters/crc--module.exports"></a>

### module.exports(results) ⇒ <code>string</code> ⏏
Create a markdown-based report of CrcModels.

**Kind**: Exported function  
**Returns**: <code>string</code> - CrcModels rendered as markdown.  

| Param | Type | Description |
| --- | --- | --- |
| results | <code>array.&lt;Result&gt;</code> | A list of ESLint rule parser results. |

**Example**  
```js
# Run from a Terminal or CLI:
eslint \
  --format 'eslint-plugin-crc/formatters/crc' \
  --output 'reports/crc-model-report.md' \
  lib/ \
  --fix
```
<a name="CrcClass"></a>

## CrcClass
Represents `class` "summary" `Object` used for reporting.

**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| description | <code>string</code> | The purpose or intent of the `class`. |
| name | <code>string</code> | The name of the `class`. |
| code | <code>SourceCode</code> | The ESLint [`SourceCode`](http://bit.ly/2kfR79f) object. |
| superClass | <code>[CrcClass](#CrcClass)</code> | The `prototype` of the object being modeled. Defaults to `null`. |


* [CrcClass](#CrcClass)
    * [new CrcClass([params], ])](#new_CrcClass_new)
    * [.factory(context)](#CrcClass.factory) ⇒ <code>[CrcClass](#CrcClass)</code>

<a name="new_CrcClass_new"></a>

### new CrcClass([params], ])

| Param | Type | Description |
| --- | --- | --- |
| [params] | <code>Object</code> | A parameter object that sets all of the CrcClass's properties. |
| [params.code] | <code>SourceCode</code> | The ESLint [`SourceCode`](http://bit.ly/2kfR79f) object. |
| ] | <code>object</code> |  |
| [params.name] | <code>string</code> | The source code identifier of the class or object to be modeled. |
| [params.description] | <code>string</code> | A summary of the object's purpose. |
| [params.superClass] | <code>[CrcClass](#CrcClass)</code> | The `prototype` of the object being modeled. Defaults to `null`. |

**Example**  
```js
const crcClass = new CrcClass({
  code: sourceCode,
  description: "Disambiguates the letter \"B\" when stating english letters.",
  name: "Bravo",
  superClass: Alpha
});
```
<a name="CrcClass.factory"></a>

### CrcClass.factory(context) ⇒ <code>[CrcClass](#CrcClass)</code>
Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.

**Kind**: static method of <code>[CrcClass](#CrcClass)</code>  
**Returns**: <code>[CrcClass](#CrcClass)</code> - A `NullObject` for CrcClass.  

| Param | Type | Description |
| --- | --- | --- |
| context | <code>[CrcContext](#CrcContext)</code> | A summary object with information to derive a CrcModel. |

**Example**  
```js
const crcClass = CrcClass.factory(context);
```
<a name="CrcContext"></a>

## CrcContext
Provides contextual information about source code.

**Kind**: global class  
<a name="CrcContext.create"></a>

### CrcContext.create(result, descriptorFactory) ⇒ <code>[CrcContext](#CrcContext)</code>
Factory method for generating a CrcContext object.

**Kind**: static method of <code>[CrcContext](#CrcContext)</code>  
**Returns**: <code>[CrcContext](#CrcContext)</code> - A CrcContext object.  

| Param | Type | Description |
| --- | --- | --- |
| result | <code>Result</code> | An ESLint Rule Result. |
| descriptorFactory | <code>Object</code> | An object that identifies ASTNodes with ESQuery selectors. |

**Example**  
```js
const context = CrcContext.create(result, descriptorFactory);
```
<a name="CrcModel"></a>

## CrcModel
Represents a **Class-Responsibility-Collaboration model**, which expresses
the scope of an object's behaviors (**_responsibilities_**) and the objects
it depends on to fulfill its responsibilities (**_collaborators_**).

**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| class | <code>[CrcClass](#CrcClass)</code> | A summary representation of `class`. |

<a name="new_CrcModel_new"></a>

### new CrcModel(params)
Create a shadow Class-Responsibility-Collaboration model.


| Param | Type | Description |
| --- | --- | --- |
| params | <code>Object</code> | A parameter object that optionally sets all of the CrcModel's properties. |
| [params.class] | <code>[CrcClass](#CrcClass)</code> | A `class` representation. |
| [params.collaborators] | <code>[array.&lt;CrcClass&gt;](#CrcClass)</code> | A collection of zero or more CrcClasses that this object depends on. |
| [params.responsibilities] | <code>[array.&lt;CrcResponsibility&gt;](#CrcResponsibility)</code> | A list of data this object must maintain and/or operations it must perform. |

**Example**  
```js
const crcModel = new CrcModel({
  class,
  responsibilities,
  collaborators
});
```
<a name="CrcReporter"></a>

## CrcReporter
Generates an array of `CrcClasses`.

**Kind**: global class  
<a name="CrcReporter+report"></a>

### crcReporter.report(results) ⇒ <code>[array.&lt;CrcClass&gt;](#CrcClass)</code>
Create a report from all ECMAScript resources.

**Kind**: instance method of <code>[CrcReporter](#CrcReporter)</code>  
**Returns**: <code>[array.&lt;CrcClass&gt;](#CrcClass)</code> - A list of CrcClasses.  

| Param | Type | Description |
| --- | --- | --- |
| results | <code>array.&lt;Result&gt;</code> | A list of result objects. |

<a name="CrcResponsibility"></a>

## CrcResponsibility
Evaluates objects for declarations of intent, i.e., responsibility.

**Kind**: global class  
<a name="CrcResponsibility.create"></a>

### CrcResponsibility.create(node, context) ⇒ <code>[CrcResponsibility](#CrcResponsibility)</code>
A factory method that generates a
[doctrine](https://github.com/eslint/doctrine) AST and
responsibility string (if found).

**Kind**: static method of <code>[CrcResponsibility](#CrcResponsibility)</code>  
**Returns**: <code>[CrcResponsibility](#CrcResponsibility)</code> - An object with a `doctrine` AST and the
stated responsibility for the `node`.  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>ASTNode</code> | An ESLint representation of ECMAScript programming elements. |
| context | <code>Context</code> | A summary object with `SourceCode` and file info. |

<a name="ClassMatcherCrcClass"></a>

## ClassMatcherCrcClass ⇐ <code>[CrcClass](#CrcClass)</code>
Create a `CrcClass` for ASPNodes identified by `ClassDeclarations` and
`ClassExpressions`.

**Kind**: global class  
**Extends**: <code>[CrcClass](#CrcClass)</code>  

* [ClassMatcherCrcClass](#ClassMatcherCrcClass) ⇐ <code>[CrcClass](#CrcClass)</code>
    * [.descriptor](#ClassMatcherCrcClass.descriptor) ⇒ <code>string</code>
    * [.factory(context)](#ClassMatcherCrcClass.factory) ⇒ <code>[CrcClass](#CrcClass)</code>

<a name="ClassMatcherCrcClass.descriptor"></a>

### ClassMatcherCrcClass.descriptor ⇒ <code>string</code>
**Kind**: static property of <code>[ClassMatcherCrcClass](#ClassMatcherCrcClass)</code>  
**Returns**: <code>string</code> - An ESQuery selector that identifies ClassDeclarations.  
<a name="ClassMatcherCrcClass.factory"></a>

### ClassMatcherCrcClass.factory(context) ⇒ <code>[CrcClass](#CrcClass)</code>
Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.

**Kind**: static method of <code>[ClassMatcherCrcClass](#ClassMatcherCrcClass)</code>  
**Returns**: <code>[CrcClass](#CrcClass)</code> - A `CrcClass` `NullObject`.  

| Param | Type | Description |
| --- | --- | --- |
| context | <code>Context</code> | An ESLint [Context](https://goo.Gl/tuUSG5) object with relevant information. |

**Example**  
```js
const crcClass = ClassMatcherCrcClass.factory(result, params);
```
<a name="astConfig"></a>

## astConfig : <code>object</code>
`eslint-plugin-crc`'s default Espree AST parsing options.

**Kind**: global constant  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| attachComment | <code>boolean</code> | Attach comments to the closest relevant  node as leadingComments and trailingComments. |
| comment | <code>boolean</code> | Create a top-level comments array containing  all comments. |
| ecmaFeatures | <code>object</code> |  |
| ecmaFeatures.experimentalObjectRestSpread | <code>boolean</code> | Allow  experimental object rest/spread. |
| ecmaFeatures.globalReturn | <code>boolean</code> | Enable return in global  scope. |
| ecmaFeatures.impliedStrict | <code>boolean</code> | Enable implied strict mode  (if ecmaVersion >= 5). |
| ecmaFeatures.jsx | <code>boolean</code> | Enable JSX parsing. |
| ecmaVersion | <code>number</code> | Specify the version of ECMAScript syntax  you want to use. Valid versions are: * 3 * 5 (default) * 6 (2015) * 7 (2016) * 8 (2017) * 9 You can also set to 2015 (same as 6), 2016 (same as 7), or 2017 (same as 8) to use the year-based naming. |
| loc | <code>boolean</code> | Attach line/column location information to each  node. |
| range | <code>boolean</code> | Attach range information to each node. |
| sourceType | <code>enum</code> | Specify which type of script you're parsing  (script or module, default is script). |
| tokens | <code>boolean</code> | Create a top-level tokens array containing  all tokens. `tokens` must be set to `true` in order for CRC models to  maintain a list of "references", i.e., where they themselves are referenced. |

