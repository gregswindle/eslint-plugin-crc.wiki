# `eslint-plugin-crc`<br>API documentation
> [![Inline docs](http://inch-ci.org/github/gregswindle/eslint-plugin-crc.svg?branch=develop&style=shields)](http://inch-ci.org/github/gregswindle/eslint-plugin-crc)

## Table of contents

<!-- toc -->

- [Modules](#modules)
- [eslint-plugin-crc/crc](#eslint-plugin-crccrc)
  * [module.exports ⏏](#moduleexports-%E2%8F%8F)
    + [module.exports.CrcClass](#moduleexportscrcclass)
    + [module.exports.CrcModel](#moduleexportscrcmodel)
- [eslint-plugin-crc/rules/crc-report](#eslint-plugin-crcrulescrc-report)
  * [eslint-plugin-crc/rules/crc-report~create(context) ⇒ Object](#eslint-plugin-crcrulescrc-reportcreatecontext-%E2%87%92-object)
- [ClassDeclarationCrcClass ⇐ [CrcClass](#CrcClass)](#classdeclarationcrcclass-%E2%87%90-crcclass%23crcclass)
  * [ClassDeclarationCrcClass.factory(node, context) ⇒ [CrcClass](#CrcClass)](#classdeclarationcrcclassfactorynode-context-%E2%87%92-crcclass%23crcclass)
- [CrcClass](#crcclass)
  * [new CrcClass([params])](#new-crcclassparams)
  * [CrcClass.factory(node, context) ⇒ [CrcClass](#CrcClass)](#crcclassfactorynode-context-%E2%87%92-crcclass%23crcclass)
- [CrcModel](#crcmodel)
  * [new CrcModel(params)](#new-crcmodelparams)

<!-- tocstop -->

<!-- tocend -->

## Modules

<dl>
<dt><a href="#module_eslint-plugin-crc/crc">eslint-plugin-crc/crc</a></dt>
<dd><p><code>crc</code> module.</p>
</dd>
<dt><a href="#module_eslint-plugin-crc/rules/crc-report">eslint-plugin-crc/rules/crc-report</a></dt>
<dd><p>An ESLint rule to identify ECMAScript <code>classes</code> and generate CRC Model reports.</p>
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
Represents a Class-Responsibility-Collaboration model, which expresses the
scope of an object's behaviors (**responsibilities**) and the objects it
depends on to fulfill its responsibilities (**collaborators**).

**Kind**: static property of <code>[module.exports](#exp_module_eslint-plugin-crc/crc--module.exports)</code>  
**See**: CrcModel  
<a name="module_eslint-plugin-crc/rules/crc-report"></a>

## eslint-plugin-crc/rules/crc-report
An ESLint rule to identify ECMAScript `classes` and generate CRC Model reports.

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| meta | <code>Object</code> | Provides metadata about the Rule. |
| meta.fixable | <code>String</code> | Either `"code"` or `"whitespace"` if the `--fix` option on the [command line](https://eslint.org/docs/user-guide/command-line-interface#fix) automatically fixes problems reported by the rule. **Important:** Without the `fixable` property, ESLint does not [apply fixes](https://eslint.org/docs/developer-guide/working-with-rules-new#applying-fixes) even if the rule implements `fix` functions. Omit the `fixable` property if the rule is not fixable. |
| meta.schema | <code>array.&lt;Object&gt;</code> | Specifies the [options](https://eslint.org/docs/developer-guide/working-with-rules-new#options-schemas) so ESLint can prevent invalid [rule configurations](https://eslint.org/docs/user-guide/configuring#configuring-rules). |
| meta.docs | <code>Object</code> | Provides Rule documentation. |
| meta.docs.category | <code>String</code> | Specifies the heading under which the rule is listed in the [rules index](https://eslint.org/docs/rules/). |
| meta.docs.description | <code>String</code> | Provides the short description of the rule in the [rules index](https://eslint.org/docs/rules/). |
| meta.docs.recommended | <code>Boolean</code> | Whether the "extends": `"eslint:recommended"` property in a [configuration file](https://eslint.org/docs/user-guide/configuring#extending-configuration-files) enables the rule. |

<a name="module_eslint-plugin-crc/rules/crc-report..create"></a>

### eslint-plugin-crc/rules/crc-report~create(context) ⇒ <code>Object</code>
Create an AST node visitor.

**Kind**: inner method of <code>[eslint-plugin-crc/rules/crc-report](#module_eslint-plugin-crc/rules/crc-report)</code>  
**Returns**: <code>Object</code> - An object with methods that ESLint calls to “visit”
nodes while traversing the abstract syntax tree (AST as defined by
[ESTree](https://github.com/estree/estree)) of JavaScript code.  

| Param | Type | Description |
| --- | --- | --- |
| context | <code>Context</code> | Contains additional functionality that is helpful for rules to do their jobs. As the name implies, the {@link  https://eslint.org/docs/developer-guide/working-with-rules-new#the-context-object `context`} object contains information that is relevant to the `context` of the rule. |

**Example**  
```js
eslint .
```
<a name="ClassDeclarationCrcClass"></a>

## ClassDeclarationCrcClass ⇐ <code>[CrcClass](#CrcClass)</code>
Create a `class` representation for use in a CrcClass
(Class-Responsibility-Collaboration model).

**Kind**: global class  
**Extends**: <code>[CrcClass](#CrcClass)</code>  
<a name="ClassDeclarationCrcClass.factory"></a>

### ClassDeclarationCrcClass.factory(node, context) ⇒ <code>[CrcClass](#CrcClass)</code>
Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.

**Kind**: static method of <code>[ClassDeclarationCrcClass](#ClassDeclarationCrcClass)</code>  
**Returns**: <code>[CrcClass](#CrcClass)</code> - A CrcClass `NullObject`.  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>ASTNode</code> | An abstract syntax tree node. |
| context | <code>Context</code> | An ESLint [Context](https://goo.gl/tuUSG5) object with relevant information. |

**Example**  
```js
const crcClass = ClassDeclarationCrcClass.factory(node, context);
```
<a name="CrcClass"></a>

## CrcClass
Represents `class` "summary" `Object` used for reporting.

**Kind**: global class  

* [CrcClass](#CrcClass)
    * [new CrcClass([params])](#new_CrcClass_new)
    * [.factory(node, context)](#CrcClass.factory) ⇒ <code>[CrcClass](#CrcClass)</code>

<a name="new_CrcClass_new"></a>

### new CrcClass([params])

| Param | Type | Description |
| --- | --- | --- |
| [params] | <code>Object</code> | A parameter object that sets all of the CrcClass's properties. |
| [params.name] | <code>string</code> | The source code identifier of the class or object to be modeled. |
| [params.description] | <code>string</code> | A summary of the object's purpose. |
| [params.node] | <code>ASTNode</code> | The abstract syntax tree node emitted by a [compatible parser](https://goo.gl/WngFV9). |
| [params.superClass] | <code>Object</code> | The `prototype` of the object being modeled. Defaults to `Object`. |

**Example**  
```js
const crcClass = new CrcClass({
  name: "Bravo",
  description: "Disambiguates the letter \"B\" when stating english letters.",
  superClass: Alpha,
  node: node
});
```
<a name="CrcClass.factory"></a>

### CrcClass.factory(node, context) ⇒ <code>[CrcClass](#CrcClass)</code>
Create a `CrcClass` from ESTree `Nodes` and ESLint Rule `Contexts`.

**Kind**: static method of <code>[CrcClass](#CrcClass)</code>  
**Returns**: <code>[CrcClass](#CrcClass)</code> - A NullObject for CrcClass.  
**See**: https://goo.gl/tuUSG5  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>ASTNode</code> | An abstract syntax tree node. |
| context | <code>Context</code> | An object with relevant information. |
|  | <code>string</code> |  |

**Example**  
```js
const crcClassFactory = new CrcModel();
const crcClass = crcClassFactory.factory(node, context);
```
<a name="CrcModel"></a>

## CrcModel
Represents a **Class-Responsibility-Collaboration model**, which expresses
the scope of an object's behaviors (**_responsibilities_**) and the objects
it depends on to fulfill its responsibilities (**_collaborators_**).

**Kind**: global class  
<a name="new_CrcModel_new"></a>

### new CrcModel(params)
Create a shadow Class-Responsibility-Collaboration model.


| Param | Type | Description |
| --- | --- | --- |
| params | <code>Object</code> | A parameter object that optionally sets all of the CrcModel's properties. |
| [params.class] | <code>[CrcClass](#CrcClass)</code> | A `class` representation. |
| [params.collaborators] | <code>[array.&lt;CrcClass&gt;](#CrcClass)</code> | A collection of zero or more CrcClasses that this object depends on. |
| params.responsibilities | <code>array.&lt;string&gt;</code> | A list of data this object must maintain and/or operations it must perform. |

**Example**  
```js
const crcModel = new CrcModel({
  class,
  responsibilities,
  collaborators
});
```
