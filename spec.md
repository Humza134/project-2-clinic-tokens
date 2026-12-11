# spec.md: WHAT we are building

## Goal
Help small-clinic staff manage a one-day patient queue so patients know whose turn is next.

## Features
- Book a token using a patient's name and phone number.
- Cancel a waiting token or call the next waiting patient.
- Display every token with its status (waiting, called, or cancelled).
- Keep the queue across page refreshes.

## Rules
- R1. Require a nonblank name and phone number. Start at token 1 and increment by 1 for each successful booking.
- R2. Normalize phone numbers before checking for a duplicate waiting token. Equivalent Pakistani formats such as 0300-1234567, 03001234567, and +92 300 1234567 count as the same number. Keep validation simple enough to accept the fictional phone values in the supplied tests. Allow rebooking after the previous token is called or cancelled, subject to capacity.
- R3. The daily limit is 20 tokens across waiting and called statuses. Cancelled tokens free capacity.
- R4. Cancel only waiting tokens. Keep cancelled records visible and never reuse their numbers.
- R5. Call the lowest-numbered waiting token and mark it called.
- R6. Show a clear message for refused actions or an empty queue. Leave the queue and numbering unchanged.
- R7. Save all token records in localStorage and reload them on refresh. Show a basic error message if saving or loading fails.
- R8. A patient's name must not exceed 50 characters after trimming leading and trailing whitespace. Exactly 50 characters are allowed. Refuse longer names with a clear error message, leaving the queue and next token number unchanged.

## Edge cases
- Refuse an empty or whitespace-only name or phone without consuming a token number (R1, R6).
- Accept a name of exactly 50 characters after trimming when the booking meets the other rules. Refuse a name of 51 characters after trimming. The next valid booking receives the unused number (R6, R8).
- Refuse a differently formatted version of a phone that already has a waiting token (R2, R6).
- Refuse bookings at capacity. After cancelling a waiting token, assign the next unused number (R1, R3, R4, R6).
- Refuse cancellation of an unknown, called, or already cancelled token (R4, R6).
- Skip cancelled and called tokens when calling the next patient. Show an empty-queue message if no tokens are waiting (R5, R6).
- Restore every status on refresh and continue from the highest saved token number plus one, even when the highest token was cancelled (R1, R4, R7).

## Not included
- Login, SMS, manual reset, automatic new-day reset, and advanced storage recovery.
- Starting a new queue is outside this one-day app's scope.

## Change log
- Version 1. Initial specification with agreed phone matching, edge cases, one-day scope, and basic storage error messages.
- Version 2. Added R8 to limit trimmed patient names to 50 characters and preserve the queue and numbering when a longer name is refused.
