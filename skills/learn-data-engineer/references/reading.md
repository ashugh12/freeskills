# Data engineer: reading

## What to read in the documentation

### PostgreSQL, for SQL
- Joins (https://www.postgresql.org/docs/current/tutorial-join.html): Two tables together
- Aggregate functions (https://www.postgresql.org/docs/current/tutorial-agg.html): One number from many rows
- Window functions (https://www.postgresql.org/docs/current/tutorial-window.html): A favourite in interviews
- Skip for now: Table inheritance

### dbt
- What is a dbt project? (https://docs.getdbt.com/docs/build/projects): Folders and files
- Data tests (https://docs.getdbt.com/docs/build/data-tests): Rules your data must follow
- Incremental models (https://docs.getdbt.com/docs/build/incremental-models): Only the new rows
- Idempotence (https://docs.getdbt.com/best-practices/idempotence): Safe to run twice
- Skip for now: The paid platform

### Apache Airflow
- Your first workflow (https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html): Steps and arrows
- The TaskFlow API (https://airflow.apache.org/docs/apache-airflow/stable/tutorial/taskflow.html): The modern way to write it
- A simple data pipeline (https://airflow.apache.org/docs/apache-airflow/stable/tutorial/pipeline.html): From file to table
- Best practices (https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html): What goes wrong at night
- Skip for now: Writing your own operators

### DuckDB
- Reading CSV and Parquet files: Ask questions of a file directly
- The Python page: Use it in a notebook
- Skip for now: Extensions
