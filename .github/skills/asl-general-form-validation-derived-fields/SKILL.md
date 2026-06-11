---
name: asl-general-form-validation-derived-fields
description: Implement rule validation and derived-field linkage in AskLeave forms to ensure submitted data is accurate and controllable
---

# Form Validation and Derived-Field Linkage Skill

## Rules
- Define a TypeScript interface for the form model first.
- Guard required fields and business constraints twice: form rules plus button disabling.
- Automatically calculate and write back derived fields to avoid manual input errors.
- Business exceptions such as exceeding quota must be explicitly prompted.

## Workflow
1. Define form types and default values.
2. Use Form.useWatch to watch key fields.
3. Trigger derived calculations when dates or modes change.
4. Write derived values back to controlled fields.
5. Control submit button state based on validation results.

## Reference Cases
- src/pages/EmployeeLeavePage.tsx: calculateWorkdayDuration, dateRange + durationMode linkage, and annualInsufficient prompts.

## Validation Checklist
- [ ] Are form field types complete?
- [ ] Are NaN or empty-value submissions avoided?
- [ ] Are invalid business submissions blocked?
- [ ] Are error prompts clear?
- [ ] Are create and edit rules consistent?
