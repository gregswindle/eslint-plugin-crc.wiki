class Refactoring {
  constructor(name, problem, solution, options) {
    const opts = options || {}
    this.name = name
    this.problem = problem
    this.solution = solution
    this.inverse = opts.inverse
    this.url = opts.url
    this.labels = opts.labels
  }

  toMarkdown() {
    return [
      `## ${this.name}`,
      `### Problem`,
      this.problem,
      `### Solution`,
      this.solution,
      `[more...](${this.url})`,
      '---',
      ''
    ].join('\n\n')
  }
}

Refactoring.factory = ($entry) => {
  return new Refactoring(
    $entry.find('div.entry-top > h2').text(),
    $entry.find('.problem').text(),
    $entry.find('.solution').text(), {
      inverse: $entry.find('.inverse').text(),
      url    : $entry.find('.link > a').prop('href'),
      labels : $entry.attr('data-tags').split(',')
  })
}

const catalog = {
  entries: [],
  build: function() {
    // Display all entries
    $('.entry-body').css('display', 'block')

    const $entries = $('.entry')

    $entries.each(function() {
      const $entry = $(this)
      catalog.entries.push(Refactoring.factory($entry))
    })

    return this
  },
  toJson: function() {
    return JSON.stringify(this.entries)
  },
  toMarkdown: function() {
    return this.entries.reduce((md, entry) => {
      return md + entry.toMarkdown()
    })
  }
}

catalog.build().toJson()

class Catalog {
  constructor(entries) {
    this.entries = []
    entries.forEach(entry => {
      this.entries.push(new Refactoring(
        entry.name,
        entry.problem,
        entry.solution, {
        inverse: entry.inverse,
        url: entry.url,
        labels: entry.labels
      }))
    })
  }

  toMarkdown() {
    return this.entries.reduce((md, entry) => {
      return md + entry.toMarkdown()
    }, '')
  }
}

// Catalog.get = function(url) {
//   return new Promise((resolve, reject) => {
//     axios
//       .get(url)
//       .then(response => { resolve(response.data) })
//       .catch(err => { reject(err) })
//   })
// }

// Catalog
//   .get(url)
//   .then(response => {
//     const catalog = new Catalog(response)
//     console.log(catalog.toMarkdown())
//   })
