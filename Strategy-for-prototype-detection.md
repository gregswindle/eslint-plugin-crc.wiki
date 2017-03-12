The authors of the paper ["JSClassFinder: A Tool to Detect Class-like Structures in JavaScript,"](https://arxiv.org/pdf/1602.05891.pdf) offer two "strategies" for identifying JavaScript "Classes."[<sup>1</sup>](#js-class-finder-a-tool-to-detect-class-like-structures-in-java-script)

### Definition 1()

A class is a tuple (_C_,_A_,_M_), where 

* `C` is the class name,
* _A_ = {_a<sub>1</sub>_, _a<sub>2</sub>_, . . . , _a<sub>p</sub>_} are the attributes defined by the class, and 
* _M_ = {_m<sub>1</sub>_, _m<sub>2</sub>_, . . . , _m<sub>q</sub>_} are the methods. 

Moreover, a class (`C`,_A_,_M_), defined in a program _P_, must respect the following conditions:

* _P_ must have a function with name `C`.
* _P_ must include at least one expression of type new `C()` or `Object.create` (`C.prototype`).
* For each _a_ ∈ _A_, 

    * The function `C` must include an assignment `this.a = Exp` or 
    * _P_ must include an assignment `C.prototype.a = Exp`.

* For each _m_ ∈ _M_, 

    * function `C` must include an assignment `this.m = function {Exp}` or 
    * _P_ must include an assignment `C.prototype.m = function {Exp}`.

### Definition 2 

Assuming that (_C_1, _A_1,_M_1) and (_C_2, _A_2,_M_2) are classes in a program _P_, we define that `C2` is a subclass of _C1_ if one of the following conditions holds:

* _P_ includes an assignment `C2.prototype = new C1()`.
* _P_ includes an assignment `C2.prototype = Object.create(C1.prototype)`.

## References

(#js-class-finder-a-tool-to-detect-class-like-structures-in-java-script)1. ^ Silva, L. H., Hovadick, D., Valente, M. T., Bergel, A., Anquetil, N., & Etien, A. (2016, February 18). JSClassFinder: A Tool to Detect Class-like Structures in JavaScript. Retrieved March 12, 2017, from https://arxiv.org/pdf/1602.05891.pdf