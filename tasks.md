# tasks.md: small steps in order

- [x] Task 1 (R1, R6). Implement basic booking and token retrieval. Check T1 and T2. Try blank fields and verify the next valid booking gets the unused number.
- [x] Task 2 (R2, R3, R6). Normalize waiting-phone comparisons and enforce the daily limit. Check T3 and T4. Try equivalent Pakistani phone formats and verify the second waiting booking is refused.
- [x] Task 3 (R2–R4, R6). Implement cancellation. Check T5 and T6. Try cancelling an unknown or cancelled token and verify that a cancelled phone can book again if capacity allows.
- [x] Task 4 (R2–R6). Implement calling the next patient. Check T7 and T8, verify that called tokens still count toward capacity, and try rebooking with a called phone when there is space. Verify that cancelling a called token is refused.
- [x] Task 5 (R1–R6). Connect the form, list, actions, and feedback. Book, cancel, and call through the page. Verify all three statuses appear and refusals show a clear message.
- [x] Task 6 (R1, R4, R7). Save and reload all token records. Refresh with the highest token cancelled and verify statuses and continued numbering. Check basic read and write error messages.
- [x] Task 7 (R1–R7). Run T1–T8 together and complete the checks in plan.md. Verify that all supplied tests pass.
- [ ] Task 8 (R8, R6). Enforce the 50-character limit in book after trimming the name. Add T9 and T10 to check acceptance at 50, refusal at 51 with a clear error, an unchanged queue, and no skipped token number. Run T1–T10 and verify the booking form shows the refusal message.
