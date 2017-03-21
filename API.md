[![Inline docs](http://inch-ci.org/github/gregswindle/eslint-plugin-crc.svg?branch=develop&style=shields)](http://inch-ci.org/github/gregswindle/eslint-plugin-crc)
## Classes

<dl>
<dt><a href="#CrcModelFormatter">CrcModelFormatter</a></dt>
<dd><p>Transforms one or more <code>CrcModel</code> objects into  human-readable,
HTML- and markdown-friendly tables, aka &quot;cards&quot;.</p>
</dd>
<dt><a href="#CrcModelListVisitor">CrcModelListVisitor</a></dt>
<dd><p>An &quot;interface&quot; that all visitors should extend.</p>
</dd>
<dt><a href="#CrcModelList">CrcModelList</a></dt>
<dd><p>Generates an ordered list of <code>CrcModels</code> based on source code strings or
buffers.</p>
</dd>
<dt><a href="#CrcModelPrototypeVisitor">CrcModelPrototypeVisitor</a> ⇐ <code><a href="#CrcModelListVisitor">CrcModelListVisitor</a></code></dt>
<dd><p>Identifies the <code>prototype</code> of each <code>CrcModel</code> in a <code>CrcModelList</code>.</p>
</dd>
<dt><a href="#CrcModelVisitor">CrcModelVisitor</a></dt>
<dd><p>Collects information needed to construct an overall CRC Model
by &quot;visiting&quot; the abstract syntax tree.</p>
</dd>
<dt><a href="#CrcModel">CrcModel</a></dt>
<dd><p>Represents a Class-Responsibility-Collaboration model, which expresses the
scope of an object&#39;s behaviors (responsibilities) and the objects it depends
on to fulfill its responsibilities (collaborators).</p>
</dd>
</dl>

<a name="CrcModelFormatter"></a>

## CrcModelFormatter
Transforms one or more `CrcModel` objects into  human-readable,
HTML- and markdown-friendly tables, aka "cards".

**Kind**: global class  

* [CrcModelFormatter](#CrcModelFormatter)
    * [new CrcModelFormatter(template)](#new_CrcModelFormatter_new)
    * [.format(crcModelList)](#CrcModelFormatter+format) ⇒ <code>string</code>

<a name="new_CrcModelFormatter_new"></a>

### new CrcModelFormatter(template)
Constructor - Creates a `CrcModelFormatter` object.


| Param | Type | Description |
| --- | --- | --- |
| template | <code>string</code> | A lodash-compliant template string. |

<a name="CrcModelFormatter+format"></a>

### crcModelFormatter.format(crcModelList) ⇒ <code>string</code>
Format - Generaters CRC Model "cards" out of a list of `CrcModels`.

**Kind**: instance method of <code>[CrcModelFormatter](#CrcModelFormatter)</code>  
**Returns**: <code>string</code> - HTML of human-readable CRC Models.  
**Requires**: <code>module:[lodash#template](https://lodash.com/docs/4.17.4#template)</code>  

| Param | Type | Description |
| --- | --- | --- |
| crcModelList | <code>[Array.&lt;CrcModel&gt;](#CrcModel)</code> | An array of `CrcModel` objects. |

<a name="CrcModelListVisitor"></a>

## CrcModelListVisitor
An "interface" that all visitors should extend.

**Kind**: global class  
<a name="CrcModelListVisitor+visit"></a>

### crcModelListVisitor.visit(crcModelList) ⇒ <code>undefined</code>
Perform operations on a `CrcModelList`.

**Kind**: instance method of <code>[CrcModelListVisitor](#CrcModelListVisitor)</code>  

| Param | Type | Description |
| --- | --- | --- |
| crcModelList | <code>[CrcModelList](#CrcModelList)</code> | An array of `CrcModels`. |

<a name="CrcModelList"></a>

## CrcModelList
Generates an ordered list of `CrcModels` based on source code strings or
buffers.

**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| code | <code>string</code> | The source code that was analyzed. |
| astParsingOptions | <code>object</code> | [Espree parsing options](https://github.com/eslint/espree/blob/master/espree.js#L624) defining how to tokenize the AST. |
| ast | <code>object</code> | The abstract syntax tree. |
| models | <code>array</code> | The `CrcModels` created. |


* [CrcModelList](#CrcModelList)
    * [new CrcModelList(code, [astParsingOptions])](#new_CrcModelList_new)
    * [.filterBy(predicate)](#CrcModelList+filterBy) ⇒ <code>array</code>
    * [.find(predicate)](#CrcModelList+find) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>null</code>
    * [.getPrototypeOf(crcModel)](#CrcModelList+getPrototypeOf) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>object</code>
    * [.groupBy(property, predicate)](#CrcModelList+groupBy) ⇒ <code>array</code>

<a name="new_CrcModelList_new"></a>

### new CrcModelList(code, [astParsingOptions])
Create a hadow of `CrcModelList`.


| Param | Type | Description |
| --- | --- | --- |
| code | <code>string</code> &#124; <code>buffer</code> | The source code to be analyzed. |
| [astParsingOptions] | <code>object</code> | [Espree parsing options](https://github.com/eslint/espree/blob/master/espree.js#L624) defining how to tokenize the AST. |

<a name="CrcModelList+filterBy"></a>

### crcModelList.filterBy(predicate) ⇒ <code>array</code>
Traverses the ast, returning an array of all elements predicate returns
truthy for.

**Kind**: instance method of <code>[CrcModelList](#CrcModelList)</code>  
**Returns**: <code>array</code> - Returns a new, filtered array of zero or more CrcModels.  

| Param | Type | Description |
| --- | --- | --- |
| predicate | <code>function</code> &#124; <code>object</code> | The function or identity invoked per iteration. |

<a name="CrcModelList+find"></a>

### crcModelList.find(predicate) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>null</code>
Iterates over the CrcModels collection, returning the first element
predicate returns truthy for.

**Kind**: instance method of <code>[CrcModelList](#CrcModelList)</code>  
**Returns**: <code>[CrcModel](#CrcModel)</code> &#124; <code>null</code> - Returns the matched CrcModel, else null.  

| Param | Type | Description |
| --- | --- | --- |
| predicate | <code>function</code> &#124; <code>object</code> | The function or object literal "matcher" invoked per iteration. |

**Example**  
```js
let alpha = crcModelList.find({name: 'Alpha'});
// => [object Object] // Alpha reference
```
<a name="CrcModelList+getPrototypeOf"></a>

### crcModelList.getPrototypeOf(crcModel) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>object</code>
Find a `CrcModel`'s prototype.

**Kind**: instance method of <code>[CrcModelList](#CrcModelList)</code>  
**Returns**: <code>[CrcModel](#CrcModel)</code> &#124; <code>object</code> - The prototype of the crcModel, or `Object`.  
**See**: The article [Strategies for prototype detection](https://github.com/gregswindle/eslint-plugin-crc/wiki/Strategies-for-prototype-detection) describes the definitions for identifying an object's
prototype from an AST.  

| Param | Type |
| --- | --- |
| crcModel | <code>[CrcModel](#CrcModel)</code> | 

**Example**  
```js
const crcModelList = new CrcModelList(code);
const visitor = crcModelList.find({name: 'CrcModelPrototypeVisitor'});
crcModelList.getPrototypeOf(visitor);
// => reference to the CrcModelListVisitor
```
<a name="CrcModelList+groupBy"></a>

### crcModelList.groupBy(property, predicate) ⇒ <code>array</code>
Creates an object composed transformed AST nodes, each of which has
property <code>name</code>. The <code>name</code> acts as "key" that can
be used by other methods like [find](#CrcModelList+find). The order
of grouped values is determined by the order they occur in the AST.

**Kind**: instance method of <code>[CrcModelList](#CrcModelList)</code>  
**Returns**: <code>array</code> - Returns the composed aggregate object array.  

| Param | Type | Description |
| --- | --- | --- |
| property | <code>string</code> | The property/key to group by. |
| predicate | <code>function</code> &#124; <code>object</code> | The iteratee to transform keys. |

<a name="CrcModelPrototypeVisitor"></a>

## CrcModelPrototypeVisitor ⇐ <code>[CrcModelListVisitor](#CrcModelListVisitor)</code>
Identifies the `prototype` of each `CrcModel` in a `CrcModelList`.

**Kind**: global class  
**Extends**: <code>[CrcModelListVisitor](#CrcModelListVisitor)</code>  

* [CrcModelPrototypeVisitor](#CrcModelPrototypeVisitor) ⇐ <code>[CrcModelListVisitor](#CrcModelListVisitor)</code>
    * [.getPrototypeByObjectCreate(crcModel, crcModelList)](#CrcModelPrototypeVisitor+getPrototypeByObjectCreate) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code>
    * [.getPrototypeByClassExtends(crcModel, crcModelList)](#CrcModelPrototypeVisitor+getPrototypeByClassExtends) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code>
    * [.getPrototypeByNewExpression(crcModel, crcModelList)](#CrcModelPrototypeVisitor+getPrototypeByNewExpression) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code>
    * [.visit(crcModelList)](#CrcModelPrototypeVisitor+visit) ⇒ <code>undefined</code>

<a name="CrcModelPrototypeVisitor+getPrototypeByObjectCreate"></a>

### crcModelPrototypeVisitor.getPrototypeByObjectCreate(crcModel, crcModelList) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code>
Find a `CrcModel`'s prototype when expressed with `Object.create`

**Kind**: instance method of <code>[CrcModelPrototypeVisitor](#CrcModelPrototypeVisitor)</code>  
**Returns**: <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code> - The `CrcModel`'s prototype or an `Error` if a prototype does not exist for it.'  

| Param | Type | Description |
| --- | --- | --- |
| crcModel | <code>[CrcModel](#CrcModel)</code> | The `CrcModel` whose prototype you need. |
| crcModelList | <code>[CrcModelList](#CrcModelList)</code> | The array of `CrcModels` to which the `CrcModel` in question belongs. |

<a name="CrcModelPrototypeVisitor+getPrototypeByClassExtends"></a>

### crcModelPrototypeVisitor.getPrototypeByClassExtends(crcModel, crcModelList) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code>
Find a `CrcModel`'s prototype when expressed with `extends`.

**Kind**: instance method of <code>[CrcModelPrototypeVisitor](#CrcModelPrototypeVisitor)</code>  
**Returns**: <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code> - The `CrcModel`'s prototype or an `Error` if a prototype does not exist for it.'  

| Param | Type | Description |
| --- | --- | --- |
| crcModel | <code>[CrcModel](#CrcModel)</code> | The `CrcModel` whose prototype you need. |
| crcModelList | <code>[CrcModelList](#CrcModelList)</code> | The array of `CrcModels` to which the `CrcModel` in question belongs. |

<a name="CrcModelPrototypeVisitor+getPrototypeByNewExpression"></a>

### crcModelPrototypeVisitor.getPrototypeByNewExpression(crcModel, crcModelList) ⇒ <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code>
Find a `CrcModel`'s prototype when expressed with the `new` keyword.

**Kind**: instance method of <code>[CrcModelPrototypeVisitor](#CrcModelPrototypeVisitor)</code>  
**Returns**: <code>[CrcModel](#CrcModel)</code> &#124; <code>Error</code> - The `CrcModel`'s prototype or an `Error` if a prototype does not exist for it.'  

| Param | Type | Description |
| --- | --- | --- |
| crcModel | <code>[CrcModel](#CrcModel)</code> | The `CrcModel` whose prototype you need. |
| crcModelList | <code>[CrcModelList](#CrcModelList)</code> | The array of `CrcModels` to which the `CrcModel` in question belongs. |

<a name="CrcModelPrototypeVisitor+visit"></a>

### crcModelPrototypeVisitor.visit(crcModelList) ⇒ <code>undefined</code>
Traverses a `CrcModelList`'s AST to find and assign object prototypes
to each `CrcModel#superClass` property.

**Kind**: instance method of <code>[CrcModelPrototypeVisitor](#CrcModelPrototypeVisitor)</code>  
**Extends**: <code>[visit](#CrcModelListVisitor+visit)</code>  
**Overrides**: <code>[visit](#CrcModelListVisitor+visit)</code>  

| Param | Type | Description |
| --- | --- | --- |
| crcModelList | <code>[CrcModelList](#CrcModelList)</code> | An array of `CrcModels`. |

<a name="CrcModelVisitor"></a>

## CrcModelVisitor
Collects information needed to construct an overall CRC Model
by "visiting" the abstract syntax tree.

**Kind**: global class  

* [CrcModelVisitor](#CrcModelVisitor)
    * [.isDeclaration(node)](#CrcModelVisitor.isDeclaration) ⇒ <code>boolean</code>
    * [.getCrcModelOptions(node)](#CrcModelVisitor.getCrcModelOptions) ⇒ <code>object</code>
    * [.getModelDeclaredInRange(node, crcModelList)](#CrcModelVisitor.getModelDeclaredInRange) ⇒ <code>array</code>
    * [.inOwnDeclarationScope(node, crcModel)](#CrcModelVisitor.inOwnDeclarationScope) ⇒ <code>boolean</code>

<a name="CrcModelVisitor.isDeclaration"></a>

### CrcModelVisitor.isDeclaration(node) ⇒ <code>boolean</code>
**Kind**: static method of <code>[CrcModelVisitor](#CrcModelVisitor)</code>  
**Returns**: <code>boolean</code> - `true` if the `node` is a declaration; otherwise false.  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>object</code> | An Espree AST node. |

<a name="CrcModelVisitor.getCrcModelOptions"></a>

### CrcModelVisitor.getCrcModelOptions(node) ⇒ <code>object</code>
**Kind**: static method of <code>[CrcModelVisitor](#CrcModelVisitor)</code>  
**Returns**: <code>object</code> - An Espress node "summary" object.  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>object</code> | An Espree AST node. |

<a name="CrcModelVisitor.getModelDeclaredInRange"></a>

### CrcModelVisitor.getModelDeclaredInRange(node, crcModelList) ⇒ <code>array</code>
**Kind**: static method of <code>[CrcModelVisitor](#CrcModelVisitor)</code>  
**Returns**: <code>array</code> - `CrcModel` collaborators.  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>object</code> | An Espree node in the AST. |
| crcModelList | <code>crcModelList</code> | An array of `CrcModels`. |

<a name="CrcModelVisitor.inOwnDeclarationScope"></a>

### CrcModelVisitor.inOwnDeclarationScope(node, crcModel) ⇒ <code>boolean</code>
**Kind**: static method of <code>[CrcModelVisitor](#CrcModelVisitor)</code>  
**Returns**: <code>boolean</code> - `true` if the `node` is a collaborator; otherwise false.  

| Param | Type | Description |
| --- | --- | --- |
| node | <code>object</code> | As Espree AST node. |
| crcModel | <code>[CrcModel](#CrcModel)</code> | The `CrcModel` |

<a name="CrcModel"></a>

## CrcModel
Represents a Class-Responsibility-Collaboration model, which expresses the
scope of an object's behaviors (responsibilities) and the objects it depends
on to fulfill its responsibilities (collaborators).

**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| name | <code>string</code> | The source code identifier of the class or object to be modeled. |
| collaborators | <code>array</code> | A collection of zero or more CrcModels that this object depends on. |
| references | <code>array</code> | A collection of zero or more Espree Tokens representing where this object is used in the source code. |
| identifier | <code>object</code> | An Espree Identifier object. |
| responsibilities | <code>array</code> | A list of data this object must maintain and/or operations it must perform. |
| declaration | <code>object</code> | The Espree Identifier that represents "where" this object was declared into being. |
| superClass | <code>object</code> | The `prototype` of the object being modeled. Defaults to `Object`. |


* [CrcModel](#CrcModel)
    * [new CrcModel(name, [options])](#new_CrcModel_new)
    * [.factory(options, ast)](#CrcModel.factory) ⇒ <code>[CrcModel](#CrcModel)</code>

<a name="new_CrcModel_new"></a>

### new CrcModel(name, [options])
Create a Class-Responsibility-Collaboration model.


| Param | Type | Description |
| --- | --- | --- |
| name | <code>string</code> | The source code identifier of the class or object to be modeled. |
| [options] | <code>object</code> | A parameter object that optionally sets all of the CrcModel's properties. |
| [options.collaborators] | <code>array</code> | A collection of zero or more CrcModels that this object depends on. |
| [options.references] | <code>array</code> | A collection of zero or more Espree Tokens representing where this object is used in the source code. |
| [options.identifier] | <code>object</code> | An Espree Identifier object. |
| [options.responsibilities] | <code>array</code> | A list of data this object must maintain and/or operations it must perform. |
| [options.declaration] | <code>object</code> | The Espree Identifier that represents "where" this object was declared into being. |
| [options.superClass] | <code>object</code> | The `prototype` of the object being modeled. Defaults to `Object`. |

<a name="CrcModel.factory"></a>

### CrcModel.factory(options, ast) ⇒ <code>[CrcModel](#CrcModel)</code>
**Kind**: static method of <code>[CrcModel](#CrcModel)</code>  
**Returns**: <code>[CrcModel](#CrcModel)</code> - A CrcModel object.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>object</code> | A parameter object that optionally sets all of the CrcModel's properties. |
| options.name | <code>string</code> | The source code identifier of the class or object to be modeled. |
| [options.collaborators] | <code>array</code> | A collection of zero or more CrcModels that this object depends on. |
| options.references | <code>array</code> | A collection of zero or more Espree Tokens representing where this object is used in the source code. |
| [options.identifier] | <code>object</code> | An Espree Identifier object. |
| [options.responsibilities] | <code>array</code> | A list of data this object must maintain and/or operations it must perform. |
| [options.declaration] | <code>object</code> | The Espree Identifier that represents "where" this object was declared into being. |
| ast | <code>object</code> | The Espree abstract syntax tree used to analyze the codebase. |

---
### Generate HTML-based JSDoc API documentation

#### 1. Clone the repository.

```bash
$ git clone https://github.com/gregswindle/eslint-plugin-crc.git && cd $_
```

#### 2. Install all dependencies with `npm` or `yarn`.

##### 2.1. `npm`
```bash
$ npm install
```

##### 2.2. `yarn`

```bash
$ yarn install
```
#### 3. Create the documentation.

```bash
$ npm run docs
```

#### 4. View in your browser.

```bash
// x.y.z is the current semantic version
$ open ./docs/eslint-plugin-crc/x.y.z/index.html
```
