const fs = require('fs');
const path = require('path');
const { test, describe, before } = require('node:test');
const assert = require('node:assert');

const root = path.resolve(__dirname, '..');

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

describe('Kit file existence', () => {
  test('package.json exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'package.json')));
  });
  test('index.html exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'index.html')));
  });
  test('checklist.html exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'checklist.html')));
  });
  test('tracker.html exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'tracker.html')));
  });
  test('log.html exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'log.html')));
  });
  test('style.css exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'style.css')));
  });
  test('print.css exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'print.css')));
  });
  test('script.js exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'script.js')));
  });
  test('README.md exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'README.md')));
  });
  test('LICENSE exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'LICENSE')));
  });
  test('idea.md exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'idea.md')));
  });
  test('checklist.md exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'checklist.md')));
  });
  test('tracker.md exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'tracker.md')));
  });
  test('log.md exists', () => {
    assert.ok(fs.existsSync(path.join(root, 'log.md')));
  });
});

describe('HTML content validation', () => {
  test('index.html links to all three tools', () => {
    const html = read('index.html');
    assert.match(html, /href="checklist\.html"/);
    assert.match(html, /href="tracker\.html"/);
    assert.match(html, /href="log\.html"/);
  });
  test('index.html contains credit to Asdale Dynamics, LLC', () => {
    const html = read('index.html');
    assert.match(html, /Asdale Dynamics, LLC/);
  });
  test('checklist.html has form inputs for each benefit', () => {
    const html = read('checklist.html');
    assert.match(html, /name="ss-qualify"/);
    assert.match(html, /name="ssdi-qualify"/);
    assert.match(html, /name="ssi-qualify"/);
    assert.match(html, /name="medicare-qualify"/);
    assert.match(html, /name="msp-qualify"/);
    assert.match(html, /name="extrahelp-qualify"/);
    assert.match(html, /name="snap-qualify"/);
    assert.match(html, /name="tax-qualify"/);
  });
  test('tracker.html has at least 5 application rows', () => {
    const html = read('tracker.html');
    let count = 0;
    for (let i = 1; i <= 5; i++) {
      if (html.includes(`name="tr-benefit-${i}"`)) count++;
    }
    assert.strictEqual(count, 5);
  });
  test('log.html has at least 5 appointment rows', () => {
    const html = read('log.html');
    let count = 0;
    for (let i = 1; i <= 5; i++) {
      if (html.includes(`name="log-date-${i}"`)) count++;
    }
    assert.strictEqual(count, 5);
  });
  test('All HTML files include print.css and style.css', () => {
    const files = ['index.html', 'checklist.html', 'tracker.html', 'log.html'];
    for (const f of files) {
      const html = read(f);
      assert.match(html, /style\.css/);
      assert.match(html, /print\.css/);
    }
  });
  test('All HTML files include script.js', () => {
    const files = ['index.html', 'checklist.html', 'tracker.html', 'log.html'];
    for (const f of files) {
      const html = read(f);
      assert.match(html, /script\.js/);
    }
  });
});

describe('Markdown content validation', () => {
  test('checklist.md has checkboxes for each benefit', () => {
    const md = read('checklist.md');
    assert.match(md, /Social Security retirement/);
    assert.match(md, /Social Security disability/);
    assert.match(md, /Supplemental Security Income/);
    assert.match(md, /Medicare/);
    assert.match(md, /SNAP/);
    assert.match(md, /Property-tax relief/);
    assert.match(md, /\[ \]/);
  });
  test('tracker.md has table rows for tracking', () => {
    const md = read('tracker.md');
    assert.match(md, /Benefit/);
    assert.match(md, /Confirmation number/);
    assert.match(md, /Status/);
    assert.match(md, /Tips/);
  });
  test('log.md has table rows for appointments', () => {
    const md = read('log.md');
    assert.match(md, /Date/);
    assert.match(md, /Person spoken with/);
    assert.match(md, /What was discussed/);
    assert.match(md, /Phone-call script/);
  });
  test('All Markdown files contain credit to Asdale Dynamics, LLC', () => {
    const files = ['checklist.md', 'tracker.md', 'log.md'];
    for (const f of files) {
      const md = read(f);
      assert.match(md, /Asdale Dynamics, LLC/);
    }
  });
});

describe('README.md validation', () => {
  test('README.md has a Usage section', () => {
    const md = read('README.md');
    assert.match(md, /##\s*Usage/i);
  });
  test('README.md contains copy-paste commands', () => {
    const md = read('README.md');
    assert.match(md, /```/);
    assert.match(md, /npm test/);
  });
  test('README.md credits Asdale Dynamics, LLC', () => {
    const md = read('README.md');
    assert.match(md, /Asdale Dynamics, LLC/);
  });
});

describe('LICENSE validation', () => {
  test('LICENSE contains exact copyright line', () => {
    const license = read('LICENSE');
    assert.match(license, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
  });
  test('LICENSE is MIT-style', () => {
    const license = read('LICENSE');
    assert.match(license, /MIT License|Permission is hereby granted/i);
  });
});

describe('idea.md validation', () => {
  test('idea.md contains VERDICT: BUILD', () => {
    const idea = read('idea.md');
    assert.match(idea, /VERDICT: BUILD/);
  });
  test('idea.md has all required sections', () => {
    const idea = read('idea.md');
    assert.match(idea, /Problem:/);
    assert.match(idea, /Who:/);
    assert.match(idea, /Today:/);
    assert.match(idea, /Alternatives:/);
    assert.match(idea, /Why this wins:/);
  });
});

describe('No placeholder content', () => {
  // Patterns that indicate unfinished/work-in-progress content
  // NOT including legitimate HTML placeholder attributes or descriptive uses
  // Using word boundaries to avoid matching descriptive text like "no placeholder content"
  const placeholderPatterns = [
    /\bTODO\b/i,
    /\bFIXME\b/i,
    /\bLorem ipsum\b/i,
    /\[insert /i,
    /\bcoming soon\b/i,
    /\bTBD\b/i,
  ];
  const sourceFiles = [
    'index.html', 'checklist.html', 'tracker.html', 'log.html',
    'checklist.md', 'tracker.md', 'log.md',
    'style.css', 'print.css', 'script.js', 'LICENSE'
  ];
  for (const f of sourceFiles) {
    test(`${f} has no placeholder content`, () => {
      const content = read(f);
      for (const pattern of placeholderPatterns) {
        assert.doesNotMatch(content, pattern, `Found placeholder in ${f}`);
      }
    });
  }
});

describe('Package.json validation', () => {
  test('package.json has test script using node --test', () => {
    const pkg = JSON.parse(read('package.json'));
    assert.ok(pkg.scripts && pkg.scripts.test);
    assert.match(pkg.scripts.test, /node --test/);
  });
  test('package.json has MIT license and correct copyright', () => {
    const pkg = JSON.parse(read('package.json'));
    assert.strictEqual(pkg.license, 'MIT');
    assert.match(pkg.copyright, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
  });
});