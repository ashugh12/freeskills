# SQL and databases

## SELECT

Which columns you want to see.

- Question: Why avoid SELECT * in real programs?
- Answer: You carry data that you do not need, and the program can break when a column is added or moved.

## WHERE

Keeps only the rows that fit.

- Question: Why does WHERE city = NULL find nothing?
- Answer: NULL means unknown, and unknown equals nothing. Write WHERE city IS NULL.

## ORDER BY

Sorts the result.

- Question: In which order do rows come without it?
- Answer: In no promised order. It may look sorted today and change tomorrow.

## LIMIT and OFFSET

Only some rows, and skip the first ones.

- Question: Why is page 10,000 slow with OFFSET?
- Answer: The database still walks past all skipped rows. Better: remember the last one you saw and ask for those after it.

## DISTINCT

Removes rows that are the same.

- Question: When is it a warning sign?
- Answer: When it hides a wrong join that made the rows double. Repair the join instead.

## GROUP BY

One row for each group.

- Question: Which columns may stand in SELECT?
- Answer: Those you group by, and sums such as COUNT or AVG. Others have no single value in the group.

## HAVING

Filters groups, after counting.

- Question: What is the difference to WHERE?
- Answer: WHERE filters rows before they are grouped. HAVING filters the groups after that.

## COUNT, SUM, AVG

One number from many rows.

- Question: Is COUNT(*) the same as COUNT(email)?
- Answer: No. COUNT(*) counts all rows. COUNT(email) leaves out rows where the email is NULL.

## INNER JOIN

Only rows that have a partner in both tables.

- Question: Why did some customers vanish from your report?
- Answer: They have no orders, so they have no partner. Use a LEFT JOIN to keep them.

## LEFT JOIN

All rows from the left, with a partner if there is one.

- Question: How do you find customers without any order?
- Answer: LEFT JOIN the orders, then keep the rows WHERE orders.id IS NULL.

## CASE WHEN

If and else inside a query.

- Question: Count paid and unpaid orders in one row.
- Answer: SUM(CASE WHEN paid THEN 1 ELSE 0 END), and the same the other way round.

## CTE

A named step, written with WITH.

- Question: Why use one?
- Answer: A long query becomes steps that can be read from top to bottom. It can also call itself, for trees such as managers and teams.

## Window function

Counts over neighbours and keeps every row.

- Question: Find the second highest salary in each department.
- Answer: DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC), then keep rank 2. DENSE_RANK treats equal salaries fairly.

## Primary key

The value that names exactly one row.

- Question: Number or UUID?
- Answer: Numbers are small and sorted. UUIDs can be made anywhere and do not give away how many rows you have.

## Foreign key

A value that must exist in another table.

- Question: What does it protect you from?
- Answer: Orders that belong to a customer who does not exist.

## Index

A sorted list that leads to the rows.

- Question: There is an index on email. Why does LOWER(email) not use it?
- Answer: The index holds the email as it was written. Make an index on LOWER(email), or store it in small letters.

## EXPLAIN

Shows how the database will work.

- Question: Your query is slow. What do you do first?
- Answer: Run EXPLAIN and look for a scan through a whole large table. Then change one thing and measure again.

## Transaction

All of it happens, or none of it.

- Question: Move money between two accounts. What could go wrong?
- Answer: The first change is saved and the second is not. Put both between BEGIN and COMMIT.

## Isolation

What two transactions see of each other.

- Question: Two people buy the last ticket. How do you stop it?
- Answer: Lock the row with SELECT ... FOR UPDATE, or update only WHERE tickets > 0 and check that one row changed.

## Normal forms

Each fact is stored in one place.

- Question: When would you break that rule?
- Answer: When reading must be very quick and you accept the work of keeping two copies equal.

## Practice

Type every query yourself. Reading SQL feels easy and teaches little.

1. Do all SQLBolt lessons in the browser.
2. Then the joins and the window functions in PostgreSQL Exercises.
3. Take a table of your own, such as your expenses, and ask it ten questions.
4. For each answer, guess the number first. A surprise is often a wrong join.

## Sources

- SQLBolt, SQLBolt: Short lessons that run in your browser. https://sqlbolt.com/
- PostgreSQL exercises, Alisdair Owens: One small club, many questions, from easy to hard. https://pgexercises.com/
- Use the index, Luke, Markus Winand: Why queries are slow, for developers. https://use-the-index-luke.com/
