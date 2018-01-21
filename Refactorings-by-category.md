> <dl><strong>Refactoring defined</strong>
> <dt>:book: noun</dt>
> <dd>a change made to the internal structure of software to make it easier to understand and cheaper to modify without changing its observable behavior</dd>
>
> <dt>:book: verb</dt>
> <dd>to restructure software by applying a series of refactorings without changing its observable behavior </dd>
> </dl>
> Fowler, M. (2013, December 10). Catalog of Refactorings. Retrieved November 18, 2017, from https://refactoring.com/catalog/

## Table of contents

<!-- toc -->

[**GOF Patterns**](#gof-patterns)

  1. [Form Template Method](#form-template-method)
  1. [Replace Type Code with State/Strategy](#replace-type-code-with-statestrategy)

[**Associations**](#associations)

  1. [Change Bidirectional Association to Unidirectional](#change-bidirectional-association-to-unidirectional)
  1. [Change Reference to Value](#change-reference-to-value)
  1. [Change Unidirectional Association to Bidirectional](#change-unidirectional-association-to-bidirectional)
  1. [Change Value to Reference](#change-value-to-reference)
  1. [Duplicate Observed Data](#duplicate-observed-data)
  1. [Extract Class](#extract-class)
  1. [Inline Class](#inline-class)
  1. [Replace Delegation With Hierarchy](#replace-delegation-with-hierarchy)
  1. [Replace Delegation with Inheritance](#replace-delegation-with-inheritance)
  1. [Replace Inheritance with Delegation](#replace-inheritance-with-delegation)
  1. [Replace Method with Method Object](#replace-method-with-method-object)

[**Class extraction**](#class-extraction)

  1. [Extract Class](#extract-class-1)
  1. [Extract Interface](#extract-interface)
  1. [Extract Module](#extract-module)
  1. [Extract Subclass](#extract-subclass)
  1. [Extract Superclass](#extract-superclass)
  1. [Introduce Parameter Object](#introduce-parameter-object)

[**Composing methods**](#composing-methods)

  1. [Extract Method](#extract-method)
  1. [Extract Surrounding Method](#extract-surrounding-method)
  1. [Inline Method](#inline-method)
  1. [Move Eval from Runtime to Parse Time](#move-eval-from-runtime-to-parse-time)
  1. [Replace Loop with Collection Closure Method](#replace-loop-with-collection-closure-method)
  1. [Substitute Algorithm](#substitute-algorithm)

[**Conditionals**](#conditionals)

  1. [Consolidate Conditional Expression](#consolidate-conditional-expression)
  1. [Decompose Conditional](#decompose-conditional)
  1. [Consolidate Duplicate Conditional Fragments](#consolidate-duplicate-conditional-fragments)
  1. [Introduce Assertion](#introduce-assertion)
  1. [Recompose Conditional](#recompose-conditional)
  1. [Replace Nested Conditional with Guard Clauses](#replace-nested-conditional-with-guard-clauses)

[**Defining methods**](#defining-methods)

  1. [Dynamic Method Definition](#dynamic-method-definition)
  1. [Introduce Class Annotation](#introduce-class-annotation)
  1. [Isolate Dynamic Receptor](#isolate-dynamic-receptor)
  1. [Remove Unused Default Parameter](#remove-unused-default-parameter)
  1. [Replace Dynamic Receptor with Dynamic Method Definition](#replace-dynamic-receptor-with-dynamic-method-definition)

[**Encapsulation**](#encapsulation)

  1. [Encapsulate Collection](#encapsulate-collection)
  1. [Encapsulate Field](#encapsulate-field)
  1. [Self Encapsulate Field](#self-encapsulate-field)
  1. [Encapsulate Downcast](#encapsulate-downcast)
  1. [Hide Delegate](#hide-delegate)
  1. [Hide Method](#hide-method)
  1. [Preserve Whole Object](#preserve-whole-object)
  1. [Remove Setting Method](#remove-setting-method)

[**Errors**](#errors)

  1. [Replace Error Code with Exception](#replace-error-code-with-exception)
  1. [Replace Exception with Test](#replace-exception-with-test)

[**Generic types**](#generic-types)

  1. [Replace Array with Object](#replace-array-with-object)
  1. [Replace Data Value with Object](#replace-data-value-with-object)
  1. [Replace Hash with Object](#replace-hash-with-object)
  1. [Replace Magic Number with Symbolic Constant](#replace-magic-number-with-symbolic-constant)
  1. [Replace Record with Data Class](#replace-record-with-data-class)

[**Inheritance**](#inheritance)

  1. [Collapse Hierarchy](#collapse-hierarchy)
  1. [Pull Up Constructor Body](#pull-up-constructor-body)
  1. [Pull Up Field](#pull-up-field)
  1. [Pull Up Method](#pull-up-method)
  1. [Push Down Field](#push-down-field)
  1. [Push Down Method](#push-down-method)
  1. [Replace Abstract Superclass with Module](#replace-abstract-superclass-with-module)
  1. [Introduce Null Object](#introduce-null-object)
  1. [Replace Conditional with Polymorphism](#replace-conditional-with-polymorphism)

[**Interfaces**](#interfaces)

  1. [Extract Interface](#extract-interface-1)
  1. [Replace Constructor with Factory Method](#replace-constructor-with-factory-method)

[**Local variables**](#local-variables)

  1. [Extract Variable](#extract-variable)
  1. [Inline Temp](#inline-temp)
  1. [Remove Assignments to Parameters](#remove-assignments-to-parameters)
  1. [Replace Method with Method Object](#replace-method-with-method-object-1)
  1. [Replace Temp with Chain](#replace-temp-with-chain)
  1. [Replace Temp with Query](#replace-temp-with-query)
  1. [Split Temporary Variable](#split-temporary-variable)

[**Method calls**](#method-calls)

  1. [Add Parameter](#add-parameter)
  1. [Introduce Expression Builder](#introduce-expression-builder)
  1. [Introduce Named Parameter](#introduce-named-parameter)
  1. [Parameterize Method](#parameterize-method)
  1. [Remove Control Flag](#remove-control-flag)
  1. [Remove Named Parameter](#remove-named-parameter)
  1. [Remove Parameter](#remove-parameter)
  1. [Rename Method](#rename-method)
  1. [Replace Parameter with Explicit Methods](#replace-parameter-with-explicit-methods)
  1. [Replace Parameter with Method](#replace-parameter-with-method)
  1. [Separate Query from Modifier](#separate-query-from-modifier)

[**Moving features**](#moving-features)

  1. [Inline Module](#inline-module)
  1. [Move Field](#move-field)
  1. [Move Method](#move-method)
  1. [Remove Middle Man](#remove-middle-man)

[**Organizing data**](#organizing-data)

  1. [Eagerly Initialized Attribute](#eagerly-initialized-attribute)
  1. [Lazily Initialized Attribute](#lazily-initialized-attribute)
  1. [Replace Subclass with Fields](#replace-subclass-with-fields)

[**Type codes**](#type-codes)

  1. [Replace Type Code with Class](#replace-type-code-with-class)
  1. [Replace Type Code with Module Extension](#replace-type-code-with-module-extension)
  1. [Replace Type Code With Polymorphism](#replace-type-code-with-polymorphism)
  1. [Replace Type Code with Subclasses](#replace-type-code-with-subclasses)

[**Vendor libraries**](#vendor-libraries)

  1. [Introduce Foreign Method](#introduce-foreign-method)
  1. [Introduce Local Extension](#introduce-local-extension)
  1. [Introduce Gateway](#introduce-gateway)

<!-- tocstop -->

<!-- tocend -->

---

## GOF Patterns

### Form Template Method

*Categories:*

> <kbd>[GOF Patterns](Refactorings-by-category#gof-patterns)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have two methods in subclasses that perform similar steps in the same order, yet the steps are different.

#### Solution

Get the steps into methods with the same signature, so
that the original methods become the same. Then you
can pull them up.

[Learn more...](https://refactoring.com/catalog/formTemplateMethod.html "Read about \"Form Template Method\" on refactoring.com")

---

### Replace Type Code with State/Strategy

*Categories:*

> <kbd>[GOF Patterns](Refactorings-by-category#gof-patterns)</kbd> &nbsp; <kbd>[type codes](Refactorings-by-category#type-codes)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have a type code that affects the behavior of a class, but you cannot use subclassing.

#### Solution

Replace the type code with a state object.

[Learn more...](https://refactoring.com/catalog/replaceTypeCodeWithStateStrategy.html "Read about \"Replace Type Code with State/Strategy\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Associations

### Change Bidirectional Association to Unidirectional

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have a two-way association but one class no longer needs features from the other.

#### Solution

Drop the unneeded end of the association.

[Learn more...](https://refactoring.com/catalog/changeBidirectionalAssociationToUnidirectional.html "Read about \"Change Bidirectional Association to Unidirectional\" on refactoring.com")

---


### Change Reference to Value

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have a reference object that is small, immutable, and
awkward to manage.

#### Solution

Turn it into a value object.

[Learn more...](https://refactoring.com/catalog/changeReferenceToValue.html "Read about \"Change Reference to Value\" on refactoring.com")

---


### Change Unidirectional Association to Bidirectional

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have two classes that need to use each other's features, but there is only a one-way link.

#### Solution

Add back pointers, and change modifiers to update both sets.

[Learn more...](https://refactoring.com/catalog/changeUnidirectionalAssociationToBidirectional.html "Read about \"Change Unidirectional Association to Bidirectional\" on refactoring.com")

---


### Change Value to Reference

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have a class with many equal instances that you want to replace with a single object.

#### Solution

Turn the object into a reference object.

[Learn more...](https://refactoring.com/catalog/changeValueToReference.html "Read about \"Change Value to Reference\" on refactoring.com")

---


### Duplicate Observed Data

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have domain data available only in a GUI control, and domain methods need access.

#### Solution

Copy the data to a domain object. Set up an observer to
synchronize the two pieces of data.

[Learn more...](https://refactoring.com/catalog/duplicateObservedData.html "Read about \"Duplicate Observed Data\" on refactoring.com")

---

### Extract Class

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

You have one class doing work that should be done by two.

#### Solution

Create a new class and move the relevant fields and methods from the old class into the new class.

[Learn more...](https://refactoring.com/catalog/extractClass.html "Read about \"Extract Class\" on refactoring.com")

---

### Inline Class

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

A class isn't doing very much.

#### Solution

Move all its features into another class and delete it.

[Learn more...](https://refactoring.com/catalog/inlineClass.html "Read about \"Inline Class\" on refactoring.com")

---

### Replace Delegation With Hierarchy

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You’re using delegation and are often writing many simple delegations for the
entire interface

#### Solution

Make the delegate a module and include it into the delegating class.

[Learn more...](https://refactoring.com/catalog/replaceDelegationWithHierarchy.html "Read about \"Replace Delegation With Hierarchy\" on refactoring.com")

---


### Replace Delegation with Inheritance

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You're using delegation and are often writing many simple
delegations for the entire interface.

#### Solution

Make the delegating class a subclass of the delegate.

[Learn more...](https://refactoring.com/catalog/replaceDelegationWithInheritance.html "Read about \"Replace Delegation with Inheritance\" on refactoring.com")

---


### Replace Inheritance with Delegation

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

A subclass uses only part of a superclasses interface or does not want to inherit data.

#### Solution

Create a field for the superclass, adjust methods to delegate to the superclass, and remove the subclassing.

[Learn more...](https://refactoring.com/catalog/replaceInheritanceWithDelegation.html "Read about \"Replace Inheritance with Delegation\" on refactoring.com")

---

### Replace Method with Method Object

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp; <kbd>[defining methods](Refactorings-by-category#defining-methods)</kbd> &nbsp;

#### Problem

You have a long method that uses local variables in such a way that
you cannot apply

#### Solution

Turn the method into its own object so that all the local variables become fields on that object. You can then decompose the method into other methods on the same object.

[Learn more...](https://refactoring.com/catalog/replaceMethodWithMethodObject.html "Read about \"Replace Method with Method Object\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Class extraction

### Extract Class

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

You have one class doing work that should be done by two.

#### Solution

Create a new class and move the relevant fields and methods from the old class into the new class.

[Learn more...](https://refactoring.com/catalog/extractClass.html "Read about \"Extract Class\" on refactoring.com")

---

### Extract Interface

*Categories:*

> <kbd>[interfaces](Refactorings-by-category#interfaces)</kbd> &nbsp; <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

Several clients use the same subset of a class's interface, or two classes have part of their interfaces in common.

#### Solution

Extract the subset into an interface.

[Learn more...](https://refactoring.com/catalog/extractInterface.html "Read about \"Extract Interface\" on refactoring.com")

---

### Extract Module

*Categories:*

> <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp; <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

You have duplicated behavior in two or more
  classes.

#### Solution

You have duplicated behavior in two or more classes.

[Learn more...](https://refactoring.com/catalog/extractModule.html "Read about \"Extract Module\" on refactoring.com")

---

### Extract Subclass

*Categories:*

> <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

A class has features that are used only in some instances.

#### Solution

Create a subclass for that subset of features.

[Learn more...](https://refactoring.com/catalog/extractSubclass.html "Read about \"Extract Subclass\" on refactoring.com")

---


### Extract Superclass

*Categories:*

> <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You have two classes with
similar features.

#### Solution

Create a superclass and move the common
features to the superclass.

[Learn more...](https://refactoring.com/catalog/extractSuperclass.html "Read about \"Extract Superclass\" on refactoring.com")

---

### Introduce Parameter Object

*Categories:*

> <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

You have a group of parameters that naturally go together.

#### Solution

Replace them with an object.

[Learn more...](https://refactoring.com/catalog/introduceParameterObject.html "Read about \"Introduce Parameter Object\" on refactoring.com")

---


[**:arrow_up_small: Table of contents**][toc]

---



## Composing methods

### Extract Method

*Categories:*

> <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have a code fragment that can be grouped together.

#### Solution

Turn the fragment into a method whose name explains the purpose of the method.

[Learn more...](https://refactoring.com/catalog/extractMethod.html "Read about \"Extract Method\" on refactoring.com")

---


### Extract Surrounding Method

*Categories:*

> <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have two methods that contain nearly identical code. The variance is in the
middle of the method.

#### Solution

Extract the duplication into a method that accepts a block and yields back to
the caller to execute the unique code.

[Learn more...](https://refactoring.com/catalog/extractSurroundingMethod.html "Read about \"Extract Surrounding Method\" on refactoring.com")

---


### Inline Method

*Categories:*

> <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

A method's body is just as clear as its name.

#### Solution

Put the method's body into the body of its callers and remove the method.

[Learn more...](https://refactoring.com/catalog/inlineMethod.html "Read about \"Inline Method\" on refactoring.com")

---


### Move Eval from Runtime to Parse Time

*Categories:*

> <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You need to use eval but want to limit the
  number of times eval is necessary.

#### Solution

Move the use of eval from within the method
  definition to defining the method itself.

[Learn more...](https://refactoring.com/catalog/moveEvalFromRuntimeToParseTime.html "Read about \"Move Eval from Runtime to Parse Time\" on refactoring.com")

---


### Replace Loop with Collection Closure Method

*Categories:*

> <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You are processing the elements of a collection in a loop.

#### Solution

Replace the loop with a collection closure method.

[Learn more...](https://refactoring.com/catalog/replaceLoopWithCollectionClosureMethod.html "Read about \"Replace Loop with Collection Closure Method\" on refactoring.com")

---


### Substitute Algorithm

*Categories:*

> <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You want to replace an algorithm with one that is clearer.

#### Solution

Replace the body of the method with the new algorithm.

[Learn more...](https://refactoring.com/catalog/substituteAlgorithm.html "Read about \"Substitute Algorithm\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---



## Conditionals

### Consolidate Conditional Expression

*Categories:*

> <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have a sequence of conditional tests with the same result.

#### Solution

Combine them into a single conditional expression and extract it.

[Learn more...](https://refactoring.com/catalog/consolidateConditionalExpression.html "Read about \"Consolidate Conditional Expression\" on refactoring.com")

---


### Decompose Conditional

*Categories:*

> <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have a complicated conditional (if-then-else) statement.

#### Solution

Extract methods from the condition, then part, and else parts.

[Learn more...](https://refactoring.com/catalog/decomposeConditional.html "Read about \"Decompose Conditional\" on refactoring.com")

---

### Consolidate Duplicate Conditional Fragments

*Categories:*

> <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

The same fragment of code is in all branches of a
conditional expression.

#### Solution

Move it outside of the expression.

[Learn more...](https://refactoring.com/catalog/consolidateDuplicateConditionalFragments.html "Read about \"Consolidate Duplicate Conditional Fragments\" on refactoring.com")

---


### Introduce Assertion

*Categories:*

> <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

A section of code assumes something about the state of the program.

#### Solution

Make the assumption explicit with an assertion.

[Learn more...](https://refactoring.com/catalog/introduceAssertion.html "Read about \"Introduce Assertion\" on refactoring.com")

---


### Recompose Conditional

*Categories:*

> <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

You have conditional code that is unnecessarily verbose and does not use the
most readable Ruby construct.

#### Solution

Replace the conditional code with the more idiomatic Ruby construct.

[Learn more...](https://refactoring.com/catalog/recomposeConditional.html "Read about \"Recompose Conditional\" on refactoring.com")

---


### Replace Nested Conditional with Guard Clauses

*Categories:*

> <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

A method has conditional behavior that does not make clear what the normal path of execution is

#### Solution

Use Guard Clauses for all the special cases

[Learn more...](https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html "Read about \"Replace Nested Conditional with Guard Clauses\" on refactoring.com")

---


[**:arrow_up_small: Table of contents**][toc]

---

## Defining methods

### Dynamic Method Definition

*Categories:*

> <kbd>[defining methods](Refactorings-by-category#defining-methods)</kbd> &nbsp;

#### Problem

You have methods that can be defined more concisely if
  defined dynamically.

#### Solution

Define the methods dynamically.

[Learn more...](https://refactoring.com/catalog/dynamicMethodDefinition.html "Read about \"Dynamic Method Definition\" on refactoring.com")

---


### Introduce Class Annotation

*Categories:*

> <kbd>[defining methods](Refactorings-by-category#defining-methods)</kbd> &nbsp;

#### Problem

You have a method whose implementation steps are so common that they can
safely be hidden away.

#### Solution

Declare the behavior by calling a class method from the class definition.

[Learn more...](https://refactoring.com/catalog/introduceClassAnnotation.html "Read about \"Introduce Class Annotation\" on refactoring.com")

---


### Isolate Dynamic Receptor

*Categories:*

> <kbd>[defining methods](Refactorings-by-category#defining-methods)</kbd> &nbsp;

#### Problem

A class utilizing method_missing has become painful to alter.

#### Solution

Introduce a new class and move the method_missing logic to that class.

[Learn more...](https://refactoring.com/catalog/isolateDynamicReceptor.html "Read about \"Isolate Dynamic Receptor\" on refactoring.com")

---


### Remove Unused Default Parameter

*Categories:*

> <kbd>[defining methods](Refactorings-by-category#defining-methods)</kbd> &nbsp;

#### Problem

A parameter has a default value, but the method is never called without the
parameter.

#### Solution

Remove the default value

[Learn more...](https://refactoring.com/catalog/removeUnusedDefaultParameter.html "Read about \"Remove Unused Default Parameter\" on refactoring.com")

---


### Replace Dynamic Receptor with Dynamic Method Definition

*Categories:*

> <kbd>[defining methods](Refactorings-by-category#defining-methods)</kbd> &nbsp;

#### Problem

You have methods you want to handle dynamically without the pain of debug-
gingmethod_missing.

#### Solution

Use dynamic method definition to define the necessary methods.

[Learn more...](https://refactoring.com/catalog/replaceDynamicReceptorWithDynamicMethodDefinition.html "Read about \"Replace Dynamic Receptor with Dynamic Method Definition\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Encapsulation

### Encapsulate Collection

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

A method returns a collection.

#### Solution

Make it return a read-only view and provide
add/remove methods.

[Learn more...](https://refactoring.com/catalog/encapsulateCollection.html "Read about \"Encapsulate Collection\" on refactoring.com")

---


### Encapsulate Field

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

There is a public field.

#### Solution

Make it private and provide accessors.

[Learn more...](https://refactoring.com/catalog/encapsulateField.html "Read about \"Encapsulate Field\" on refactoring.com")

---


### Self Encapsulate Field

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You are accessing a field directly, but the coupling to the field is becoming awkward.

#### Solution

Create getting and setting methods for the field and use only those to access the field.

[Learn more...](https://refactoring.com/catalog/selfEncapsulateField.html "Read about \"Self Encapsulate Field\" on refactoring.com")

---

### Encapsulate Downcast

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

A method returns an object that needs to be downcasted
by its callers.

#### Solution

Move the downcast to within the method.

[Learn more...](https://refactoring.com/catalog/encapsulateDowncast.html "Read about \"Encapsulate Downcast\" on refactoring.com")

---

### Hide Delegate

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

A client is calling a delegate class of an object.

#### Solution

Create methods on the server to hide the delegate.

[Learn more...](https://refactoring.com/catalog/hideDelegate.html "Read about \"Hide Delegate\" on refactoring.com")

---

### Hide Method

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

A method is not used by any other class.

#### Solution

Make the method private.

[Learn more...](https://refactoring.com/catalog/hideMethod.html "Read about \"Hide Method\" on refactoring.com")

---


### Preserve Whole Object

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

You are getting several values from an object and passing these values as parameters in a method call.

#### Solution

Send the whole object instead.

[Learn more...](https://refactoring.com/catalog/preserveWholeObject.html "Read about \"Preserve Whole Object\" on refactoring.com")

---


### Remove Setting Method

*Categories:*

> <kbd>[encapsulation](Refactorings-by-category#encapsulation)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

A field should be set at creation time and never altered.

#### Solution

Remove any setting method for that field.

[Learn more...](https://refactoring.com/catalog/removeSettingMethod.html "Read about \"Remove Setting Method\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Errors

### Replace Error Code with Exception

*Categories:*

> <kbd>[errors](Refactorings-by-category#errors)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

A method returns a special code to indicate an error.

#### Solution

Throw an exception instead.

[Learn more...](https://refactoring.com/catalog/replaceErrorCodeWithException.html "Read about \"Replace Error Code with Exception\" on refactoring.com")

---

### Replace Exception with Test

*Categories:*

> <kbd>[errors](Refactorings-by-category#errors)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp; <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

You are throwing an exception on a condition the caller could have checked first.

#### Solution

Change the caller to make the test first.

[Learn more...](https://refactoring.com/catalog/replaceExceptionWithTest.html "Read about \"Replace Exception with Test\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Generic types

### Replace Array with Object

*Categories:*

> <kbd>[generic types](Refactorings-by-category#generic-types)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have an array in which certain elements mean
different things.

#### Solution

Replace the array with an object that has a
field for each element.

[Learn more...](https://refactoring.com/catalog/replaceArrayWithObject.html "Read about \"Replace Array with Object\" on refactoring.com")

---


### Replace Data Value with Object

*Categories:*

> <kbd>[generic types](Refactorings-by-category#generic-types)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have a data item that needs additional data or behavior.

#### Solution

Turn the data item into an object.

[Learn more...](https://refactoring.com/catalog/replaceDataValueWithObject.html "Read about \"Replace Data Value with Object\" on refactoring.com")

---


### Replace Hash with Object

*Categories:*

> <kbd>[generic types](Refactorings-by-category#generic-types)</kbd> &nbsp;

#### Problem

You have a hash that stores several different types of objects, and is passed around
and used for more than one purpose.

#### Solution

Replace the hash with an object that has a field for each key

[Learn more...](https://refactoring.com/catalog/replaceHashWithObject.html "Read about \"Replace Hash with Object\" on refactoring.com")

---


### Replace Magic Number with Symbolic Constant

*Categories:*

> <kbd>[generic types](Refactorings-by-category#generic-types)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You have a literal number with a particular meaning.

#### Solution

Create a constant, name it after the meaning, and replace the number with it.

[Learn more...](https://refactoring.com/catalog/replaceMagicNumberWithSymbolicConstant.html "Read about \"Replace Magic Number with Symbolic Constant\" on refactoring.com")

---


### Replace Record with Data Class

*Categories:*

> <kbd>[generic types](Refactorings-by-category#generic-types)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

You need to interface with a record structure in a traditional programming environment.

#### Solution

Make a dumb data object for the record.

[Learn more...](https://refactoring.com/catalog/replaceRecordWithDataClass.html "Read about \"Replace Record with Data Class\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Inheritance

### Collapse Hierarchy

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

A superclass and subclass are not very different.

#### Solution

Merge them together.

[Learn more...](https://refactoring.com/catalog/collapseHierarchy.html "Read about \"Collapse Hierarchy\" on refactoring.com")

---


### Pull Up Constructor Body

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You have constructors on subclasses with mostly
identical bodies.

#### Solution

Create a superclass constructor; call this from the
subclass methods.

[Learn more...](https://refactoring.com/catalog/pullUpConstructorBody.html "Read about \"Pull Up Constructor Body\" on refactoring.com")

---


### Pull Up Field

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

Two subclasses have the same field.

#### Solution

Move the field to the superclass.

[Learn more...](https://refactoring.com/catalog/pullUpField.html "Read about \"Pull Up Field\" on refactoring.com")

---


### Pull Up Method

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You have methods with identical results on subclasses.

#### Solution

Move them to the superclass.

[Learn more...](https://refactoring.com/catalog/pullUpMethod.html "Read about \"Pull Up Method\" on refactoring.com")

---


### Push Down Field

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

A field is used only by some subclasses.

#### Solution

Move the field to those subclasses.

[Learn more...](https://refactoring.com/catalog/pushDownField.html "Read about \"Push Down Field\" on refactoring.com")

---


### Push Down Method

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

Behavior on a superclass is relevant only for some of its subclasses.

#### Solution

Move it to those subclasses.

[Learn more...](https://refactoring.com/catalog/pushDownMethod.html "Read about \"Push Down Method\" on refactoring.com")

---


### Replace Abstract Superclass with Module

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You have an inheritance hierarchy, but never intend to explicitly instantiate an
instance of the superclass.

#### Solution

Replace the superclass with a module to better communicate your intention.

[Learn more...](https://refactoring.com/catalog/replaceAbstractSuperclassWithModule.html "Read about \"Replace Abstract Superclass with Module\" on refactoring.com")

---

### Introduce Null Object

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp; <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

You have repeated checks for a null value.

#### Solution

Replace the null value with a null object.

[Learn more...](https://refactoring.com/catalog/introduceNullObject.html "Read about \"Introduce Null Object\" on refactoring.com")

---


### Replace Conditional with Polymorphism

*Categories:*

> <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp; <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

You have a conditional that chooses different behavior depending on the type of an object.

#### Solution

Move each leg of the conditional to an overriding method in a subclass. Make the original method abstract.

[Learn more...](https://refactoring.com/catalog/replaceConditionalWithPolymorphism.html "Read about \"Replace Conditional with Polymorphism\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Interfaces

### Extract Interface

*Categories:*

> <kbd>[interfaces](Refactorings-by-category#interfaces)</kbd> &nbsp; <kbd>[class extraction](Refactorings-by-category#class-extraction)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

Several clients use the same subset of a class's interface, or two classes have part of their interfaces in common.

#### Solution

Extract the subset into an interface.

[Learn more...](https://refactoring.com/catalog/extractInterface.html "Read about \"Extract Interface\" on refactoring.com")

---

### Replace Constructor with Factory Method

*Categories:*

> <kbd>[interfaces](Refactorings-by-category#interfaces)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

You want to do more than simple construction when
you create an object.

#### Solution

Replace the constructor with a factory method.

[Learn more...](https://refactoring.com/catalog/replaceConstructorWithFactoryMethod.html "Read about \"Replace Constructor with Factory Method\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Local variables

### Extract Variable

*Categories:*

> <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have a complicated expression.

#### Solution

Put the result of the expression, or parts of the expression, in a temporary variable with a name that explains the purpose.

[Learn more...](https://refactoring.com/catalog/extractVariable.html "Read about \"Extract Variable\" on refactoring.com")

---


### Inline Temp

*Categories:*

> <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have a temp that is assigned to once with a simple expression, and the temp is getting in the way of other refactorings.

#### Solution

Replace all references to that temp with the expression.

[Learn more...](https://refactoring.com/catalog/inlineTemp.html "Read about \"Inline Temp\" on refactoring.com")

---


### Remove Assignments to Parameters

*Categories:*

> <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

The code assigns to a parameter.

#### Solution

Use a temporary variable instead.

[Learn more...](https://refactoring.com/catalog/removeAssignmentsToParameters.html "Read about \"Remove Assignments to Parameters\" on refactoring.com")

---

### Replace Method with Method Object

*Categories:*

> <kbd>[associations](Refactorings-by-category#associations)</kbd> &nbsp; <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp; <kbd>[defining methods](Refactorings-by-category#defining-methods)</kbd> &nbsp;

#### Problem

You have a long method that uses local variables in such a way that
you cannot apply

#### Solution

Turn the method into its own object so that all the local variables become fields on that object. You can then decompose the method into other methods on the same object.

[Learn more...](https://refactoring.com/catalog/replaceMethodWithMethodObject.html "Read about \"Replace Method with Method Object\" on refactoring.com")

---

### Replace Temp with Chain

*Categories:*

> <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp;

#### Problem

You are using a temporary variable to hold the result of an expression

#### Solution

Change the methods to support chaining, thus removing the need for a temp.

[Learn more...](https://refactoring.com/catalog/replaceTempWithChain.html "Read about \"Replace Temp with Chain\" on refactoring.com")

---

### Replace Temp with Query

*Categories:*

> <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You are using a temporary variable to hold the result of an expression.

#### Solution

Extract the expression into a method. Replace all references to the temp with the expression. The new method can then be used in other methods.

[Learn more...](https://refactoring.com/catalog/replaceTempWithQuery.html "Read about \"Replace Temp with Query\" on refactoring.com")

---


### Split Temporary Variable

*Categories:*

> <kbd>[local variables](Refactorings-by-category#local-variables)</kbd> &nbsp; <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd> &nbsp;

#### Problem

You have a temporary variable assigned to more than once, but is not a loop variable nor a collecting temporary variable.

#### Solution

Make a separate temporary variable for each assignment.

[Learn more...](https://refactoring.com/catalog/splitTemporaryVariable.html "Read about \"Split Temporary Variable\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Method calls

### Add Parameter

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

A method needs more information from its caller.

#### Solution

Add a parameter for an object that can pass on
this information.

[Learn more...](https://refactoring.com/catalog/addParameter.html "Read about \"Add Parameter\" on refactoring.com")

---


### Introduce Expression Builder

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

You want to interact with a public interface in a more fluent manner and not
muddy the interface of an existing object.

#### Solution

Introduce an Expression Builder and create an interface specific to your
application.

[Learn more...](https://refactoring.com/catalog/introduceExpressionBuilder.html "Read about \"Introduce Expression Builder\" on refactoring.com")

---


### Introduce Named Parameter

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

The parameters in a method call cannot easily be deduced from the name of the
method you are calling.

#### Solution

Convert the parameter list into a Hash, and use the keys of the Hash as names
for the parameters.

[Learn more...](https://refactoring.com/catalog/introduceNamedParameter.html "Read about \"Introduce Named Parameter\" on refactoring.com")

---


### Parameterize Method

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

Several methods do similar things but with different values contained in the method body.

#### Solution

Create one method that uses a parameter for the different values.

[Learn more...](https://refactoring.com/catalog/parameterizeMethod.html "Read about \"Parameterize Method\" on refactoring.com")

---

### Remove Control Flag

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp; <kbd>[conditionals](Refactorings-by-category#conditionals)</kbd> &nbsp;

#### Problem

You have a variable that is acting as a control flag for a series of boolean expressions.

#### Solution

Use a break or return instead.

[Learn more...](https://refactoring.com/catalog/removeControlFlag.html "Read about \"Remove Control Flag\" on refactoring.com")

---


### Remove Named Parameter

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

The fluency that the named parameter brings is no longer worth the complexity
on the receiver.

#### Solution

Convert the named parameter Hash to a standard parameter list.

[Learn more...](https://refactoring.com/catalog/removeNamedParameter.html "Read about \"Remove Named Parameter\" on refactoring.com")

---


### Remove Parameter

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

A parameter is no longer used by the method body.

#### Solution

Remove it.

[Learn more...](https://refactoring.com/catalog/removeParameter.html "Read about \"Remove Parameter\" on refactoring.com")

---


### Rename Method

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

The name of a method does not reveal its purpose.

#### Solution

Change the name of the method.

[Learn more...](https://refactoring.com/catalog/renameMethod.html "Read about \"Rename Method\" on refactoring.com")

---


### Replace Parameter with Explicit Methods

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

You have a method that runs different code depending on the values of an enumerated parameter.

#### Solution

Create a separate method for each value of the parameter.

[Learn more...](https://refactoring.com/catalog/replaceParameterWithExplicitMethods.html "Read about \"Replace Parameter with Explicit Methods\" on refactoring.com")

---


### Replace Parameter with Method

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

An object invokes a method, then passes the result as a parameter for a method. The receiver can also invoke this method.

#### Solution

Remove the parameter and let the receiver invoke the method.

[Learn more...](https://refactoring.com/catalog/replaceParameterWithMethod.html "Read about \"Replace Parameter with Method\" on refactoring.com")

---


### Separate Query from Modifier

*Categories:*

> <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

You have a method that returns a value but also changes the state of an object.

#### Solution

Create two methods, one for the query and one for
the modification.

[Learn more...](https://refactoring.com/catalog/separateQueryFromModifier.html "Read about \"Separate Query from Modifier\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Moving features

### Inline Module

*Categories:*

> <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

The resultant indirection of the included module is no longer worth the duplica-
tion it is preventing.

#### Solution

Merge the module into the including class.

[Learn more...](https://refactoring.com/catalog/inlineModule.html "Read about \"Inline Module\" on refactoring.com")

---


### Move Field

*Categories:*

> <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

A field is, or will be, used by another class more than the class on which it is defined.

#### Solution

Create a new field in the target class, and change all its users.

[Learn more...](https://refactoring.com/catalog/moveField.html "Read about \"Move Field\" on refactoring.com")

---


### Move Method

*Categories:*

> <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

A method is, or will be, using or used by more
	features of another class than the class on which it
	is defined.

#### Solution

Create a new method with a similar body in the class it uses most. Either turn the old method into a simple delegation, or remove it altogether.

[Learn more...](https://refactoring.com/catalog/moveMethod.html "Read about \"Move Method\" on refactoring.com")

---


### Remove Middle Man

*Categories:*

> <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

A class is doing too much simple delegation.

#### Solution

Get the client to call the delegate directly.

[Learn more...](https://refactoring.com/catalog/removeMiddleMan.html "Read about \"Remove Middle Man\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Organizing data

### Eagerly Initialized Attribute

*Categories:*

> <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

Lazily initialization is causing more confusion than
  benefit

#### Solution

Initialize the attribute when you instantiate the object

[Learn more...](https://refactoring.com/catalog/eagerlyInitializedAttribute.html "Read about \"Eagerly Initialized Attribute\" on refactoring.com")

---


### Lazily Initialized Attribute

*Categories:*

> <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

An attribute takes time to initialize but is only accessed rarely

#### Solution

Initialize when it's first used

[Learn more...](https://refactoring.com/catalog/lazilyInitializedAttribute.html "Read about \"Lazily Initialized Attribute\" on refactoring.com")

---

### Replace Subclass with Fields

*Categories:*

> <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You have subclasses that vary only in methods that return
constant data.

#### Solution

Change the methods to superclass fields and eliminate
the subclasses.

[Learn more...](https://refactoring.com/catalog/replaceSubclassWithFields.html "Read about \"Replace Subclass with Fields\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Type codes

### Replace Type Code with Class

*Categories:*

> <kbd>[type codes](Refactorings-by-category#type-codes)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp;

#### Problem

A class has a numeric type code that does not
affect its behavior.

#### Solution

Replace the number with a new class.

[Learn more...](https://refactoring.com/catalog/replaceTypeCodeWithClass.html "Read about \"Replace Type Code with Class\" on refactoring.com")

---

### Replace Type Code with Module Extension

*Categories:*

> <kbd>[type codes](Refactorings-by-category#type-codes)</kbd> &nbsp;

#### Problem

You have a type code that affects the behavior of a class.

#### Solution

Replace the type code with dynamic module extension.

[Learn more...](https://refactoring.com/catalog/replaceTypeCodeWithModuleExtension.html "Read about \"Replace Type Code with Module Extension\" on refactoring.com")

---


### Replace Type Code With Polymorphism

*Categories:*

> <kbd>[type codes](Refactorings-by-category#type-codes)</kbd> &nbsp;

#### Problem

You have a type code that affects the behavior of a class.

#### Solution

Replace the type code with classes: one for each type code variant.

[Learn more...](https://refactoring.com/catalog/replaceTypeCodeWithPolymorphism.html "Read about \"Replace Type Code With Polymorphism\" on refactoring.com")

---

### Replace Type Code with Subclasses

*Categories:*

> <kbd>[type codes](Refactorings-by-category#type-codes)</kbd> &nbsp; <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd> &nbsp; <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> &nbsp;

#### Problem

You have an immutable type code that affects the behavior
of a class.

#### Solution

Replace the type code with subclasses.

[Learn more...](https://refactoring.com/catalog/replaceTypeCodeWithSubclasses.html "Read about \"Replace Type Code with Subclasses\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

## Vendor libraries

### Introduce Foreign Method

*Categories:*

> <kbd>[vendor libraries](Refactorings-by-category#vendor-libraries)</kbd> &nbsp; <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

A server class you are using needs an additional method, but you can't modify the class.

#### Solution

Create a method in the client class with an instance of the server class as its first argument.

[Learn more...](https://refactoring.com/catalog/introduceForeignMethod.html "Read about \"Introduce Foreign Method\" on refactoring.com")

---


### Introduce Local Extension

*Categories:*

> <kbd>[vendor libraries](Refactorings-by-category#vendor-libraries)</kbd> &nbsp; <kbd>[moving features](Refactorings-by-category#moving-features)</kbd> &nbsp;

#### Problem

A server class you are using needs several additional methods, but you can't modify the class.

#### Solution

Create a new class that contains these extra methods. Make this extension class a subclass or a wrapper of the original.

[Learn more...](https://refactoring.com/catalog/introduceLocalExtension.html "Read about \"Introduce Local Extension\" on refactoring.com")

---

### Introduce Gateway

*Categories:*

> <kbd>[vendor libraries](Refactorings-by-category#vendor-libraries)</kbd> &nbsp; <kbd>[method calls](Refactorings-by-category#method-calls)</kbd> &nbsp;

#### Problem

You want to interact with a complex API of an external system or resource in a
simplified way

#### Solution

Introduce a Gateway that encapsulates access to an external system or resource

[Learn more...](https://refactoring.com/catalog/introduceGateway.html "Read about \"Introduce Gateway\" on refactoring.com")

---

[**:arrow_up_small: Table of contents**][toc]

---

[toc]: #table-of-contents
