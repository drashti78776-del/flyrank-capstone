# AI Workflow Analysis: Vague vs. Precise Prompting

This document compares the quality, robustness, and development efficiency of the user profile settings form built across two distinct AI prompting paradigms on the `round-one` and `round-two` branches.

---

## Comparative Matrix

| Category | Round One (Vague Prompt) | Round Two (Precise Prompt) |
| :--- | :--- | :--- |
| **Correctness** | Basic submission-only validation. No state persistence. | Interactive validation (blur/change), robust regex, `localStorage` persistence. |
| **Accessibility (A11y)** | Generic HTML tags, no ARIA attributes, missing focus control. | Full WAI-ARIA compliance, auto-focus on first error, screen-reader support. |
| **Edge Cases** | Name allowed symbols/numbers; bio unlimited; username allowed spaces. | Strict character lengths, character counter (warning states), alphanumeric usernames. |
| **Review & Test Effort** | High manual refactoring required. Zero automated tests generated. | Production-ready out of the box. 8 unit tests generated and fully passing. |

---

## Detailed Findings

### 1. Correctness & State Management
* **Round One** was highly simplistic. It only validated inputs on form submission. If a user corrected an invalid input, the error text remained visible until they pressed the submit button again, leading to a frustrating UX. There was no state persistence, so refreshing the page wiped all user data.
* **Round Two** implemented professional state management. Validation is executed on `blur`, and subsequently on `change` only for fields that have been touched. It integrates state loading and saving from `localStorage` with error handling, ensuring users do not lose their inputs.

### 2. Accessibility (WAI-ARIA)
* **Round One** lacked any accessibility considerations, which is a major compliance risk.
* **Round Two** built-in accessibility from the start. Form inputs contain `aria-invalid` and `aria-describedby` tags mapped to dynamic error message IDs. Focus management was actively handled: when form validation fails on submit, the focus is programmatically shifted to the first input containing an error. When submission succeeds, focus is shifted to the success alert banner (`role="alert"`, `aria-live="polite"`).

### 3. Edge Cases & Validation Rigor
* **Round One** accepted numeric/symbolic characters in names (e.g., `"Jane123!"`) and allowed spaces in usernames. The Bio field had no length limit, risking database buffer overflows or visual layout breaks.
* **Round Two** enforced strict input sanitization: Full Name is validated with `/^[a-zA-Z\s]+$/`, and Username is restricted to `/^[a-zA-Z0-9]+$/` (alphanumeric only) with a 3-character minimum. The Bio field has a strict 200-character boundary, complete with a live counter that adds warning classes as the text size approaches the threshold.

### 4. Review and Test Effort
* **Round One** took seconds to generate, but converting it to production-quality code would take hours of manual coding, writing tests from scratch, and troubleshooting styling issues.
* **Round Two** utilized Planning Mode to define components, CSS, and unit tests simultaneously. It generated a suite of **8 robust Vitest tests** covering all validation states, theme application, loader disabling, and success alerts. All tests passed on the first run with zero developer modifications required.

---

## AI Mistakes Caught

During the review of the code generated in **Round One (Vague Prompt)**, we caught several critical mistakes:
1. **Invalid Input Validation Logic:** The AI failed to implement proper regular expression sanitization for text inputs. It allowed names to contain numbers and symbols (e.g., `"Jane123!"`) and allowed usernames to contain spaces (e.g., `"jane doe"`), which would violate standard database constraints.
2. **Broken Validation UX Flow:** The validation check was set to trigger only on form submission, but the error state was never updated as the user corrected their inputs. Once an error was displayed, it remained on the screen even after the user resolved the issue, until they clicked submit again.
3. **Unbounded Data Input:** The AI did not enforce a length limit or character constraint on the `bio` text area, which could lead to layout breakage or database insertion failures.

---

## Key Takeaway
Providing a precise prompt with file references, clear constraints, visual/aesthetics instructions, and a test-driven verification step yields code that is production-ready, highly accessible, and fully verified. Vague prompts require significant developer oversight, making them slower and more error-prone end-to-end.
