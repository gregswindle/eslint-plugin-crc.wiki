# CRC Model results
> Object count: 1. Generated on 2017-12-09T05:53:29.137Z.

 <!-- 0 problems -->

<!-- crc-model-template:html,markdown -->
<table width="100%">
  <thead>
    <tr valign="top" align="left">
      <th colspan="2">
        <h3>
          <tt><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes">class</a></tt>
            <strong>Square</strong>
            <tt>extends 
            <a href="Polygon">Polygon</a></tt>
       </h3>
       <blockquote>
         A plane figure with four equal straight sides and four right angles.
       </blockquote>
       </th>
    </tr>
    <tr valign="top" align="left">
      <th>Responsibilities</th>
      <th>Collaborators</th>
    </tr>
  </thead>
  <tfoot valign="top" align="left">
    <tr valign="top" align="left" width="100%">
      <td bgcolor="#fcfcfc" colspan="2">
        <details>
          <summary><img src="icon-javascript-filled-25.png" alt="Select to toggle" align="top"> Details...</summary>
            <dl>
            <dt><strong>References</strong></dt>
            <dd><blockquote>TODO: add references.</blockquote></dd>
            <dt><strong>Example</dt>
            <dd><blockquote>

```js
const square = new Square(2)
console.log(square.area)
// => 4
```

</blockquote>
</dd>
            <dt><strong>Source code</strong></dt>
            <dd><blockquote>

```js
/**
 * A plane figure with four equal straight sides and four right angles.
 *
 * @property {number} area - The extent of a two-dimensional figure or shape,
 * or planar lamina, in the plane.
 * @property {string=Square} name - The geometric `object`'s name.
 * @extends Polygon
 */
class Square extends Polygon {
  /**
    * Call the parent class's constructor with lengths
    * provided for the Polygon's width and height.
    * @param {number} length - The length of all sides.
    * @constructor
    */
  constructor(length) {
    super(length, length)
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

</blockquote></dd>
            </dl>
        </details>
      </td>
    </tr>
  </tfoot>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li>Get the number of unit squares equal in measure to the surface.</li>
            <li>Set the number of unit squares equal in measure to the surface.</li></ol>
      </td>
      <td width="50%">
        <ol>
          <li><code><a rel="noopener" title="View documentation for Math." href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math">Math</a> [<a title="Introduced on line 10, column 20." href="#">10</a>:<a title="Introduced on line 10, column 20." href="#">20</a>]</code>
        </ol>
      </td>
    </tr>
  </tbody>
</table>

<!--/crc-model-template:html,markdown -->

## Notes

### Responsibilities

Derived from:

 1. JSDoc comments or
 2. Method names

### Collaborators

Derived from `objects` invoked within the `class`.

### Description

 1. MVP1: Derived from JSDoc comments; otherwise, `undefined`.
 2. MVP3: Include commit message NLP analysis?

---



[classes-mdn-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes