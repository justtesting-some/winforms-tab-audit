const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const fixture = name => fs.readFileSync(path.join(__dirname, 'fixtures', name), 'utf8');
const plain = obj => JSON.parse(JSON.stringify(obj));
for (const edition of ['index.html', 'index.es.html']) {
  const html = fs.readFileSync(path.join(root, edition), 'utf8');
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  const ctx = vm.createContext({});
  vm.runInContext(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1], ctx);
  const analyze = text => plain(ctx.analyzeDesigner(text,'sample.cs'));
  test(edition+' inline scripts parse', () => { for(const s of scripts) new vm.Script(s[1]); });
  test(edition+' nested, missing, duplicate, empty label', () => {
    const r=analyze(fixture('NestedForm.Designer.cs'));
    assert.equal(r.controls,6);
    assert.equal(r.findings.length,3);
    assert.equal(r.findings.filter(x=>x.level==='warning').length,1);
    assert.deepEqual(plain(ctx.estimatedSteps(r.groups)),['name','email','phone','ok','cancel']);
    assert.deepEqual(plain(ctx.planChanges(r.groups)).map(x=>[x.control,x.proposed]),[['email',1],['phone',2]]);
  });
  test(edition+' excluded controls and invisible parent', () => {
    const r=analyze(fixture('ExcludedControls.Designer.cs'));
    assert.equal(r.controls,5);
    assert.deepEqual(plain(ctx.estimatedSteps(r.groups)),['active']);
    assert.equal(r.findings.length,0);
  });
  test(edition+' ignores comments and string literals', () => {
    const r=analyze('// fake.TabIndex=0;\n a.Text="fake.TabIndex=9; Controls.Add(fake);";\n Controls.Add(a);');
    assert.equal(r.controls,1);assert.equal(r.findings.length,1);
  });
  test(edition+' negative and missing index', () => {
    const r=analyze('a.TabIndex=-1;Controls.Add(a);Controls.Add(b);');
    assert.equal(r.findings.length,2);assert.equal(ctx.planChanges(r.groups).length,2);
  });
  test(edition+' same index across different containers is not a duplicate', () => {
    const r=analyze('p.TabIndex=0;q.TabIndex=1;x.TabIndex=0;y.TabIndex=0;Controls.Add(p);Controls.Add(q);p.Controls.Add(x);q.Controls.Add(y);');
    assert.equal(r.findings.length,0);
  });
  test(edition+' explicit accessible name suppresses empty button advisory', () => {
    const r=analyze('btn=new Button();btn.Text="";btn.AccessibleName="Close";btn.TabIndex=0;Controls.Add(btn);');
    assert.equal(r.findings.length,0);
  });
  test(edition+' empty input cannot be interpreted as valid actual form', () => {
    const r=analyze('');assert.equal(r.controls,0);assert.equal(r.groups.length,0);
  });
}
