# `eslint-plugin-crc`<br>API documentation
> [![Inline docs](http://inch-ci.org/github/gregswindle/eslint-plugin-crc.svg?branch=develop&style=shields)](http://inch-ci.org/github/gregswindle/eslint-plugin-crc)

## Table of contents

<!-- toc -->

- [Modules](#modules)
- [crc-generator](#crc-generator)
  * [crc-generator~create(context) ⇒ Object](#crc-generatorcreatecontext-%E2%87%92-object)
- [CrcModel](#crcmodel)
  * [new CrcModel(name, [options])](#new-crcmodelname-options)
  * [CrcModel.factory(node, context) ⇒ [CrcModel](#CrcModel)](#crcmodelfactorynode-context-%E2%87%92-crcmodel%23crcmodel)

<!-- tocstop -->

<!-- tocend -->

## Modules

<dl>
<dt><a href="#module_crc-generator">crc-generator</a></dt>
<dd><p>An ESLint rule to identify ECMAScript <code>classes</code> and generate CRC Model reports.</p>
</dd>
</dl>

<a name="module_crc-generator"></a>

## crc-generator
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

<a name="module_crc-generator..create"></a>

### crc-generator~create(context) ⇒ <code>Object</code>
Create an AST node visitor.

**Kind**: inner method of <code>[crc-generator](#module_crc-generator)</code>  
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
<a name="CrcModel"></a>

## CrcModel
Represents a **Class-Responsibility-Collaboration model**, which expresses
the scope of an object's behaviors (**_responsibilities_**) and the objects
it depends on to fulfill its responsibilities (**_collaborators_**).

**Kind**: global class  

* [CrcModel](#CrcModel)
    * [new CrcModel(name, [options])](#new_CrcModel_new)
    * [.factory(node, context)](#CrcModel.factory) ⇒ <code>[CrcModel](#CrcModel)</code>

<a name="new_CrcModel_new"></a>

### new CrcModel(name, [options])
Create a shadow Class-Responsibility-Collaboration model.


| Param | Type | Description |
| --- | --- | --- |
| name | <code>string</code> | The source code identifier of the class or object to be modeled. |
| [options] | <code>Object</code> | A parameter object that optionally sets all of the CrcModel's properties. |
| [options.collaborators] | <code>[array.&lt;CrcModel&gt;](#CrcModel)</code> | A collection of zero or more CrcModels that this object depends on. |
| [options.description] | <code>string</code> | A summary of the object's purpose. |
| [options.references] | <code>[array.&lt;CrcModel&gt;](#CrcModel)</code> | A collection of zero or more Espree Tokens representing where this object is used in the source code. |
| [options.identifier] | <code>Object</code> | An Espree Identifier object. |
| [options.responsibilities] | <code>array.&lt;string&gt;</code> | A list of data this object must maintain and/or operations it must perform. |
| [options.declaration] | <code>Object</code> | The Espree Identifier that represents "where" this object was declared into being. |
| [options.superClass] | <code>Object</code> | The `prototype` of the object being modeled. Defaults to `Object`. |

**Example**  
```js
const crcModel = new CrcModel("Bravo", {
  superClass: Alpha
});
```
<a name="CrcModel.factory"></a>

### CrcModel.factory(node, context) ⇒ <code>[CrcModel](#CrcModel)</code>
**Kind**: static method of <code>[CrcModel](#CrcModel)</code>  
**Returns**: <code>[CrcModel](#CrcModel)</code> - A shadow CrcModel.  
**See**: https://eslint.org/docs/developer-guide/working-with-rules-new#the-context-object  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>ASTNode</code> | An abstract syntax tree node. |
| context | <code>Context</code> | An object with relevant information. |

**Example**  
```js
const crcModel = CrcModel.factory(node, context);
```
