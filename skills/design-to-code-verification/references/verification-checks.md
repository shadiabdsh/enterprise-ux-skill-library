# Verification checks

Select relevant checks based on the actual scope, not a mandatory giant checklist.

## Visual and system fidelity
Compare semantic tokens, typography, color, spacing, density, layout, hierarchy, component types/variants, iconography and valid state combinations. Prefer approved semantic tokens and shared components over arbitrary hard-coded values. Confirm responsive variants and inspect rendered output rather than relying only on CSS or a screenshot. Distinguish visual differences that the design explicitly allows from drift.

## Interaction and enterprise behavior
Walk critical flows and state transitions: input, validation, busy, empty, success, partial success, failure, retry, cancellation, disabled, destructive confirmation, role restrictions and recovery where relevant. Check event and selection behavior, cross-component synchronization, persistence, data-scope semantics, navigation and feedback. Test only safe fixtures; don't trigger real destructive actions or invent backend behavior from the UI.

## Accessibility
Apply the agreed accessibility standard and assess in-scope success criteria. Check keyboard order, visible focus, accessible names and roles, form labels, meaningful feedback, contrast in actual states, target size and reflow. Use automated checks as supporting evidence, not comprehensive assurance. Report browser, device/assistive technology and method actually used. If no manual or assistive-technology tests occurred, say so.

## Responsive layout
Test expected breakpoints and between them; check narrow/mobile, tablet and wide layouts as relevant. Inspect long text, dense data, overflow, sticky elements, navigation, content order, touch controls, zoom and orientation. A desktop resize is not the same as a real mobile-device or screen-reader test. Keep viewport and state in each reproduction.

## Severity
- Critical: prevents a core task, exposes private data, or involves irreversible unsafe behavior.
- High: blocks an important task or causes a material accessibility or interaction failure.
- Medium: impairs efficiency, consistency or comprehension, with a workable alternative.
- Low: minor visual/interaction drift or optional polish.
State the reasoning. Do not assign a critical severity to hypothetical harm without clear evidence.

## Regression verification
Repeat exact scenario before and after. Run relevant existing unit/integration/visual tests if authorized. Include failure states and adjacent components affected by the change. Report test commands/outcomes and missing checks; never infer coverage from a passing count.
