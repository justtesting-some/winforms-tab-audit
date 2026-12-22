# Testing notes

Run `node --test tests/audit.test.cjs` from the repository root.

The fixtures model typical designer-generated patterns and intentional anomalies:
- explicit TabIndex values in nested containers;
- a duplicate index;
- an omitted index;
- disabled, invisible and non-tabbable controls;
- AddRange, comments and string literals.

No actual Windows Forms application is compiled or run by these tests. Before claiming runtime compatibility, test a Windows desktop project with nested panels, group boxes and tab pages; exercise Tab and Shift+Tab; compare actual focus order; and verify every suggested edit manually.

The Spanish version was opened and used with the built-in example by the project collaborator in a desktop browser. The English version's analyzer is covered by the Node tests; its rendering and controls still need real-browser review.
