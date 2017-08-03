# How to identify JavaScript inheritance

Engineers and developers must first understand a software product before they can extend, repair, or improve such products.  Class-Responsibilities-Collaborators (CRC) Models are useful Agile modeling tools, but in order to be effective, they must be accurate. In the context of JavaScript, that includes accurately identifying inheritance whenever it occurs. Since JavaScript inheritance occurs with `prototype` chains instead of `class` definitions, we must define all possible ways of sharing `prototype` chains.

## Table of contents

<!-- toc -->

- [1. `prototype`-based inheritance](#1-prototype-based-inheritance)
- [2. JavaScript objects defined](#2-javascript-objects-defined)
- [3. Prototypal inheritance](#3-prototypal-inheritance)
- [4. Property inheritance](#4-property-inheritance)
  * [4.1. Annotated source code example](#41-annotated-source-code-example)
  * [4.2. Property inheritance identification](#42-property-inheritance-identification)
    + [4.2.1. By `Function.prototype.call()`](#421-by-functionprototypecall)
    + [4.2.2. By `Function.prototype.apply()`](#422-by-functionprototypeapply)
    + [4.2.3. By `this.propertyName` assignment](#423-by-thispropertyname-assignment)
    + [4.2.4. By `Function.prototype.propertyName` assignment](#424-by-functionprototypepropertyname-assignment)
- [5. Method inheritance](#5-method-inheritance)
  * [5.1. Annotated source code example](#51-annotated-source-code-example)
  * [5.2. Method inheritance identification](#52-method-inheritance-identification)
    + [5.2.1. By `this.methodName = FunctionExpression`](#521-by-thismethodname--functionexpression)
    + [5.2.2. By `Function.prototype.methodName = FunctionExpression`](#522-by-functionprototypemethodname--functionexpression)
- [6. Constructor inheritance](#6-constructor-inheritance)
  * [6.1. Annotated source code example](#61-annotated-source-code-example)
  * [6.2. Constructor inheritance identification](#62-constructor-inheritance-identification)
    + [6.2.1. By `NewExpression`](#621-by-newexpression)
    + [6.2.2. By `Object.create`](#622-by-objectcreate)
    + [6.2.3. By constructor assignment](#623-by-constructor-assignment)
- [7. `class` inheritance](#7-class-inheritance)
  * [7.1. Annotated source code example](#71-annotated-source-code-example)
  * [7.2. Class inheritance identification by `extends` and `super`](#72-class-inheritance-identification-by-extends-and-super)

<!-- tocstop -->

<!-- tocend -->

## 1. `prototype`-based inheritance

> JavaScript is an object-based language based on prototypes, rather than being
> class-based. Because of this different basis, it can be less apparent how
> JavaScript allows you to create hierarchies of objects and to have inheritance
> of properties and their values.
>
> Details of the object model. (n.d.). Retrieved August 01, 2017, from
> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Details_of_the_Object_Model

 Despite ES2105's implementation of `class`, `extends`, `super`, `static` keywords, JavaScript did not suddenly become a class-based language. Programmers who hope to corral JavaScript complexity must first understand that JavaScript implements two essential OOP features -- inheritance and polymorphism -- with `prototype` chains instead of classes. Indeed, it is vital to identify and define all possible OOP techniques in JavaScript in order to generate Class-Responsibilities-Collaborators model reports.

## 2. JavaScript objects defined

In their simplest form, JavaScript objects are "collections" of properties.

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

An object _method_ is simply a property whose value is a function:

```js
const o = {
  a: 1,
  f: function () {
    return 2
  }
}
```

When we declare functions that contain `this` expressions, these functions can be used as constructors:

```js
function Polygon(height, width) {
  this.height = height
  this.width = width
}
```

## 3. Prototypal inheritance

Unlike class-based object-oriented (OO) languages, Javascript "inherits" properties, methods, and constructors by linking to `[[Prototype]]`s.


## 4. Property inheritance

|    | Property inheritance                         |
|---:|----------------------------------------------|
| 1. | `Function.prototype.call()`                  |
| 2. | `Function.prototype.apply()`                 |
| 3. | `this.propertyName` assignment               |
| 4. | `Function.prototype.propertyName` assignment |

### 4.1. Annotated source code example


### 4.2. Property inheritance identification


#### 4.2.1. By `Function.prototype.call()`


#### 4.2.2. By `Function.prototype.apply()`


#### 4.2.3. By `this.propertyName` assignment


#### 4.2.4. By `Function.prototype.propertyName` assignment


## 5. Method inheritance

|    | Method inheritance                                   |
|---:|------------------------------------------------------|
| 1. | `this.methodName = FunctionExpression`               |
| 2. | `Function.prototype.methodName = FunctionExpression` |

### 5.1. Annotated source code example


### 5.2. Method inheritance identification


#### 5.2.1. By `this.methodName = FunctionExpression`


#### 5.2.2. By `Function.prototype.methodName = FunctionExpression`



## 6. Constructor inheritance

Constructor functions can be inherited three ways.

|    | Constructor inheritance                           |
|---:|---------------------------------------------------|
| 1. | `Fxn2.prototype = new Fxn1()`                     |
| 2. | `Fxn2.prototype = Object.create(Fxn1.prototype)`  |
| 3. | `Fxn2.prototype.constructor = Fxn2`               |

### 6.1. Annotated source code example

```js
function Polygon(height, width) {
  this.height = height
  this.width = width
}

function Square(sideLength) {
  // Inherit Polygon's properties.
  // Without Polygon.call (or Polygon.apply),
  // s.hasOwnProperty('height') => false
  Polygon.call(this, sideLength, sideLength)
}

// Inherit Polygon's constructor
// Omitting this results in
// s instanceof Polygon => false

// Option 1: by NewExpression
Square.prototype = new Polygon()

// Option 2: by Object.create
Square.prototype = Object.create(Polygon.prototype)

// Option 3: by constructor assignment
Square.prototype.constructor = Polygon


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

### 6.2. Constructor inheritance identification

Given the following `FunctionDeclarations`:

```js
function Polygon(height, width) {
  this.height = height
  this.width = width
}

function Square(sideLength) {
  Polygon.call(this, sideLength, sideLength)
}
```

Identify constructor inheritance.

#### 6.2.1. By `NewExpression`

```js
// Option 1: by NewExpression
Square.prototype = new Polygon()
```

`esquery` selector:

```js
ExpressionStatement > [left.property.name="prototype"][right.type="NewExpression"]
// =>
[
  {
    "type": "AssignmentExpression",
    "operator": "=",
    "left": {
      "type": "MemberExpression",
      "computed": false,
      "object": {
        "type": "Identifier",
        "name": "Square"
      },
      "property": {
        "type": "Identifier",
        "name": "prototype"
      }
    },
    "right": {
      "type": "NewExpression",
      "callee": {
        "type": "Identifier",
        "name": "Polygon"
      },
      "arguments": []
    }
  }
]
```

####  6.2.2. By `Object.create`

```js
// Option 2: by Object.create
Square.prototype = Object.create(Polygon.prototype)
```

`esquery` selector:

```js
AssignmentExpression[left.property.name="prototype"][right.type="CallExpression"],[right.callee.object.name="Object"][callee.property.name="create"][arguments] [object][property.name="prototype"]
// =>
[
  {
    "type": "AssignmentExpression",
    "operator": "=",
    "left": {
      "type": "MemberExpression",
      "computed": false,
      "object": {
        "type": "Identifier",
        "name": "Square"
      },
      "property": {
        "type": "Identifier",
        "name": "prototype"
      }
    },
    "right": {
      "type": "CallExpression",
      "callee": {
        "type": "MemberExpression",
        "computed": false,
        "object": {
          "type": "Identifier",
          "name": "Object"
        },
        "property": {
          "type": "Identifier",
          "name": "create"
        }
      },
      "arguments": [
        {
          "type": "MemberExpression",
          "computed": false,
          "object": {
            "type": "Identifier",
            "name": "Polygon"
          },
          "property": {
            "type": "Identifier",
            "name": "prototype"
          }
        }
      ]
    }
  }
]
```

####  6.2.3. By constructor assignment

```js
// Option 3: by constructor assignment
Square.prototype.constructor = Polygon
```

`esquery` selector:

```js
AssignmentExpression[left.property.name="constructor"][right.type="Identifier"]
// =>
[
  {
    "type": "AssignmentExpression",
    "operator": "=",
    "left": {
      "type": "MemberExpression",
      "computed": false,
      "object": {
        "type": "MemberExpression",
        "computed": false,
        "object": {
          "type": "Identifier",
          "name": "Square"
        },
        "property": {
          "type": "Identifier",
          "name": "prototype"
        }
      },
      "property": {
        "type": "Identifier",
        "name": "constructor"
      }
    },
    "right": {
      "type": "Identifier",
      "name": "Polygon"
    }
  }
]
```

## 7. `class` inheritance

ES6 implemented the reserved `class` keyword. Many refer to JavaScript `class` as "syntax sugar," since it provides a "sweet," convenient way for objects to inherit another object's properties, methods, and constructor using a familiar and succinct syntax. Others decry `class`, since they believe it only perpetuates misunderstanding, and implies that JavaScript is class-based.

|        | Class inheritance |
|-------:|----------------------------------------------|
| 7.2.   | `extends` and `super`                        |

### 7.1. Annotated source code example

Given the following source code:

```js
class Polygon {
  constructor(height, width) {
    this.height = height
    this.width = width
    this.name = 'Polygon'
  }
}

class Square extends Polygon {
  constructor(length) {
    // Call the parent class's constructor with lengths
    // provided for the Polygon's width and height
    super(length, length)
    // Note: In derived classes, super() must be called before you
    // can use 'this'. Leaving this out will cause a reference error.
    this.name = 'Square'
  }

  get area() {
    return this.height * this.width
  }

  set area(value) {
    this.height = this.width = Math.sqrt(value)
    this.area = value
  }
}
```

We want to identify class inheritance with `esquery`.

### 7.2. Class inheritance identification by `extends` and `super`

`esquery` selector:

```js

```
