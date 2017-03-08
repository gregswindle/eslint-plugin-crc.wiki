Welcome to the eslint-plugin-crc wiki!

## Goals of `eslint-plugin-crc`

First and foremost, this plugin is made to help you refactor. To that end, its goals include

1. Generated CRC Model reports (HTML and Markdown friendly)
2. An AST playground

### Sample report, based on the [`tests/crc-model-formatter.spec.js`](https://github.com/gregswindle/eslint-plugin-crc/blob/develop/tests/crc-model-formatter.spec.js#L43) specs and [fixtures](https://github.com/gregswindle/eslint-plugin-crc/blob/develop/tests/fixtures/es5-object-identification.js)

<!-- crc-model-template:html,markdown -->

<table width="100%">
  <thead style="background-color:#eee">
    <tr valign="top" align="left">
      <th colspan="2"><code>Alpha</code></th>
    </tr>
    <tr valign="top" align="left">
      <th><code>Responsibilities</code></th>
      <th><code>Collaborators</code></th>
    </tr>
  </thead>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li>Disambiguation for the letter &quot;A&quot;</li>
            <li>Clarifies pronunciation when spelling with the letter &quot;A&quot;</li></ol>
      </td>
      <td width="50%">
        <ol></ol>
      </td>
    </tr>
  </tbody>
</table>

<table width="100%">
  <thead style="background-color:#eee">
    <tr valign="top" align="left">
      <th colspan="2"><code>Bravo</code></th>
    </tr>
    <tr valign="top" align="left">
      <th><code>Responsibilities</code></th>
      <th><code>Collaborators</code></th>
    </tr>
  </thead>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li>Disambiguation for the letter &quot;B&quot;</li>
            <li>Clarifies pronunciation when spelling with the letter &quot;B&quot;</li></ol>
      </td>
      <td width="50%">
        <ol></ol>
      </td>
    </tr>
  </tbody>
</table>

<table width="100%">
  <thead style="background-color:#eee">
    <tr valign="top" align="left">
      <th colspan="2"><code>Charlie</code></th>
    </tr>
    <tr valign="top" align="left">
      <th><code>Responsibilities</code></th>
      <th><code>Collaborators</code></th>
    </tr>
  </thead>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li>Disambiguation for the letter &quot;C&quot;</li>
            <li>Clarifies pronunciation when spelling with the letter &quot;C&quot;</li></ol>
      </td>
      <td width="50%">
        <ol></ol>
      </td>
    </tr>
  </tbody>
</table>

<table width="100%">
  <thead style="background-color:#eee">
    <tr valign="top" align="left">
      <th colspan="2"><code>Delta</code></th>
    </tr>
    <tr valign="top" align="left">
      <th><code>Responsibilities</code></th>
      <th><code>Collaborators</code></th>
    </tr>
  </thead>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li>Disambiguation for the letter &quot;D&quot;</li>
            <li>Clarifies pronunciation when spelling with the letter &quot;D&quot;</li></ol>
      </td>
      <td width="50%">
        <ol>
            <li><code>Charlie</code>
              <a style="font-size:small">18:26</a>
            </li></ol>
      </td>
    </tr>
  </tbody>
</table>

<table width="100%">
  <thead style="background-color:#eee">
    <tr valign="top" align="left">
      <th colspan="2"><code>Echo</code></th>
    </tr>
    <tr valign="top" align="left">
      <th><code>Responsibilities</code></th>
      <th><code>Collaborators</code></th>
    </tr>
  </thead>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li>Disambiguation for the letter &quot;E&quot;</li>
            <li>Clarifies pronunciation when spelling with the letter &quot;E&quot;</li></ol>
      </td>
      <td width="50%">
        <ol>
            <li><code>Alpha</code>
              <a style="font-size:small">20:25</a>
            </li></ol>
      </td>
    </tr>
  </tbody>
</table>

<table width="100%">
  <thead style="background-color:#eee">
    <tr valign="top" align="left">
      <th colspan="2"><code>Foxtrot</code></th>
    </tr>
    <tr valign="top" align="left">
      <th><code>Responsibilities</code></th>
      <th><code>Collaborators</code></th>
    </tr>
  </thead>
  <tbody>
    <tr valign="top" align="left">
      <td width="50%">
        <ol>
            <li>Disambiguation for the letter &quot;F&quot;</li>
            <li>Clarifies pronunciation when spelling with the letter &quot;F&quot;</li></ol>
      </td>
      <td width="50%">
        <ol>
            <li><code>Alpha</code>
              <a style="font-size:small">23:19</a>
            </li></ol>
      </td>
    </tr>
  </tbody>
</table>

<!--/crc-model-template:html,markdown -->
