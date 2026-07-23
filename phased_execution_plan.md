# Phased Execution Plan: TaxClarity (Indian Income Tax Calculator FY 2025-26)

This document outlines the step-by-step implementation plan for TaxClarity, a single-page React app using Vite and Tailwind CSS. The plan is divided into 9 manageable phases. After each phase, the application is in a stable, runnable state that can be launched and verified.

---

## Phase 1: Environment Setup & Navigation Core (Runnable)
* **Goal**: Establish the React/Vite environment, configure styling, and implement the basic step-based routing logic with the outer app shell.
* **Tasks**:
  1. Initialize the React app using Vite and install the specified dependencies: React 18.3.1, Vite 6.0.5, Tailwind CSS 3.4.17, Autoprefixer, and PostCSS.
  2. Create configuration files: `package.json`, `vite.config.js` (enabling `allowedHosts`), `tailwind.config.js`, and `postcss.config.js`.
  3. Create `index.html` referencing the Inter font and setting up the SEO meta descriptions and title.
  4. Write `src/index.css` defining the Tailwind directives, base body transitions, focus rings, and custom CSS animations (`card-enter` and `reveal`).
  5. Setup the global state structure (`INITIAL_STATE` and handlers) in `src/App.jsx`.
  6. Create `src/components/StepWrapper.jsx` and `src/components/ProgressBar.jsx` to render the persistent sticky navbar (with logo, back pill, and progress dots) and basic layout footer.
  7. Implement placeholder components for `S01_Landing.jsx`, `S02_FinancialYear.jsx`, and `S03_AgeGroup.jsx` using basic buttons to verify step transitions.
* **Runnable State**:
  * You can run `npm run dev` to load the application.
  * You will see the styled landing page. Clicking "Start calculation" navigates to the Financial Year screen, then to the Age Group screen, and the Back button returns you to the previous screens. The progress bar updates.

---

## Phase 2: Core Tax Engine, Constants & Utilities (Runnable)
* **Goal**: Set up the mathematical foundation of the application by implementing the tax slab data and computation algorithms.
* **Tasks**:
  1. Create `src/constants.js` with all FY 2025-26 tax parameters (standard deductions, 80C/80D/80CCD1B/24(b) limits, slab rates for new regime, and age-based slabs for the old regime).
  2. Create `src/utils.js` containing formatters: `fmt()` (Indian rupee format), `fmtNum()`, `toNum()`, and helper deduction sum formulas.
  3. Create `src/taxEngine.js` containing calculations:
     * `applySlabs()` (progressive taxation over arrays of slab thresholds).
     * `calculateHRAExemption()` (compares HRA received, 40%/50% basic pay, and rent paid minus 10% basic pay).
     * `calculateNewRegimeTax()` (computes standard deduction, employer NPS, slabs, 87A rebate, and marginal relief).
     * `calculateOldRegimeTax()` (applies all eligible deductions and computes age-specific slab rates and 87A rebate).
     * `computeTax()` (aggregates regime comparisons and evaluates TDS position).
  4. Temporarily expose a diagnostic panel in the UI to dump computed outputs for a pre-loaded state.
* **Runnable State**:
  * The application remains runnable. Navigating to the Age Group screen will display a raw printout of the tax calculations for various mock scenarios (e.g., standard ₹10L or ₹12.75L salaries) in the browser console or on screen to verify engine correctness.

---

## Phase 3: Salary Details & Live Preview Panel (Runnable)
* **Goal**: Add the primary income inputs and the desktop-only live preview side panel.
* **Tasks**:
  1. Create helper input controls:
     * `NumberInput.jsx` with Indian format text masking, inline hints, and green success border validation.
     * `FrequencyInput.jsx` with a Monthly/Annual toggle, storing annual values in the parent state while displaying values based on the toggle.
     * `ConfusedLink.jsx` for triggerable inline help links.
  2. Implement `S04_SalaryDetails.jsx` step:
     * Dual fields for take-home monthly salary and basic pay monthly salary.
     * Toggle for annual bonus (shows additional sub-inputs when enabled).
     * Surcharge warning if income > ₹50L, and basic vs take-home check warning.
  3. Create `TaxPreviewPanel.jsx` to render in the right column of `StepWrapper`.
     * Live display of Section A (Income breakdown) and standard deductions.
     * Real-time calculation showing "Estimated Tax Payable" and savings comparison when gross income is entered.
* **Runnable State**:
  * The app is runnable. Starting the calculation and reaching Step 3 allows you to enter your monthly salary and bonus. The right side of the screen updates dynamically, showing your annual gross income and standard deductions under the default regime.

---

## Phase 4: Allowances & Housing Inputs (Runnable)
* **Goal**: Expand the wizard to capture company allowances (HRA, professional tax, employer NPS) and rent details.
* **Tasks**:
  1. Implement `S05_SalaryComponents.jsx` step:
     * Checkbox cards for HRA, Professional Tax, and Employer NPS.
     * Secondary inputs nested under checked items (HRA monthly amount, Professional Tax per-period, Employer NPS contribution).
  2. Implement `S07_PaysRent.jsx` step:
     * Yes/No selector. If "No", the app skips the next step and goes directly to investments.
  3. Implement `S08_RentDetails.jsx` step:
     * Fields for monthly rent paid, city type (metro vs non-metro to apply the 50% vs 40% rule), and confirming if HRA is present in their salary slip.
  4. Connect inputs to the tax engine. Ensure `TaxPreviewPanel` displays these deductions (Section B) and updates the live tax calculation.
* **Runnable State**:
  * The app is runnable. You can declare HRA allowances, professional tax, and rent. The right column live estimate reflects these entries (exempting HRA under the old regime, capping professional tax, and subtracting employer NPS).

