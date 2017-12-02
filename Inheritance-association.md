> Strategies that identify inheritance for `FunctionDeclarations`, `FunctionExpressions`, `ClassDeclarations`, and `ClassExpressions`.

## Table of contents
<!-- toc -->
<!-- tocend -->

## `FunctionDeclaration` inheritance

 1. Select and tokenize all `FunctionDeclarations`.

 2. Select for three types of `constructor` inheritance:

     1. `ExpressionStatement > [left.property.name="prototype"][right.type="NewExpression"]`

     2. `AssignmentExpression[left.property.name="prototype"][right.type="CallExpression"],[right.callee.object.name="Object"][callee.property.name="create"][arguments] [object][property.name="prototype"]`

     3. `AssignmentExpression[left.property.name="constructor"][right.type="Identifier"]`

## `FunctionExpression` inheritance

## `ClassDeclaration` inheritance

## `ClassExpression` inheritance

