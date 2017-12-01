# ESTree ECMAScript AST Descriptor Syntax

@dherman dherman
@kittens kittens
@mikesherov mikesherov
@getify getify
@olsonpm olsonpm
@michaelficarra michaelficarra
@hzoo hzoo
@ReadmeCritic ReadmeCritic

## ES5<sup>![ES5/ES2009][icon-es5]</sup>

### Table of contents

<!-- toc -->

- [Node objects](#node-objects)
- [Identifier](#identifier)
- [Literal](#literal)
  * [RegExpLiteral](#regexpliteral)
- [Programs](#programs)
- [Functions](#functions)
- [Statements](#statements)
  * [ExpressionStatement](#expressionstatement)
  * [Directive](#directive)
  * [BlockStatement](#blockstatement)
  * [FunctionBody](#functionbody)
  * [EmptyStatement](#emptystatement)
  * [DebuggerStatement](#debuggerstatement)
  * [WithStatement](#withstatement)
  * [Control flow](#control-flow)
    + [ReturnStatement](#returnstatement)
    + [LabeledStatement](#labeledstatement)
    + [BreakStatement](#breakstatement)
    + [ContinueStatement](#continuestatement)
  * [Choice](#choice)
    + [IfStatement](#ifstatement)
    + [SwitchStatement](#switchstatement)
      - [SwitchCase](#switchcase)
  * [Exceptions](#exceptions)
    + [ThrowStatement](#throwstatement)
    + [TryStatement](#trystatement)
      - [CatchClause](#catchclause)
  * [Loops](#loops)
    + [WhileStatement](#whilestatement)
    + [DoWhileStatement](#dowhilestatement)
    + [ForStatement](#forstatement)
    + [ForInStatement](#forinstatement)
- [Declarations](#declarations)
  * [FunctionDeclaration](#functiondeclaration)
  * [VariableDeclaration](#variabledeclaration)
    + [VariableDeclarator](#variabledeclarator)
- [Expressions](#expressions)
  * [ThisExpression](#thisexpression)
  * [ArrayExpression](#arrayexpression)
  * [ObjectExpression](#objectexpression)
    + [Property](#property)
  * [FunctionExpression](#functionexpression)
  * [Unary operations](#unary-operations)
    + [UnaryExpression](#unaryexpression)
      - [UnaryOperator](#unaryoperator)
    + [UpdateExpression](#updateexpression)
      - [UpdateOperator](#updateoperator)
  * [Binary operations](#binary-operations)
    + [BinaryExpression](#binaryexpression)
      - [BinaryOperator](#binaryoperator)
    + [AssignmentExpression](#assignmentexpression)
      - [AssignmentOperator](#assignmentoperator)
    + [LogicalExpression](#logicalexpression)
      - [LogicalOperator](#logicaloperator)
    + [MemberExpression](#memberexpression)
  * [ConditionalExpression](#conditionalexpression)
  * [CallExpression](#callexpression)
  * [NewExpression](#newexpression)
  * [SequenceExpression](#sequenceexpression)
- [Patterns](#patterns)

<!-- tocstop -->

<!-- tocend -->

### Node objects<sup>![ES5/ES2009][icon-es5]</sup>

ESTree AST nodes are represented as `Node` objects, which may have any prototype inheritance but which implement the following interface:

```js
interface Node {
    type: string;
    loc: SourceLocation | null;
}
```

The `type` field is a string representing the AST variant type. Each subtype of `Node` is documented below with the specific string of its `type` field. You can use this field to determine which interface a node implements.

The `loc` field represents the source location information of the node. If the node contains no information about the source location, the field is `null`; otherwise it is an object consisting of a start position (the position of the first character of the parsed source region) and an end position (the position of the first character after the parsed source region):

```js
interface SourceLocation {
    source: string | null;
    start: Position;
    end: Position;
}
```

Each `Position` object consists of a `line` number (1-indexed) and a `column` number (0-indexed):

```js
interface Position {
    line: number; // >= 1
    column: number; // >= 0
}
```

### Identifier<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Identifier <: Expression, Pattern {
    type: "Identifier";
    name: string;
}
```

An identifier. Note that an identifier may be an expression or a destructuring pattern.

### Literal<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Literal <: Expression {
    type: "Literal";
    value: string | boolean | null | number | RegExp;
}
```

A literal token. Note that a literal can be an expression.

#### RegExpLiteral<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface RegExpLiteral <: Literal {
  regex: {
    pattern: string;
    flags: string;
  };
}
```

The `regex` property allows regexes to be represented in environments that don’t
support certain flags such as `y` or `u`. In environments that don't support
these flags `value` will be `null` as the regex can't be represented natively.

### Programs<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Program <: Node {
    type: "Program";
    body: [ Directive | Statement ];
}
```

A complete program source tree.

### Functions<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Function <: Node {
    id: Identifier | null;
    params: [ Pattern ];
    body: FunctionBody;
}
```

A function [declaration](#functiondeclaration) or [expression](#functionexpression).

### Statements<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Statement <: Node { }
```

Any statement.

#### ExpressionStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ExpressionStatement <: Statement {
    type: "ExpressionStatement";
    expression: Expression;
}
```

An expression statement, i.e., a statement consisting of a single expression.

#### Directive<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Directive <: Node {
    type: "ExpressionStatement";
    expression: Literal;
    directive: string;
}
```

A directive from the directive prologue of a script or function.
The `directive` property is the raw string source of the directive without quotes.

#### BlockStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface BlockStatement <: Statement {
    type: "BlockStatement";
    body: [ Statement ];
}
```

A block statement, i.e., a sequence of statements surrounded by braces.

#### FunctionBody<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface FunctionBody <: BlockStatement {
    body: [ Directive | Statement ];
}
```

The body of a function, which is a block statement that may begin with directives.

#### EmptyStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface EmptyStatement <: Statement {
    type: "EmptyStatement";
}
```

An empty statement, i.e., a solitary semicolon.

#### DebuggerStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface DebuggerStatement <: Statement {
    type: "DebuggerStatement";
}
```

A `debugger` statement.

#### WithStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface WithStatement <: Statement {
    type: "WithStatement";
    object: Expression;
    body: Statement;
}
```

A `with` statement.

#### Control flow<sup>![ES5/ES2009][icon-es5]</sup>

##### ReturnStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ReturnStatement <: Statement {
    type: "ReturnStatement";
    argument: Expression | null;
}
```

A `return` statement.

##### LabeledStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface LabeledStatement <: Statement {
    type: "LabeledStatement";
    label: Identifier;
    body: Statement;
}
```

A labeled statement, i.e., a statement prefixed by a `break`/`continue` label.

##### BreakStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface BreakStatement <: Statement {
    type: "BreakStatement";
    label: Identifier | null;
}
```

A `break` statement.

##### ContinueStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ContinueStatement <: Statement {
    type: "ContinueStatement";
    label: Identifier | null;
}
```

A `continue` statement.

#### Choice<sup>![ES5/ES2009][icon-es5]</sup>

##### IfStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface IfStatement <: Statement {
    type: "IfStatement";
    test: Expression;
    consequent: Statement;
    alternate: Statement | null;
}
```

An `if` statement.

##### SwitchStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface SwitchStatement <: Statement {
    type: "SwitchStatement";
    discriminant: Expression;
    cases: [ SwitchCase ];
}
```

A `switch` statement.

###### SwitchCase<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface SwitchCase <: Node {
    type: "SwitchCase";
    test: Expression | null;
    consequent: [ Statement ];
}
```

A `case` (if `test` is an `Expression`) or `default` (if `test === null`) clause in the body of a `switch` statement.

#### Exceptions<sup>![ES5/ES2009][icon-es5]</sup>

##### ThrowStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ThrowStatement <: Statement {
    type: "ThrowStatement";
    argument: Expression;
}
```

A `throw` statement.

##### TryStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface TryStatement <: Statement {
    type: "TryStatement";
    block: BlockStatement;
    handler: CatchClause | null;
    finalizer: BlockStatement | null;
}
```

A `try` statement. If `handler` is `null` then `finalizer` must be a `BlockStatement`.

###### CatchClause<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface CatchClause <: Node {
    type: "CatchClause";
    param: Pattern;
    body: BlockStatement;
}
```

A `catch` clause following a `try` block.

#### Loops<sup>![ES5/ES2009][icon-es5]</sup>

##### WhileStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface WhileStatement <: Statement {
    type: "WhileStatement";
    test: Expression;
    body: Statement;
}
```

A `while` statement.

##### DoWhileStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface DoWhileStatement <: Statement {
    type: "DoWhileStatement";
    body: Statement;
    test: Expression;
}
```

A `do`/`while` statement.

##### ForStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ForStatement <: Statement {
    type: "ForStatement";
    init: VariableDeclaration | Expression | null;
    test: Expression | null;
    update: Expression | null;
    body: Statement;
}
```

A `for` statement.

##### ForInStatement<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ForInStatement <: Statement {
    type: "ForInStatement";
    left: VariableDeclaration |  Pattern;
    right: Expression;
    body: Statement;
}
```

A `for`/`in` statement.

### Declarations<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Declaration <: Statement { }
```

Any declaration node. Note that declarations are considered statements; this is because declarations can appear in any statement context.

#### FunctionDeclaration<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface FunctionDeclaration <: Function, Declaration {
    type: "FunctionDeclaration";
    id: Identifier;
}
```

A function declaration. Note that unlike in the parent interface `Function`, the `id` cannot be `null`.

#### VariableDeclaration<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface VariableDeclaration <: Declaration {
    type: "VariableDeclaration";
    declarations: [ VariableDeclarator ];
    kind: "var";
}
```

A variable declaration.

##### VariableDeclarator<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface VariableDeclarator <: Node {
    type: "VariableDeclarator";
    id: Pattern;
    init: Expression | null;
}
```

A variable declarator.

### Expressions<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Expression <: Node { }
```

Any expression node. Since the left-hand side of an assignment may be any expression in general, an expression can also be a pattern.

#### ThisExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ThisExpression <: Expression {
    type: "ThisExpression";
}
```

A `this` expression.

#### ArrayExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ArrayExpression <: Expression {
    type: "ArrayExpression";
    elements: [ Expression | null ];
}
```

An array expression.

#### ObjectExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ObjectExpression <: Expression {
    type: "ObjectExpression";
    properties: [ Property ];
}
```

An object expression.

##### Property<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface Property <: Node {
    type: "Property";
    key: Literal | Identifier;
    value: Expression;
    kind: "init" | "get" | "set";
}
```

A literal property in an object expression can have either a string or number as its `value`. Ordinary property initializers have a `kind` value `"init"`; getters and setters have the kind values `"get"` and `"set"`, respectively.

#### FunctionExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface FunctionExpression <: Function, Expression {
    type: "FunctionExpression";
}
```

A `function` expression.

#### Unary operations<sup>![ES5/ES2009][icon-es5]</sup>

##### UnaryExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface UnaryExpression <: Expression {
    type: "UnaryExpression";
    operator: UnaryOperator;
    prefix: boolean;
    argument: Expression;
}
```

A unary operator expression.

###### UnaryOperator<sup>![ES5/ES2009][icon-es5]</sup>

```js
enum UnaryOperator {
    "-" | "+" | "!" | "~" | "typeof" | "void" | "delete"
}
```

A unary operator token.

##### UpdateExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface UpdateExpression <: Expression {
    type: "UpdateExpression";
    operator: UpdateOperator;
    argument: Expression;
    prefix: boolean;
}
```

An update (increment or decrement) operator expression.

###### UpdateOperator<sup>![ES5/ES2009][icon-es5]</sup>

```js
enum UpdateOperator {
    "++" | "--"
}
```

An update (increment or decrement) operator token.

#### Binary operations<sup>![ES5/ES2009][icon-es5]</sup>

##### BinaryExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface BinaryExpression <: Expression {
    type: "BinaryExpression";
    operator: BinaryOperator;
    left: Expression;
    right: Expression;
}
```

A binary operator expression.

###### BinaryOperator<sup>![ES5/ES2009][icon-es5]</sup>

```js
enum BinaryOperator {
    "==" | "!=" | "===" | "!=="
         | "<" | "<=" | ">" | ">="
         | "<<" | ">>" | ">>>"
         | "+" | "-" | "*" | "/" | "%"
         | "|" | "^" | "&" | "in"
         | "instanceof"
}
```

A binary operator token.

##### AssignmentExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface AssignmentExpression <: Expression {
    type: "AssignmentExpression";
    operator: AssignmentOperator;
    left: Pattern | Expression;
    right: Expression;
}
```

An assignment operator expression.

###### AssignmentOperator<sup>![ES5/ES2009][icon-es5]</sup>

```js
enum AssignmentOperator {
    "=" | "+=" | "-=" | "*=" | "/=" | "%="
        | "<<=" | ">>=" | ">>>="
        | "|=" | "^=" | "&="
}
```

An assignment operator token.

##### LogicalExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface LogicalExpression <: Expression {
    type: "LogicalExpression";
    operator: LogicalOperator;
    left: Expression;
    right: Expression;
}
```

A logical operator expression.

###### LogicalOperator<sup>![ES5/ES2009][icon-es5]</sup>

```js
enum LogicalOperator {
    "||" | "&&"
}
```

A logical operator token.

##### MemberExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface MemberExpression <: Expression, Pattern {
    type: "MemberExpression";
    object: Expression;
    property: Expression;
    computed: boolean;
}
```

A member expression. If `computed` is `true`, the node corresponds to a computed (`a[b]`) member expression and `property` is an `Expression`. If `computed` is `false`, the node corresponds to a static (`a.b`) member expression and `property` is an `Identifier`.

#### ConditionalExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface ConditionalExpression <: Expression {
    type: "ConditionalExpression";
    test: Expression;
    alternate: Expression;
    consequent: Expression;
}
```

A conditional expression, i.e., a ternary `?`/`:` expression.

#### CallExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface CallExpression <: Expression {
    type: "CallExpression";
    callee: Expression;
    arguments: [ Expression ];
}
```

A function or method call expression.

#### NewExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface NewExpression <: Expression {
    type: "NewExpression";
    callee: Expression;
    arguments: [ Expression ];
}
```

A `new` expression.

#### SequenceExpression<sup>![ES5/ES2009][icon-es5]</sup>

```js
interface SequenceExpression <: Expression {
    type: "SequenceExpression";
    expressions: [ Expression ];
}
```

A sequence expression, i.e., a comma-separated sequence of expressions.

### Patterns<sup>![ES5/ES2009][icon-es5]</sup>

Destructuring binding and assignment are not part of ES5, but all binding positions accept `Pattern` to allow for destructuring in ES6. Nevertheless, for ES5, the only `Pattern` subtype is [`Identifier`](#identifier).

```js
interface Pattern <: Node { }
```


## ES6 / ES2015
<!-- toc -->

- [Programs](#programs)
- [Functions](#functions)
- [Statements](#statements)
  * [ForOfStatement](#forofstatement)
- [Declarations](#declarations)
  * [VariableDeclaration](#variabledeclaration)
- [Expressions](#expressions)
  * [ArrowFunctionExpression](#arrowfunctionexpression)
  * [YieldExpression](#yieldexpression)
- [Template Literals](#template-literals)
  * [TemplateLiteral](#templateliteral)
  * [TaggedTemplateExpression](#taggedtemplateexpression)
  * [TemplateElement](#templateelement)
- [Patterns](#patterns)
  * [ObjectPattern](#objectpattern)
  * [ArrayPattern](#arraypattern)
  * [RestElement](#restelement)
  * [AssignmentPattern](#assignmentpattern)
- [Classes](#classes)
  * [ClassBody](#classbody)
  * [MethodDefinition](#methoddefinition)
  * [ClassDeclaration](#classdeclaration)
  * [ClassExpression](#classexpression)
  * [MetaProperty](#metaproperty)
- [Modules](#modules)
  * [ModuleDeclaration](#moduledeclaration)
  * [ModuleSpecifier](#modulespecifier)
  * [Imports](#imports)
    + [ImportDeclaration](#importdeclaration)
    + [ImportSpecifier](#importspecifier)
    + [ImportDefaultSpecifier](#importdefaultspecifier)
    + [ImportNamespaceSpecifier](#importnamespacespecifier)
  * [Exports](#exports)
    + [ExportNamedDeclaration](#exportnameddeclaration)
    + [ExportSpecifier](#exportspecifier)
    + [ExportDefaultDeclaration](#exportdefaultdeclaration)
    + [ExportAllDeclaration](#exportalldeclaration)

<!-- tocstop -->

<!-- tocend -->

### Programs<sup>![ES5/ES2009][icon-es6]</sup>

```js
extend interface Program {
    sourceType: "script" | "module";
    body: [ Statement | ModuleDeclaration ];
}
```

Parsers must specify `sourceType` as `"module"` if the source has been parsed as an ES6 module. Otherwise, `sourceType` must be `"script"`.

### Functions<sup>![ES5/ES2009][icon-es6]</sup>

```js
extend interface Function {
    generator: boolean;
}
```

### Statements<sup>![ES5/ES2009][icon-es6]</sup>

#### ForOfStatement<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ForOfStatement <: ForInStatement {
    type: "ForOfStatement";
}
```

### Declarations<sup>![ES5/ES2009][icon-es6]</sup>

#### VariableDeclaration<sup>![ES5/ES2009][icon-es6]</sup>

```js
extend interface VariableDeclaration {
    kind: "var" | "let" | "const";
}
```

### Expressions<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface Super <: Node {
    type: "Super";
}

extend interface CallExpression {
    callee: Expression | Super;
}

extend interface MemberExpression {
    object: Expression | Super;
}
```

A `super` pseudo-expression.

```js
interface SpreadElement <: Node {
    type: "SpreadElement";
    argument: Expression;
}

extend interface ArrayExpression {
    elements: [ Expression | SpreadElement | null ];
}

extend interface CallExpression {
    arguments: [ Expression | SpreadElement ];
}
```

Spread expression, e.g., `[head, ...iter, tail]`, `f(head, ...iter, ...tail)`.

**FIXME:** This describes the Esprima and Acorn behaviors, which is not currently aligned with the SpiderMonkey behavior.

```js
extend interface AssignmentExpression {
    left: Pattern;
}
```

Note that pre-ES6 code was allowed [to pass references around](https://github.com/estree/estree/pull/20#issuecomment-74584758) and so `left` was much more liberal; an implementation might choose to continue using [old definition](https://github.com/estree/estree/blob/master/es5.md#assignmentexpression) if it needs to support such legacy code.

```js
extend interface Property {
    key: Expression;
    method: boolean;
    shorthand: boolean;
    computed: boolean;
}
```

#### ArrowFunctionExpression<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ArrowFunctionExpression <: Function, Expression {
    type: "ArrowFunctionExpression";
    body: FunctionBody | Expression;
    expression: boolean;
}
```

A fat arrow function expression, e.g., `let foo = (bar) => { /* body */ }`.

#### YieldExpression<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface YieldExpression <: Expression {
    type: "YieldExpression";
    argument: Expression | null;
    delegate: boolean;
}
```

A `yield` expression.

### Template Literals<sup>![ES5/ES2009][icon-es6]</sup>

#### TemplateLiteral<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface TemplateLiteral <: Expression {
    type: "TemplateLiteral";
    quasis: [ TemplateElement ];
    expressions: [ Expression ];
}
```

#### TaggedTemplateExpression<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface TaggedTemplateExpression <: Expression {
    type: "TaggedTemplateExpression";
    tag: Expression;
    quasi: TemplateLiteral;
}
```

#### TemplateElement<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface TemplateElement <: Node {
    type: "TemplateElement";
    tail: boolean;
    value: {
        cooked: string;
        raw: string;
    };
}
```

### Patterns<sup>![ES5/ES2009][icon-es6]</sup>

#### ObjectPattern<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface AssignmentProperty <: Property {
    type: "Property"; // inherited
    value: Pattern;
    kind: "init";
    method: false;
}

interface ObjectPattern <: Pattern {
    type: "ObjectPattern";
    properties: [ AssignmentProperty ];
}
```

#### ArrayPattern<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ArrayPattern <: Pattern {
    type: "ArrayPattern";
    elements: [ Pattern | null ];
}
```

#### RestElement<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface RestElement <: Pattern {
    type: "RestElement";
    argument: Pattern;
}
```

#### AssignmentPattern<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface AssignmentPattern <: Pattern {
    type: "AssignmentPattern";
    left: Pattern;
    right: Expression;
}
```

### Classes<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface Class <: Node {
    id: Identifier | null;
    superClass: Expression | null;
    body: ClassBody;
}
```

#### ClassBody<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ClassBody <: Node {
    type: "ClassBody";
    body: [ MethodDefinition ];
}
```

#### MethodDefinition<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface MethodDefinition <: Node {
    type: "MethodDefinition";
    key: Expression;
    value: FunctionExpression;
    kind: "constructor" | "method" | "get" | "set";
    computed: boolean;
    static: boolean;
}
```

#### ClassDeclaration<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ClassDeclaration <: Class, Declaration {
    type: "ClassDeclaration";
    id: Identifier;
}
```

#### ClassExpression<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ClassExpression <: Class, Expression {
    type: "ClassExpression";
}
```

#### MetaProperty<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface MetaProperty <: Expression {
    type: "MetaProperty";
    meta: Identifier;
    property: Identifier;
}
```

### Modules<sup>![ES5/ES2009][icon-es6]</sup>

#### ModuleDeclaration<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ModuleDeclaration <: Node { }
```

A module `import` or `export` declaration.

#### ModuleSpecifier<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ModuleSpecifier <: Node {
    local: Identifier;
}
```

A specifier in an import or export declaration.

#### Imports<sup>![ES5/ES2009][icon-es6]</sup>

##### ImportDeclaration<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ImportDeclaration <: ModuleDeclaration {
    type: "ImportDeclaration";
    specifiers: [ ImportSpecifier | ImportDefaultSpecifier | ImportNamespaceSpecifier ];
    source: Literal;
}
```

An import declaration, e.g., `import foo from "mod";`.

##### ImportSpecifier<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ImportSpecifier <: ModuleSpecifier {
    type: "ImportSpecifier";
    imported: Identifier;
}
```

An imported variable binding, e.g., `{foo}` in `import {foo} from "mod"` or `{foo as bar}` in `import {foo as bar} from "mod"`. The `imported` field refers to the name of the export imported from the module. The `local` field refers to the binding imported into the local module scope. If it is a basic named import, such as in `import {foo} from "mod"`, both `imported` and `local` are equivalent `Identifier` nodes; in this case an `Identifier` node representing `foo`. If it is an aliased import, such as in `import {foo as bar} from "mod"`, the `imported` field is an `Identifier` node representing `foo`, and the `local` field is an `Identifier` node representing `bar`.

##### ImportDefaultSpecifier<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ImportDefaultSpecifier <: ModuleSpecifier {
    type: "ImportDefaultSpecifier";
}
```

A default import specifier, e.g., `foo` in `import foo from "mod.js"`.

##### ImportNamespaceSpecifier<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ImportNamespaceSpecifier <: ModuleSpecifier {
    type: "ImportNamespaceSpecifier";
}
```

A namespace import specifier, e.g., `* as foo` in `import * as foo from "mod.js"`.

#### Exports<sup>![ES5/ES2009][icon-es6]</sup>

##### ExportNamedDeclaration<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ExportNamedDeclaration <: ModuleDeclaration {
    type: "ExportNamedDeclaration";
    declaration: Declaration | null;
    specifiers: [ ExportSpecifier ];
    source: Literal | null;
}
```

An export named declaration, e.g., `export {foo, bar};`, `export {foo} from "mod";` or `export var foo = 1;`.

_Note: Having `declaration` populated with non-empty `specifiers` or non-null `source` results in an invalid state._

##### ExportSpecifier<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ExportSpecifier <: ModuleSpecifier {
    type: "ExportSpecifier";
    exported: Identifier;
}
```

An exported variable binding, e.g., `{foo}` in `export {foo}` or `{bar as foo}` in `export {bar as foo}`. The `exported` field refers to the name exported in the module. The `local` field refers to the binding into the local module scope. If it is a basic named export, such as in `export {foo}`, both `exported` and `local` are equivalent `Identifier` nodes; in this case an `Identifier` node representing `foo`. If it is an aliased export, such as in `export {bar as foo}`, the `exported` field is an `Identifier` node representing `foo`, and the `local` field is an `Identifier` node representing `bar`.

##### ExportDefaultDeclaration<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ExportDefaultDeclaration <: ModuleDeclaration {
    type: "ExportDefaultDeclaration";
    declaration: Declaration | Expression;
}
```

An export default declaration, e.g., `export default function () {};` or `export default 1;`.

##### ExportAllDeclaration<sup>![ES5/ES2009][icon-es6]</sup>

```js
interface ExportAllDeclaration <: ModuleDeclaration {
    type: "ExportAllDeclaration";
    source: Literal;
}
```

An export batch declaration, e.g., `export * from "mod";`.

## ES7 / ES2016

This document specifies the extensions to the core ESTree AST types to support the ES2016 grammar.

<!-- toc -->

- [BinaryOperator](#binaryoperatores7es2016icon-es7)
- [AssignmentOperator](#assignmentoperatores7es2016icon-es7)

<!-- tocstop -->

<!-- tocend -->

### BinaryOperator<sup>![ES7/ES2016][icon-es7]</sup>
```js
extend enum BinaryOperator {
    "**"
}
```

### AssignmentOperator<sup>![ES7/ES2016][icon-es7]</sup>
```js
extend enum AssignmentOperator {
    "**="
}
```

## ES8 / ES2017



<!-- toc -->

- [Function](#function)
- [AwaitExpression](#awaitexpression)

<!-- tocstop -->

<!-- tocend -->

This document specifies the extensions to the core ESTree AST types to support the ES2017 grammar.

### Function<sup>![ES8/ES2017][icon-es8]</sup>

```js
extend interface Function {
    async: boolean;
}
```

### AwaitExpression<sup>![ES8/ES2017][icon-es8]</sup>

```js
interface AwaitExpression <: Expression {
    type: "AwaitExpression";
    argument: Expression;
}
```




[icon-es5]: ./icon-es5-es2009-40.png
[icon-es6]: ./icon-es6-es2015-40.png
[icon-es7]: ./icon-es7-es2016-40.png
[icon-es8]: ./icon-es8-es2017-40.png
[icon-es9]: ./icon-es9-40.png
