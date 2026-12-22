# WinForms Tab Audit

A free, offline, read-only tool for reviewing keyboard navigation in C# Windows Forms designer files.

[Español](README.es.md) · [Limitations and scope](#limitations) · [Development](#development)

**Version:** 0.2.0 preview. This is an experimental static-analysis tool, not a complete WinForms parser or accessibility auditor.

## Try it

1. Download this repository as a ZIP and extract it.
2. Open `index.html` in a modern browser. No installation, local server or sign-in is required.
3. Click **Load example**, then **Analyze form**, or select one or more of your own `*.Designer.cs` files.
4. Review the findings and the suggested tab order for each container.
5. Reorder controls with the arrow buttons, simulate the next Tab navigation step, and review the suggested C# assignments.
6. Copy or download the proposal if you want to apply it manually. JSON reports are available for further review.

The tool processes the files in the browser. It does not execute C#, send source files to a server, or overwrite your project.

## What it checks

- Explicit duplicate `TabIndex` values among controls in the same recognized container.
- Missing or negative literal `TabIndex` assignments.
- Some buttons with empty literal text and no detected literal accessible name.
- An estimated keyboard navigation order, grouped by recognized containers.
- Proposed sequential `TabIndex` assignments, with manual reordering.

A duplicate index is not inherently an error: Windows Forms can use z-order to decide focus order. The recommendations are advisory.

## Limitations

The analyzer recognizes common, literal patterns in generated Designer.cs source. It does not compile C#, use Roslyn, resolve inheritance, evaluate dynamic code, infer all control defaults, reconstruct z-order, or render the actual form. It can miss issues, flag intentional behavior, and produce inaccurate suggestions. Test navigation in the real Windows application before applying changes. It cannot certify accessibility.

The English and Spanish pages share the same analysis design but are currently separate offline HTML files. Changes to analysis rules must be applied to and tested in both until localization is centralized.

## Development

No npm dependencies or build step.

```sh
node --test tests/audit.test.cjs
```

Fixtures are original synthetic examples in common Windows Forms designer style. They are not extracted from real third-party applications. The tests execute the analyzer from both HTML editions with Node.js. They do not execute or compile the C# fixtures.

Current validation does not include Windows / Visual Studio integration or runtime accessibility testing. See [TESTING.md](TESTING.md).

## Contributing

Please report reproducible cases with a small synthetic or sanitized code sample. Do not include proprietary project contents, credentials or user data. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT (see [LICENSE](LICENSE)).

This preview was designed and implemented with AI-assisted development, including the code, documentation and synthetic tests. Human review and broader real-world testing are welcome.

## Funding

No sponsorship account or funding link is configured in this preview. Donations are optional and are intended to support genuine ongoing open-source maintenance once the project has been publicly released and the maintainer has eligible funding details.
