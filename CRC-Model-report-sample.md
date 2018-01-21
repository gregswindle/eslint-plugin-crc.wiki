# CRC Model results
> CRC model count: 1. Generated on 2017-12-09T05:53:29.137Z.

 <!-- 0 problems -->

<!-- crc-model-template:html,markdown -->
<table width="100%">
  <thead>
    <tr valign="top" align="left">
      <th colspan="2">
        <h3>
          <samp><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes">class</a>
            <code>Square</code>
            extends
            <a href="Polygon"><code>Polygon</code></a></samp>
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
          <summary><img src="icon-es6-es2015-40.png" alt="Select to toggle" align="top"><strong><code>Square</code></strong> details...</summary>
            <dl>
            <dt><strong>Example</dt>
            <dd><blockquote>

```js
let shape = new Square(5)
console.log(`${shape.name} has
  a height ${shape.height} and
  a width of ${shape.width},
  for an area of ${shape.area}.`)
// =>
// Square has
//  a height 5 and
//  a width of 5,
//  for an area of 25.
```

</blockquote>
</dd>
            <dt><strong>Source code</strong></dt>
            <dd><blockquote>

```js
const Polygon = require('./polygon')

/**
 * A plane figure with four equal straight sides and four right
 * angles.
 *
 * @property {number} area - The extent of a two-dimensional figure
 * or shape, or planar lamina, in the plane.
 * @property {string=Square} name - The geometric object's name.
 * @example
 * let shape = new Square(5)
 * console.log(`${shape.name} has
 *   a height ${shape.height} and
 *   a width of ${shape.width},
 *   for an area of ${shape.area}.`)
 * @extends Polygon
 */
class Square extends Polygon {
  /**
    * Call the parent class's constructor with lengths
    * provided for the Polygon's width and height.
    * @param {!number=0} length - The length of all sides.
    * @constructor
    */
  constructor(length = 0) {
    super(length, length)
    this.name = 'Square'
  }

  get area() {
    return this.height * this.width
  }

  set area(value) {
    this.height = this.width = Math.sqrt(value)
  }
}

module.exports = Square
```

</blockquote></dd>
            <dt><strong>References</strong></dt>
            <dd>
              <blockquote><strong>Square is referenced <em>1</em> time in <em>1</em> file.</strong><br><br>
            <ol>
              <li><samp>square.js</samp></li>
           </ol></blockquote></dd>
           <dt><strong>Path</strong></dt>
           <dd>
            <blockquote><samp>
              /path/to/eslint-plugin-crc/tests/fixtures/crc/class-declaration/square.js
            </samp></blockquote>
           </dd>
            </dl>
        </details>
      </td>
    </tr>
  </tfoot>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li><dfn><code>area</code></dfn>
            <br>The extent of a two-dimensional figure
            or shape, or planar lamina, in the plane.
            </li>
            <li><dfn><code>name</code></dfn>
            <br>The geometric object's name.</li></ol>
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


[classes-mdn-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
