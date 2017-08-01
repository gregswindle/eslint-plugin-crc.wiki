# JavaScript "`class`" identification

> JavaScript is an object-based language based on prototypes, rather than being
> class-based. Because of this different basis, it can be less apparent how
> JavaScript allows you to create hierarchies of objects and to have inheritance
> of properties and their values.
>
> Details of the object model. (n.d.). Retrieved August 01, 2017, from
> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Details_of_the_Object_Model

## Table of contents


## 1. Identifying JavaScript objects for CRC Models

There are four ways to create `Objects` with prototype chains in JavaScript;
therefore, there are four ways to identify Objects for CRC model representation.

> :link: [Inheritance and the prototype chain][mdn-inheritance-proto-chain-url]
> goes into more detail.

### 1.1. Objects created with syntax constructs

```js
const o = {a: 1};

// The newly created object o has Object.prototype as its [[Prototype]]
// o has no own property named 'hasOwnProperty'
// hasOwnProperty is an own property of Object.prototype.
// So o inherits hasOwnProperty from Object.prototype
// Object.prototype has null as its prototype.
// o ---> Object.prototype ---> null

const b = ['yo', 'whadup', '?'];

// Arrays inherit from Array.prototype
// (which has methods indexOf, forEach, etc.)
// The prototype chain looks like:
// b ---> Array.prototype ---> Object.prototype ---> null

function f() {
  return 2;
}

// Functions inherit from Function.prototype
// (which has methods call, bind, etc.)
// f ---> Function.prototype ---> Object.prototype ---> null
```


### 1.2. With a constructor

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


### 1.3. With `Object.create`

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


### 1.4. With the `class` keyword

Inheritance is simple with `espree`: look for the `superClass<Identifier>`
property of a `ClassDeclaration`:

#### 1.4.1. Source code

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

#### 1.4.2. `espree@3.4.3` AST

> [:link: View in AST Explorer][class-inheritance-espree-ast-url]

Note that the second `class` -- `Square` -- has the property `superClass<Identifier>`:

![AST of a class with a prototypical chain][class-inheritance-espree-ast-img]

#### 1.4.3. `espree@3.4.3` parser

```

```

[class-inheritance-espree-ast-img]: ./.assets/media/img/class-inheritance-espree-ast.png
[class-inheritance-espree-ast-url]: http://astexplorer.net/#/gist/cb25cc8c47fc1790c5f35cb656767333/dc9eb5ad97f7000a488d6a3498408b0c40770306
[mdn-inheritance-proto-chain-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain
