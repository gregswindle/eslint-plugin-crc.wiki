# `eslint-plugin-crc`<br>API documentation
> [![Inline docs](http://inch-ci.org/github/gregswindle/eslint-plugin-crc.svg?branch=develop&style=shields)](http://inch-ci.org/github/gregswindle/eslint-plugin-crc)

## Table of contents

<!-- toc -->

- [Modules](#modules)
- [eslint-plugin-crc/crc](#eslint-plugin-crccrc)
  * [module.exports ⏏](#moduleexports-%E2%8F%8F)
    + [module.exports.CrcClass](#moduleexportscrcclass)
    + [module.exports.CrcModel](#moduleexportscrcmodel)
- [CrcClass](#crcclass)
  * [new CrcClass([params])](#new-crcclassparams)
  * [CrcClass.factory(context) ⇒ [CrcClass](#CrcClass)](#crcclassfactorycontext-%E2%87%92-crcclass%23crcclass)
- [CrcContext](#crccontext)
  * [CrcContext.create(result, descriptorFactory) ⇒ [CrcContext](#CrcContext)](#crccontextcreateresult-descriptorfactory-%E2%87%92-crccontext%23crccontext)
- [CrcModel](#crcmodel)
  * [new CrcModel(params)](#new-crcmodelparams)
- [CrcResponsibility](#crcresponsibility)
  * [CrcResponsibility.create(node, context) ⇒ [CrcResponsibility](#CrcResponsibility)](#crcresponsibilitycreatenode-context-%E2%87%92-crcresponsibility%23crcresponsibility)

<!-- tocstop -->

<!-- tocend -->

## Modules

<dl>
<dt><a href="#module_eslint-plugin-crc/crc">eslint-plugin-crc/crc</a></dt>
<dd><p><code>crc</code> module.</p>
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
<a name="CrcClass"></a>

## CrcClass
Represents `class` "summary" `Object` used for reporting.

**Kind**: global class  

* [CrcClass](#CrcClass)
    * [new CrcClass([params])](#new_CrcClass_new)
    * [.factory(context)](#CrcClass.factory) ⇒ <code>[CrcClass](#CrcClass)</code>

<a name="new_CrcClass_new"></a>

### new CrcClass([params])

| Param | Type | Description |
| --- | --- | --- |
| [params] | <code>Object</code> | A parameter object that sets all of the CrcClass's properties. |
| [params.code] | <code>SourceCode</code> | The ESLint [`SourceCode`](http://bit.ly/2kfR79f) object. |
| [params.name] | <code>string</code> | The source code identifier of the class or object to be modeled. |
| [params.description] | <code>string</code> | A summary of the object's purpose. |
| [params.superClass] | <code>[CrcClass](#CrcClass)</code> | The `prototype` of the object being modeled. Defaults to `Object`. |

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
| descriptorFactory | <code>object</code> | An object that identifies ASTNodes with ESQuery selectors. |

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
| [params.responsibilities] | <code>[array.&lt;CrcResponsibility&gt;](#CrcResponsibility)</code> | A list of data this object must maintain and/or operations it must perform. |

**Example**  
```js
const crcModel = new CrcModel({
  class,
  responsibilities,
  collaborators
});
```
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

