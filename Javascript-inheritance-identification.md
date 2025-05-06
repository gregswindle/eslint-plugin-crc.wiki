> Engineers and developers must first understand a software product before they can extend, repair, or improve such products.  Class-Responsibilities-Collaborator (CRC) models combat complexity with simplicity: their very structure encourages designers to focus on product behavior instead of programming mechanics.

## Table of contents

<!-- toc -->

- [1. Identifying JavaScript inheritance for ORC Models](#1-identifying-javascript-inheritance-for-orc-models)
- [2. Four definitions of prototypical inheritance](#2-four-definitions-of-prototypical-inheritance)
  * [2.1. Definition 1](#21-definition-1)
  * [2.2. Definition 2: `constructor`s](#22-definition-2-constructors)
  * [2.3. Definition 3 - `extends`](#23-definition-3---extends)
  * [2.4. Definition 4 - `Object.setPrototypeOf`](#24-definition-4---objectsetprototypeof)
- [3. Syntax constructs](#3-syntax-constructs)
  * [3.1. Source code](#31-source-code)
  * [3.2. `espree@3.4.3` AST](#32-espree343-ast)
  * [3.3. Node identification](#33-node-identification)
- [4. Constructor functions](#4-constructor-functions)
  * [4.1. Source code](#41-source-code)
  * [4.2. `espree@3.4.3` AST](#42-espree343-ast)
  * [4.3. Node identification](#43-node-identification)
- [5. `Object.create` assignment](#5-objectcreate-assignment)
  * [5.1. Source code](#51-source-code)
  * [5.2. `espree@3.4.3` AST](#52-espree343-ast)
  * [5.3. Node identification](#53-node-identification)
- [6. `class` keyword expressions](#6-class-keyword-expressions)
  * [6.1. Source code](#61-source-code)
  * [6.2. `espree@3.4.3` AST](#62-espree343-ast)
  * [6.3. Node identification](#63-node-identification)

<!-- tocstop -->

<!-- tocend -->

## 1. Identifying JavaScript inheritance for ORC Models

> JavaScript is an object-based language based on prototypes, rather than being
> class-based. Because of this different basis, it can be less apparent how
> JavaScript allows you to create hierarchies of objects and to have inheritance
> of properties and their values.
>
> Details of the object model. (n.d.). Retrieved August 01, 2017, from
> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Details_of_the_Object_Model

Engineers and developers must first understand a software product before they can extend, repair, or improve such products.  Class-Responsibilities-Collaborator (CRC) models combat complexity with simplicity: their very structure encourages designers to focus on

* Classes
* Responsibilities
* Collaborators

Despite ES2105's implementation of `class`, `extends`, `super`, `static` keywords, JavaScript did not become a class-based language. On the contrary, JavaScript remains a **object-based language**. Programmers who hope to corral complex JavaScript source code must first understand that JavaScript implements two essential OOP features -- inheritance and polymorphism -- with `prototype` chains instead of classes. Indeed, it is vital to identify and define all possible OOP techniques in JavaScript in order to generate Object-Responsibilities-Collaborator model reports.

## 2. Four definitions of prototypical inheritance

In JavaScript runtime contexts, we can discover an object's prototype using either `Object.getPrototypeOf` or `Reflect.getPrototypeOf`. These methods are not available for execution during static code analysis, however, so we need to define strategies for identifying an object's prototype based on a program's abstract syntax tree.

There are four ways to create `Objects` with prototype chains in JavaScript;
therefore, there are four ways to identify Objects for CRC model representation.

The article "JSClassFinder: A Tool to Detect Class-like Structures in JavaScript" prescribes two definitions for identifying what the authors call "classes":<sup>[\[2\]](https://arxiv.org/pdf/1602.05891.pdf)</sup>

An object is a tuple (`C`, _A_, _M_), where

* `C` is the object name,
* _A_ = {_a<sub>1</sub>_, _a<sub>2</sub>_, . . . , _a<sub>p</sub>_} are the attributes defined by the object, and
* _M_ = {_m<sub>1</sub>_, _m<sub>2</sub>_, . . . , _m<sub>q</sub>_} are the methods.

> **Note**: In the following definitions, the variable _A_ (object attributes) is synonymous with the official ECMAScript term `property`.

### 2.1. Definition 1

An object (`C`, _A_, _M_), defined in a program _P_, must respect the following conditions:

* _P_ must have a function with name `C`.
* _P_ must include at least one expression of type
    * `new C()` or
    * `Object.create(C.prototype)`.
* For each _a_ ∈ _A_,

    * The function `C` must include an assignment `this.a = Exp` or
    * _P_ must include an assignment `C.prototype.a = Exp`.

* For each _m_ ∈ _M_,

    * function `C` must include an assignment `this.m = function {Exp}` or
    * _P_ must include an assignment `C.prototype.m = function {Exp}`.

### 2.2. Definition 2: `constructor`s

Assuming that (`C1`, _A1_, _M1_) and (`C2`, _A2_, _M2_) are objects in a program _P_, we define that `C2` is a prototype of `C1` if one of the following conditions holds:

* _P_ includes an assignment `C2.prototype = new C1()`.
* _P_ includes an assignment `C2.prototype = Object.create(C1.prototype)`.
* _P_ includes an assignment `C2.prototype.constructor = C2`. <sup>[3]</sup>

### 2.3. Definition 3 - `extends`

ECMAScript 2015 (aka ECMAScript 6) introduced the `class` syntax, which is a form of syntactic-sugar around Object prototypes. When using `classes`, we express prototypal inheritance with the `extends` keyword <sup>[\[4\]](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)</sup>, e.g.,

```javascript
class CrcModelMarkdownFormatter extends CrcModelFormatter {
    // stuff here
}
```
Assuming that (`C1`, _A1_, _M1_) and (`C2`, _A2_, _M2_) are objects in a program _P_, we define that `C2` is a prototype of `C1` if one of the following conditions holds:

* _P_ includes a declaration `class C2 extends C1`.

### 2.4. Definition 4 - `Object.setPrototypeOf`

ECMAScript 6 also introduced the static method `Object.setPrototypeOf` to enable prototypal inheritance.

Assuming that (`C1`, _A1_, _M1_) and (`C2`, _A2_, _M2_) are objects in a program _P_, we define that `C2` is a prototype of `C1` if _P_ includes an expression `Object.setPrototypeOf(C2.prototype, C1)`.

> :link: [Inheritance and the prototype chain][mdn-inheritance-proto-chain-url]
> goes into more detail.

### 2.5. Object property inheritance matrix

| Property inheritance                         | Notes              |
|----------------------------------------------|--------------------|
| `Function.prototype.call()`                  |                    |
| `Function.prototype.apply()`                 |                    |
| `this.propertyName` assignment               |                    |
| `Function.prototype.propertyName` assignment |                    |

### 2.6. Object method inheritance matrix

| Method inheritance                                   | Notes              |
|------------------------------------------------------|--------------------|
| `this.methodName = FunctionExpression`               |                    |
| `Function.prototype.methodName = FunctionExpression` |                    |

### 2.7. `constructor` inheritance matrix



| Method inheritance                                   | Notes              |
|------------------------------------------------------|--------------------|
| `Fxn2.prototype = new Fxn1()`                        |                    |
| `Fxn2.prototype = Object.create(Fxn1.prototype)`     |                    |
| `Fxn2.prototype.constructor = Fxn2`                  |                    |



## 3. Syntax constructs

### 3.1. Source code

```js
const o = {a: 1}

// The newly created object o has Object.prototype as its [[Prototype]]
// o has no own property named 'hasOwnProperty'
// hasOwnProperty is an own property of Object.prototype.
// So o inherits hasOwnProperty from Object.prototype
// Object.prototype has null as its prototype.
// o ---> Object.prototype ---> null

const b = ['yo', 'whadup', '?']

// Arrays inherit from Array.prototype
// (which has methods indexOf, forEach, etc.)
// The prototype chain looks like:
// b ---> Array.prototype ---> Object.prototype ---> null

function f() {
  return 2
}

// Functions inherit from Function.prototype
// (which has methods call, bind, etc.)
// f ---> Function.prototype ---> Object.prototype ---> null
```

### 3.2. `espree@3.4.3` AST


### 3.3. Node identification

## 4. Constructor functions

### 4.1. Source code

```js
// esquery: 
// FunctionDeclaration > BlockStatement > ExpressionStatement > AssignmentExpression > MemberExpression > ThisExpression
function Polygon(height, width) {
  this.height = height
  this.width = width
}

// esquery:
// FunctionDeclaration > BlockStatement > ExpressionStatement > CallExpression
function Square(sideLength) {
  // Inherit Polygon's properties.
  // Without Polygon.call (or Polygon.apply),
  // s.hasOwnProperty('height') => false
  Polygon.call(this, sideLength, sideLength)
}

// Inherit Polygon's constructor
// Omitting this results in
// s instanceof Polygon => false
// esquery:
// ExpressionStatement > AssignmentExpression > CallExpression
Square.prototype = Object.create(Polygon.prototype)

Square.prototype.area = function() {
  return this.height * this.width
}

let p = new Polygon(2, 2)
// p is an object with own properties 'height' and 'width'
// p.[[Prototype]] is the value of Polygon.prototype when new Polygon is executed

let s = new Square(2)
// s is an object with own properties 'height' and 'width'
// s.[[Prototype]] is the value of Polygon.prototype when new Square is executed

s instanceof Square
// => true
s instanceof Polygon
// => true
p instanceof Square
// => false
Polygon.prototype.isPrototypeOf(s)
// => true
```

### 4.2. `espree@3.4.3` AST


### 4.3. Node identification

## 5. `Object.create` assignment

### 5.1. Source code

```js
const a = {a: 1}
// a ---> Object.prototype ---> null

const b = Object.create(a)
// b ---> a ---> Object.prototype ---> null
console.log(b.a); // 1 (inherited)

const c = Object.create(b)
// c ---> b ---> a ---> Object.prototype ---> null

const d = Object.create(null)
// d ---> null
console.log(d.hasOwnProperty)
// undefined, because d doesn't inherit from Object.prototype
```

### 5.2. `espree@3.4.3` AST


### 5.3. Node identification

## 6. `class` keyword expressions

Inheritance is simple with `espree`: look for the `superClass<Identifier>`
property of a `ClassDeclaration`:

### 6.1. Source code

```js
class Polygon {
  constructor(height, width) {
    this.height = height
    this.width = width
  }
}

class Square extends Polygon {
  constructor(sideLength) {
    super(sideLength, sideLength)
  }
  get area() {
    return this.height * this.width
  }
  set sideLength(newLength) {
    this.height = newLength
    this.width = newLength
  }
}
```

### 6.2. `espree@3.4.3` AST

> [:link: View in AST Explorer][class-inheritance-espree-ast-url]

Note that the second `class` -- `Square` -- has the property `superClass<Identifier>`:

![AST of a class with a prototypical chain][class-inheritance-espree-ast-img]

### 6.3. Node identification

```

```

[class-inheritance-espree-ast-img]: ./.assets/media/img/class-inheritance-espree-ast.png
[class-inheritance-espree-ast-url]: http://astexplorer.net/#/gist/cb25cc8c47fc1790c5f35cb656767333/dc9eb5ad97f7000a488d6a3498408b0c40770306
[mdn-inheritance-proto-chain-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain
