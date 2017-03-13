## JavaScript object prototypes

Despite ES6 nomenclature, JavaScript has no classes. JavaScript is a **prototype-based language** in which  properties and methods are defined on the Objects' constructor functions, not the object instances themselves.

> Prototypes are the mechanism by which JavaScript objects inherit features from one another, and they work differently than inheritance mechanisms in classical object-oriented programming languages. In this article we explore that difference, explain how prototype chains work, and look at how the prototype property can be used to add methods to existing constructors.<sup>[\[1\]](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object_prototypes#A_prototype-based_language)</sup>

Please reference [the MDN article "Object prototypes"](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object_prototypes) for an overview of object prototypes and how they differ from Classes and their instances.

## Two definitions for identifying objects' prototypes

The article "JSClassFinder: A Tool to Detect Class-like Structures in JavaScript" prescribes two definitions for identifying what the authors call "classes":<sup>[\[2\]](https://arxiv.org/pdf/1602.05891.pdf)</sup>

### Definition 1

An object is a tuple (_C_,_A_,_M_), where 

* `C` is the object name,
* _A_ = {_a<sub>1</sub>_, _a<sub>2</sub>_, . . . , _a<sub>p</sub>_} are the attributes defined by the object, and 
* _M_ = {_m<sub>1</sub>_, _m<sub>2</sub>_, . . . , _m<sub>q</sub>_} are the methods. 

Moreover, an object (`C`,_A_,_M_), defined in a program _P_, must respect the following conditions:

* _P_ must have a function with name `C`.
* _P_ must include at least one expression of type `new C()` or `Object.create(C.prototype)`.
* For each _a_ ∈ _A_, 

    * The function `C` must include an assignment `this.a = Exp` or 
    * _P_ must include an assignment `C.prototype.a = Exp`.

* For each _m_ ∈ _M_, 

    * function `C` must include an assignment `this.m = function {Exp}` or 
    * _P_ must include an assignment `C.prototype.m = function {Exp}`.

### Definition 2 

Assuming that (`C1`,_A1_,_M1_) and (`C2`,_A2_,_M2_) are objects in a program _P_, we define that `C2` is a prototype of `C1` if one of the following conditions holds:

* _P_ includes an assignment `C2.prototype = new C1()`.
* _P_ includes an assignment `C2.prototype = Object.create(C1.prototype)`.

## Identifying objects' prototypes in an (Espree) abstract syntax tree (AST)

Let's shift out gazes away from the fields of Academe and cast them down to our keyboards.

### Definition 1: JavaScript examples



```javascript
// _P_ must have a function with name `C`.
// ...as a Function Declaration
function Person() {
  this.canTalk = true;
};

// ...as a Variable Declaration
var Person = function () {
  this.canTalk = true;
};

Person.prototype.greet = function() {
  if (this.canTalk) {
    console.log('Hi, I am ' + this.name);
  }
};
```

## References

###### [1]. Silva, L. H., Hovadick, D., Valente, M. T., Bergel, A., Anquetil, N., & Etien, A. (2016, February 18). JSClassFinder: A Tool to Detect Class-like Structures in JavaScript. Retrieved March 12, 2017, from https://arxiv.org/pdf/1602.05891.pdf
###### [2]. Mozilla Developer Network and individual contributors. (2016, March 11). Object prototypes. Retrieved March 12, 2017, from https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object_prototypes