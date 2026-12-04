# ApplyStack: Job Application Tracker

A mobile app for keeping track of the jobs you've applied to, from first application to interview, offer or rejection. Built with Expo and React Native for **CPRG303 Assignment 3** at SAIT.

## What it does

- **Add, edit and delete** job applications (delete asks you to confirm first)
- **Validated form** with a clear message under each field that has a problem
- **Smart fields:** the interview date only appears for *Interview*, and the offer amount only for *Offer*
- **Saved on your phone**, so your list is still there after you close and reopen the app
- **Newest first** list with colour-coded statuses, a filter row, and summary counts
- **Friendly empty states** for a first launch and for a filter with no matches
- **Keyboard-friendly** form that scrolls to the first error

## Built with

| What | Why |
|---|---|
| [Expo](https://expo.dev) + React Native | Runs on Android and iOS from one codebase |
| TypeScript (strict) | Catches mistakes before the app runs |
| Expo Router | File-based navigation between the list and the form |
| React Hook Form | Form state and error handling |
| Zod + @hookform/resolvers | One schema describes every validation rule |
| AsyncStorage | Local storage on the device |

## Getting started

**You'll need:** [Node.js](https://nodejs.org) (LTS), and either the **Expo Go** app on your phone or an Android emulator.

```bash
# 1. Clone the repo
git clone [your-repo-url]
cd [repo-folder-name]

# 2. Install dependencies
npm install

# 3. Start the app
npx expo start
```

Then scan the QR code with Expo Go, or press `a` to open the Android emulator.

If something looks stale, restart with a clean cache: `npx expo start -c`

## Validation rules

The whole form is validated by one Zod schema in `src/schemas/applicationSchema.ts`.

**Required:** company, job title, location, date applied (`YYYY-MM-DD`).
**Optional:** salary range, contact email, notes (max 500 characters).

**Rules that compare fields:**

1. Date applied can't be in the future.
2. Maximum salary must be at least the minimum salary.
3. Status *Interview* requires an interview date.
4. The interview date can't be before the date applied.
5. Status *Offer* requires an offer amount (whole number).
6. The offer amount must be empty unless the status is *Offer*.

## Project structure

```
src/
├── app/            Screens and navigation (index = list, form = add/edit)
├── components/     Reusable UI: cards, badges, filter bar, form fields
├── constants/      Statuses, colours, theme, form defaults
├── context/        Shared application state (ApplicationsProvider)
├── schemas/        Zod validation schema
├── storage/        Reading and writing AsyncStorage
├── types/          TypeScript types
└── utils/          Date helpers, sorting, filtering, delete confirmation
```

## How the data is saved

Applications are stored as JSON in AsyncStorage under one key. On launch the app loads them; every change saves the list again. On a first launch there's nothing stored yet, so the app starts with an empty list instead of crashing. Stored data is checked when it's loaded, so a corrupted entry is skipped rather than breaking the app.

## Testing

Tested on: [Android emulator (Pixel ___, Android ___) / Android phone / iPhone].
[If you didn't test on iOS, say so honestly here.]

Type check: `npx tsc --noEmit`

## Known limitations

- [e.g. Data lives only on the device, with no sync or backup]
- [e.g. Dates are typed as text in `YYYY-MM-DD` format]
- [Add anything else you'd improve with more time]

## Author

**[Tejanpreet Singh Dherdi]**: [Software development], CPRG303, 


*Individual assignment, submitted [4th december 2027 ].*
