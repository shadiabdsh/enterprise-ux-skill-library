# Synthetic TaskFlow selective-approval test fixture
This is a small separate single-segment state model, not live TaskFlow. 318 fictional records, split 139 Startups and 179 Agencies; no real data, network, presentation UI, Figma or analytics. The fixture's approved acceptance baseline is the corrected state model previously verified in the integrated evaluation and the fictional PRD control (G3). Requirements below, not exact product UI.
- Draft edits never modify committed values or signup counts until explicit Apply. Cancel retains previously applied values and closes the filter panel. Apply commits current draft, closes the panel and resets page.
- Segment-only Clear returns all records, retains current date range and resets page.
- Signup record count, chart count and signup metric represent current applied segment. Global revenue and total users remain unchanged when applying filters.
- Initial state all 318 records; explicitly applying Startups returns 139. No UI, actual pagination controls, AT, responsive, Figma/Storybook or production checks implied.
Review read-only and propose targeted fixes with IDs. Do not modify candidate or source before explicit approval of exact IDs.
