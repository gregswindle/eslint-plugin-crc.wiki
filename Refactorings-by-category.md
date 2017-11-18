## Table of contents

<!-- toc -->

1. [GOF Patterns](#gof-patterns)
1. [associations](#associations)
1. [class extraction](#class-extraction)
1. [composing methods](#composing-methods)
1. [conditionals](#conditionals)
1. [defining methods](#defining-methods)
1. [encapsulation](#encapsulation)
1. [errors](#errors)
1. [generic types](#generic-types)
1. [inheritance](#inheritance)
1. [interfaces](#interfaces)
1. [local variables](#local-variables)
1. [method calls](#method-calls)
1. [moving features](#moving-features)
1. [organizing data](#organizing-data)
1. [type codes](#type-codes)
1. [vendor libraries](#vendor-libraries)

<!-- tocstop -->

<!-- tocend -->


## GOF Patterns

* ### Form Template Method

  > **Categories:** <kbd>[GOF Patterns](Refactorings-by-category#GOF-Patterns)</kbd> , <kbd>[inheritance](Refactorings-by-category#inheritance)</kbd> , <kbd>[composing methods](Refactorings-by-category#composing-methods)</kbd>

  #### Problem

  > You have two methods in subclasses that perform similar steps in the same order, yet the steps are different.

  #### Solution

  > Get the steps into methods with the same signature, so that the original methods become the same. Then you can pull them up.

  [more…](https://refactoring.com/catalog/formTemplateMethod.html)

  ---

* ### Replace Type Code with State/Strategy

  > **Categories:** <kbd>[GOF Patterns](Refactorings-by-category#GOF-Patterns)</kbd> , <kbd>[type codes](Refactorings-by-category#type-codes)</kbd> , <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd>

  #### Problem

  > You have a type code that affects the behavior of a class, but you cannot use subclassing.

  #### Solution

  > Replace the type code with a state object.

  [more…](https://refactoring.com/catalog/replaceTypeCodeWithStateStrategy.html)

---


## associations

* ### Change Bidirectional Association to Unidirectional

  > **Categories:** <kbd>[associations](Refactorings-by-category#associations)</kbd> , <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd>

  #### Problem

  > You have a two-way association but one class no longer needs features from the other.

  #### Solution

  > Drop the unneeded end of the association.

  [more…](https://refactoring.com/catalog/changeBidirectionalAssociationToUnidirectional.html)

  ---

### Change Reference to Value
### Change Unidirectional Association to Bidirectional
### Change Value to Reference
### Duplicate Observed Data
### Extract Class
### Inline Class
### Replace Delegation With Hierarchy
### Replace Delegation with Inheritance
### Replace Inheritance with Delegation
### Replace Method with Method Object

## class extraction

### Extract Class
### Extract Interface
### Extract Module
### Extract Subclass
### Extract Superclass
### Introduce Parameter Object

## composing methods

### Consolidate Conditional Expression
### Decompose Conditional
### Extract Method
### Extract Surrounding Method
### Extract Variable
### Form Template Method
### Inline Method
### Inline Temp
### Move Eval from Runtime to Parse Time
### Remove Assignments to Parameters
### Replace Loop with Collection Closure Method
### Replace Method with Method Object
### Replace Temp with Query
### Split Temporary Variable
### Substitute Algorithm

## conditionals

### Consolidate Conditional Expression
### Consolidate Duplicate Conditional Fragments
### Decompose Conditional
### Introduce Assertion
### Introduce Null Object
### Recompose Conditional
### Remove Control Flag
### Replace Conditional with Polymorphism
### Replace Exception with Test
### Replace Nested Conditional with Guard Clauses

## defining methods

### Dynamic Method Definition
### Introduce Class Annotation
### Isolate Dynamic Receptor
### Remove Unused Default Parameter
### Replace Dynamic Receptor with Dynamic Method Definition
### Replace Method with Method Object

## encapsulation

### Encapsulate Collection
### Encapsulate Downcast
### Encapsulate Field
### Hide Delegate
### Hide Method
### Preserve Whole Object
### Remove Setting Method
### Self Encapsulate Field

## errors

### Replace Error Code with Exception
### Replace Exception with Test

## generic types

### Replace Array with Object
### Replace Data Value with Object
### Replace Hash with Object
### Replace Magic Number with Symbolic Constant
### Replace Record with Data Class

## inheritance

### Collapse Hierarchy
### Encapsulate Downcast
### Extract Interface
### Extract Module
### Extract Subclass
### Extract Superclass
### Form Template Method
### Introduce Null Object
### Pull Up Constructor Body
### Pull Up Field
### Pull Up Method
### Push Down Field
### Push Down Method
### Replace Abstract Superclass with Module
### Replace Conditional with Polymorphism
### Replace Delegation With Hierarchy
### Replace Delegation with Inheritance
### Replace Inheritance with Delegation
### Replace Subclass with Fields
### Replace Type Code with Subclasses

## interfaces

### Extract Interface
### Replace Constructor with Factory Method

## local variables

### Extract Variable
### Inline Temp
### Remove Assignments to Parameters
### Replace Method with Method Object
### Replace Temp with Chain
### Replace Temp with Query
### Split Temporary Variable

## method calls

### Add Parameter
### Encapsulate Downcast
### Hide Method
### Introduce Expression Builder
### Introduce Gateway
### Introduce Named Parameter
### Introduce Parameter Object
### Parameterize Method
### Preserve Whole Object
### Remove Control Flag
### Remove Named Parameter
### Remove Parameter
### Remove Setting Method
### Rename Method
### Replace Constructor with Factory Method
### Replace Error Code with Exception
### Replace Exception with Test
### Replace Parameter with Explicit Methods
### Replace Parameter with Method
### Separate Query from Modifier

## moving features

### Extract Class
### Extract Module
### Hide Delegate
### Inline Class
### Inline Module
### Introduce Foreign Method
### Introduce Local Extension
### Move Field
### Move Method
### Remove Middle Man

## organizing data

* ### Change Bidirectional Association to Unidirectional

  > **Categories:** <kbd>[associations](Refactorings-by-category#associations)</kbd> , <kbd>[organizing data](Refactorings-by-category#organizing-data)</kbd>

  #### Problem

  > You have a two-way association but one class no longer needs features from the other.

  #### Solution

  > Drop the unneeded end of the association.

  [more…](https://refactoring.com/catalog/changeBidirectionalAssociationToUnidirectional.html)

  ---

### Change Reference to Value
### Change Unidirectional Association to Bidirectional
### Change Value to Reference
### Duplicate Observed Data
### Eagerly Initialized Attribute
### Encapsulate Collection
### Encapsulate Field
### Lazily Initialized Attribute
### Replace Array with Object
### Replace Data Value with Object
### Replace Magic Number with Symbolic Constant
### Replace Record with Data Class
### Replace Subclass with Fields
### Replace Type Code with Class
### Replace Type Code with State/Strategy
### Replace Type Code with Subclasses
### Self Encapsulate Field

## type codes

### Replace Type Code with Class
### Replace Type Code with Module Extension
### Replace Type Code With Polymorphism
### Replace Type Code with State/Strategy
### Replace Type Code with Subclasses

## vendor libraries

### Introduce Foreign Method
### Introduce Gateway
### Introduce Local Extension