---

## Phase 5: Investments & Insurance Deductions (Runnable)
* **Goal**: Implement Section 80C, 80D (health insurance), and Section 24(b) (home loans) investment screens.
* **Tasks**:
  1. Implement `S09_TaxSavingInvestments.jsx` step:
     * Checklist for 7 Section 80C options (EPF, PPF, ELSS, LIC, etc.).
     * Multi-unit inputs (period toggles) for each selected item.
     * Real-time progress bar tracking the ₹1,50,000 deduction cap.
     * Integrated sub-section for personal NPS contributions (capped at ₹50,000).
  2. Implement `S10_HealthInsurance.jsx` step:
     * Implements two structured cards: Self/Spouse/Children and Parents.
     * Filled-button Yes/No toggles.
     * Parents card handles age group checks (above vs below 60) to adjust the ₹25k/₹50k caps.
  3. Implement `S11_HomeLoan.jsx` step:
     * Option checks for ownership (Individual, Joint, or Other).
     * If "Individual" or "Joint", captures annual interest (joint shows half-share helper tip). If "Other", shows non-deductible alert.
* **Runnable State**:
  * The app is runnable. The wizard now gathers all old-regime-related tax deductions. You can review your cumulative deductions live in the `TaxPreviewPanel` on the right side of the screen.

---

## Phase 6: TDS, Transition Animation & The Verdict (Runnable)
* **Goal**: Finalize inputs by capturing taxes already paid (TDS), and build the transition screen leading to the final recommendation.
* **Tasks**:
  1. Implement `S12_TDS.jsx` step:
     * Fields to enter employer TDS and FD interest TDS (if other income was declared).
     * A green call-to-action button: "Calculate My Tax →".
  2. Implement `S13_Calculating.jsx` step:
     * A center-aligned layout showing a spinning animation.
     * A sequential list of checklist items ("Adding up your income", "Comparing both regimes", etc.) that check off one-by-one over ~2.5 seconds before auto-advancing.
     * Implements ref controls to prevent duplicate triggers under React's StrictMode.
  3. Create `S14_Results.jsx` frame (without sub-breakdowns):
     * A two-column results view with action buttons: "Go back and edit" and "Start Over".
  4. Create `SectionA_Verdict.jsx` component:
     * Evaluates calculations to select one of 4 verdict templates: Zero tax, Close margin (< ₹5,000 difference), New regime wins, or Old regime wins.
     * Renders a primary colored card (Indigo for New regime, Emerald for Old regime) displaying the amount saved.
* **Runnable State**:
  * The core user flow is fully complete. You can go through all steps, view the loading screen, and reach the results page which shows which regime is recommended and how much money you save.

---

## Phase 7: Detailed Tax Breakdown & Slabs Comparison (Runnable)
* **Goal**: Implement detailed comparative tax tables and summaries to explain the verdict.
* **Tasks**:
  1. Implement `SectionB_TaxSummary.jsx` component:
     * Side-by-side comparison cards for the Old and New regimes (gross income, total deductions, tax payable).
     * Balance status indicating if the user has a refund due, tax payable, or if it is settled.
     * Surcharge warnings if applicable.
  2. Implement `SectionC_DetailedBreakdown.jsx` component:
     * A collapsible accordion.
     * Side-by-side rows detailing: Gross Income, Standard Deduction, each individual investment category (80C, 80D, HRA, etc.), Taxable Income, Rebates, and Cess.
     * Side-by-side progressive tax slab tables mapping how your income was taxed in each bracket.
* **Runnable State**:
  * The app is runnable. After completing the inputs, the results page now displays the verdict alongside detailed breakdown tables that match the rupee values shown in the live preview panel.

---

## Phase 8: Educational Explanations & Contextual Help (Runnable)
* **Goal**: Integrate user assistance features, including steps-specific FAQs and next steps/suggestions.
* **Tasks**:
  1. Implement `SectionD_Education.jsx` component:
     * Collapsible accordion showing a personalized ledger of how each of the user's declared inputs (e.g. rent, LIC, FD interest) was treated under tax laws.
  2. Implement `SectionE_NextSteps.jsx` component:
     * Renders conditional action cards based on input parameters (e.g. suggestions for optimizing NPS, warning about advance tax if FD interest is high, or suggesting switching regimes if difference is marginal).
     * Includes a tax consultation disclaimer.
  3. Implement `CommonQuestions.jsx` component:
     * An accordion list of common questions custom-tailored for each step (Step 3 to Step 12).
     * Connects step `ConfusedLink` references to trigger and scroll to the FAQ panel dynamically.
* **Runnable State**:
  * The app is feature-complete. Contextual help buttons on the form steps open relevant FAQs, and the results page provides personalized suggestions and tax rules explanation ledgers.

---

## Phase 9: QA Verification & Build Check (Final Runnable)
* **Goal**: Conduct rigorous testing against specifications, refine visual polish, and confirm the production build.
* **Tasks**:
  1. Run validation checks against all 19 test scenarios outlined in Section 16 of the PRD:
     * Income of ₹12.75L in the New regime results in exactly ₹0 tax.
     * Marginal relief applies at ₹12.01L in the New regime.
     * Slabs and exemptions for Senior Citizens and Super Seniors are correct.
     * Deductions cap correctly (e.g. 80C caps at ₹1.5L).
  2. Standardize focus states, outline rings, and button hover states using Tailwind classes.
  3. Perform a final test of mobile vs desktop layouts (specifically grid stack and sticky behaviors).
  4. Run `npm run build` to verify there are no compilation errors or bundler warnings.
* **Runnable State**:
  * The application is fully complete, visually polished, verified against tax rules, and ready to be deployed.
