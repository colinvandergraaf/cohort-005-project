# Coding standards

## Fail with a thrown response, not a return value

A loader or an action that cannot continue throws. It does not return an
error shape for the component to unpack.

```ts
if (!course) throw data("Course not found", { status: 404 });
```

The route then has one success path. A returned error shape gives every
component a second path to forget about.

The one exception is a mistake the user can fix on the same form: a rating
out of range, an empty title. Return that message to the form
(`{ ok: false, error: "Please choose a rating from 1 to 5." }`) so it shows
beside the field. Anything else throws.

## A module lets an error it cannot handle propagate

A module returns `null` for "not found" and throws for everything else. It
does not wrap a query in `try`/`catch`, log the error and return `null`: a
broken query then looks exactly like a missing row, and the route renders an
empty state instead of its error boundary. The caller decides what to log;
lint refuses `console` in `app/modules/`.

## Parse untrusted input with a schema, at the edge

Form data, search parameters and request bodies get a zod schema before the
values reach any query. Parse once, at the boundary; after that the value has
a type and you do not check it again. Coerce numbers through the schema, not
`Number()`: `Number("")` is `0`, and an empty `lessonId` once opened lesson 0
for every learner. Lint (`input/no-number-coercion`) refuses `Number()` on
route parameters, form data and search parameters.

## Check permission in the action, not only the loader

A loader guard does not protect an action. They are separate requests. For a
week anybody who was signed in could approve a refund by posting to
`/admin/refunds`.

## A route does not query data a module owns

Once a module owns a feature's data, the route asks the module for it and
does not import `~/db` or `drizzle-orm` itself. The instructor analytics
route gets everything from `instructorAnalytics`. A query in the loader
splits the feature's rules across two files, and the module's tests stop
covering what the page shows. `npm run lint:boundaries` enforces this for the
instructor analytics route only; apply it to every other module by hand. See
[app/modules/README.md](./app/modules/README.md).

## A module takes its database as an argument

A module's functions receive the `db` (`createCoursePermissions(db)`), so its
tests run against `createTestDb()`. A module that imports the app's database
directly cannot be tested, and its mutants all survive.

## Moved code meets the standards

Code moved or split into a new file is new code. It meets every rule here and
every lint rule, whatever the file it came from got away with. Moving is the
cheapest moment to fix it: the diff already touches every line.

## Arrange tests through the module under test

Test setup calls the module's own functions. When the function you need does
not exist, add it to the module rather than inserting rows directly, so a
change to how the module stores its data leaves its tests alone.

## Keep files under 5000 tokens

Keep every file under 5000 tokens. The pre-commit hook enforces it on every
file a commit touches, so a split the token check forced is in scope for any
ticket. Review it by confirming no behaviour changed, not as scope creep.

## Wrap related writes in a transaction

Two writes that must both land, or neither, go in a transaction. If the second
one fails and the first stayed, you have invented a state nothing knows how to
read. (The refund bug: the refund was approved, the enrollment was never
ended, and the learner kept the course.)

An insert-or-update is one statement, `onConflictDoUpdate` on the unique key,
not a select followed by an insert or an update. Two requests that both read
"no row" both insert, and the second one fails.

## Do not read from the database in a loop

One query per item is N+1 queries. Use a join, or one query with an `IN`. The
notes loader ran one query per lesson, forty lessons per course.

## Paginate anything that can grow

A query with no limit is fine on a seeded database and fatal on a real one.
If the row count is a function of how long the product has been alive, add a
limit. The instructor's students page timed out on the first big course.

## Soft-delete anything a person can point at

If another row references it, or a person has a link to it, do not delete it.
Mark it deleted and filter it out on read. Deleting a lesson used to take the
learners' notes and bookmarks with it.

## Enumerations live in the schema file

A status string that the code compares against is an enum in `app/db/schema.ts`,
not a literal repeated in six places. Refund status was `"pending"` in four
files and `"Pending"` in one.

## Inject the clock

A function that calls `Date.now()` cannot be tested at a fixed moment. Take
the time as an argument. The refund window tests failed every night at
midnight until we did this.

## Keep secrets on the server

Anything the browser can read is public. A secret is read only in a
`.server` file.

## Do not put a side effect in the render path

Rendering is for working out what the output is, not for doing something.
Anything that touches the outside world belongs in an effect or an action.

## Key a controlled field by the record it edits

A form field that holds a draft is keyed by the record it edits
(`<NotesForm key={lesson.id} />`), so moving to another record resets it.
React Router keeps the component mounted between two lessons, and without the
key lesson A's unsaved draft was saved as lesson B's note.

## The client and the server normalize with one function

When the server trims, caps or otherwise normalizes a value before saving it,
the client compares against the same function's output to decide whether
there are unsaved changes. Two copies drift, and "Unsaved changes" never
clears after a save that trimmed a trailing space.

## Render Markdown by who wrote it

`renderMarkdown` lets raw HTML through, and is only for Markdown an
instructor wrote (lessons, sales copy). Markdown a student wrote goes through
`renderComment`, which escapes it. The lint rule `react/no-danger` needs a
disable comment for every `dangerouslySetInnerHTML`: that comment names whose
Markdown it is.

## Derive, do not store

If a value can be worked out from another value you already hold, work it out.
Storing it gives you two things that must agree, and one day they will not.

```ts
// Bad
const [items, setItems] = useState(rows);
const [count, setCount] = useState(rows.length);

// Good
const [items, setItems] = useState(rows);
const count = items.length;
```

## A comment explains why

Name and extract until a comment is unnecessary. A comment earns its place
only for a _why_ the code cannot express: a constraint, a decision, a link to
the ADR behind it. A comment that restates _what_ the code does goes stale the
first time the code changes.

A change that contradicts a why-comment deletes the comment and says so in the
pull request, so the decision gets reversed in the open rather than by
accident. A product decision belongs in an ADR, not a comment.
