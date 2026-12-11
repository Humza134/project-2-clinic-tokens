# plan.md: HOW we will build it

## Files
- index.html holds the booking form, token list, action controls, and feedback. Load logic.js and ui.js in that order using regular script tags.
- logic.js implements the queue rules independently of the page and localStorage.
- ui.js handles events, renders the queue and messages, and reads and writes localStorage.
- tests.html runs tests.js with test-tool.js. Preserve the supplied test runner and T1–T8.
- Use plain HTML, CSS, and JavaScript with no installs or build step.

## Data
Save the full list as JSON in localStorage. Each record contains a numeric token, a name, a phone, and a status of waiting, called, or cancelled. Normalize phones for duplicate comparison. Include called and cancelled records in storage so their statuses and token numbers survive refresh. Derive the next token from the highest saved token number, or start at 1 for a new list (R1, R2, R4, R7).

## Functions
- createClinic accepts optional saved tokens and a limit that defaults to 20 (R1, R3, R7).
- book checks required fields, compares normalized phones for waiting records, checks capacity, and issues the next number when accepted (R1–R3, R6).
- In book, trim the name before checking its length. Accept exactly 50 characters when the other booking checks pass. For a longer name, return a clear error before adding a record or advancing the token number. The UI displays the refusal through its existing feedback and saves only accepted changes (R6–R8).
- cancel marks a waiting token cancelled, preserving its record and number (R3, R4, R6).
- callNext marks the lowest waiting token called or returns an empty-queue message (R5, R6).
- getTokens supplies the full list for display and saving (R4, R7).
- The UI shows refusal messages, saves after accepted changes, loads saved records on startup, and reports load or save errors (R6, R7).

## How we will test
- Run T1–T8 in tests.html and keep the original tests intact.
- Add T9 for a fictional name with 50 characters plus surrounding whitespace. Verify that it books successfully and the saved name is trimmed. Add T10 for a name with 51 characters after trimming. Verify a clear length error, an unchanged queue, and the next valid booking receiving the unused number (R8).
- Use fictional names and phones to check blank fields, equivalent Pakistani phone formats, and rebooking after a call or cancellation when capacity allows.
- Check that called tokens count toward capacity, cancelled tokens free a slot, and invalid cancellation and an empty call leave the queue unchanged.
- In the page, book three tokens, cancel token 3, call token 1, and refresh. Verify that tokens 1, 2, and 3 retain their statuses and the next booking gets token 4.
- In a disposable test session, simulate a storage read and write failure and verify that each displays a clear message.
