export const TRACKS = [
  {
    id: "sql",
    name: "SQL",
    icon: "⬡",
    color: "#00E5A0",
    desc: "Advanced querying, optimization & warehouse patterns",
    days: [
      {
        day: 1, label: "SQL·01",
        title: "Advanced JOINs & Aggregations",
        tagline: "The foundation every DE interview tests first.",
        hours: "6–7 hrs",
        tips: [
          "Always clarify NULL behavior before writing JOINs in interviews.",
          "Mention DENSE_RANK proactively — gaps vs no-gaps trips up 60% of candidates.",
          "Running totals with ROWS UNBOUNDED PRECEDING is a must-know pattern.",
        ],
        topics: [
          {
            id: "joins", title: "Advanced JOIN Patterns", icon: "⟆",
            concepts: [
              "INNER / LEFT / RIGHT / FULL OUTER JOIN — know the NULL behavior cold",
              "SELF JOIN — employee-manager hierarchy, org trees",
              "CROSS JOIN — Cartesian products, date × store grids",
              "Non-equi JOIN — salary band mapping with BETWEEN",
              "Multi-condition JOIN — combine ON clauses precisely",
              "JOIN with subquery in ON clause",
            ],
            code: `-- Self Join: Employee–Manager Hierarchy
SELECT
  e.emp_id,
  e.name          AS employee,
  e.department,
  m.name          AS manager
FROM employees e
LEFT JOIN employees m
  ON e.manager_id = m.emp_id;

-- Non-equi JOIN: Salary band assignment
SELECT
  e.name,
  e.salary,
  b.band_name,
  b.bonus_pct
FROM employees e
JOIN salary_bands b
  ON e.salary BETWEEN b.min_salary AND b.max_salary;

-- CROSS JOIN: All date-store combinations
SELECT d.dt, s.store_id, s.store_name
FROM calendar d
CROSS JOIN stores s
WHERE d.dt BETWEEN '2024-01-01' AND '2024-12-31';`,
          },
          {
            id: "window", title: "Window Functions", icon: "◫",
            concepts: [
              "ROW_NUMBER() — unique sequential rank, no ties",
              "RANK() — gaps on ties | DENSE_RANK() — no gaps on ties",
              "LAG(col, n) / LEAD(col, n) — prior / next row values",
              "FIRST_VALUE() / LAST_VALUE() — frame boundary awareness",
              "SUM/AVG OVER (... ROWS UNBOUNDED PRECEDING) — running totals",
              "NTILE(n) — percentile bucketing",
              "PERCENT_RANK() / CUME_DIST() — relative rank distributions",
            ],
            code: `-- Rank + Running Total + Period Delta
SELECT
  name,
  dept,
  salary,
  RANK()       OVER (PARTITION BY dept ORDER BY salary DESC)  AS rnk,
  DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC)  AS dense_rnk,
  SUM(salary)  OVER (
    PARTITION BY dept
    ORDER BY salary
    ROWS UNBOUNDED PRECEDING
  )                                                           AS running_total,
  LAG(salary)  OVER (
    PARTITION BY dept ORDER BY hire_date
  )                                                           AS prev_salary,
  salary - LAG(salary) OVER (
    PARTITION BY dept ORDER BY hire_date
  )                                                           AS salary_delta
FROM employees;`,
          },
          {
            id: "groupby", title: "GROUP BY Extensions", icon: "⊞",
            concepts: [
              "GROUPING SETS — custom aggregation combinations",
              "ROLLUP — hierarchical subtotals + grand total",
              "CUBE — all dimension cross-combinations",
              "Conditional aggregation — CASE WHEN inside SUM/COUNT",
              "HAVING with subqueries",
              "FILTER clause — SQL standard alternative to CASE WHEN",
            ],
            code: `-- ROLLUP: Subtotals per region and country
SELECT region, country, SUM(revenue) AS total
FROM sales
GROUP BY ROLLUP(region, country);

-- Conditional Aggregation
SELECT
  dept,
  COUNT(*)                                      AS total_emp,
  COUNT(CASE WHEN salary > 100000 THEN 1 END)   AS senior_count,
  AVG(CASE WHEN yr = 2024 THEN bonus END)       AS avg_bonus_2024,
  SUM(salary) FILTER (WHERE active = TRUE)      AS active_payroll
FROM employees
GROUP BY dept;

-- GROUPING SETS: custom combinations
SELECT region, product, SUM(revenue)
FROM sales
GROUP BY GROUPING SETS (
  (region, product),
  (region),
  (product),
  ()
);`,
          },
        ],
        datasets: [
          "Northwind PostgreSQL — github.com/pthom/northwind_psql",
          "LeetCode Database Problems — leetcode.com/problemset/database",
          "Mode Analytics SQL Tutorial — mode.com/sql-tutorial",
          "W3Schools SQL Tryit Editor — w3schools.com/sql",
        ],
        interview_qs: [
          "Difference between RANK() and DENSE_RANK() — give a concrete example",
          "Find the 2nd highest salary in each department without LIMIT",
          "Write a 7-day rolling average of daily sales",
          "What happens with NULLs in LEFT JOIN vs INNER JOIN?",
          "When would you use ROLLUP vs GROUPING SETS?",
          "Rewrite a correlated subquery using a window function",
        ],
      },
      {
        day: 2, label: "SQL·02",
        title: "CTEs, Subqueries & Query Optimization",
        tagline: "Write queries senior engineers actually write.",
        hours: "6–7 hrs",
        tips: [
          "Always run EXPLAIN ANALYZE — never guess at performance.",
          "LATERAL JOIN is a senior-level power move — mention it confidently.",
          "CTEs can block optimizer in Postgres < v12 — know when to inline.",
        ],
        topics: [
          {
            id: "cte", title: "CTEs & Recursive CTEs", icon: "↺",
            concepts: [
              "WITH clause — readability + reusability across the query",
              "Multiple chained CTEs — each builds on the previous",
              "Recursive CTE — org charts, bill of materials, graph traversal",
              "CTE vs Subquery — when each actually wins on performance",
              "MATERIALIZED hint (PostgreSQL) — force CTE evaluation once",
              "Anchor member + recursive member structure",
            ],
            code: `-- Recursive CTE: Full org chart traversal
WITH RECURSIVE org AS (
  -- Anchor: CEO (no manager)
  SELECT emp_id, name, manager_id, 0 AS depth
  FROM employees
  WHERE manager_id IS NULL

  UNION ALL

  -- Recursive: every employee under their manager
  SELECT e.emp_id, e.name, e.manager_id, o.depth + 1
  FROM employees e
  JOIN org o ON e.manager_id = o.emp_id
)
SELECT REPEAT('  ', depth) || name AS org_tree, depth
FROM org
ORDER BY depth, name;

-- Multiple chained CTEs
WITH monthly_sales AS (
  SELECT DATE_TRUNC('month', sale_date) AS mo,
         SUM(amount)                    AS revenue
  FROM sales
  GROUP BY 1
),
ranked AS (
  SELECT *, RANK() OVER (ORDER BY revenue DESC) AS rnk
  FROM monthly_sales
)
SELECT * FROM ranked WHERE rnk <= 3;`,
          },
          {
            id: "optimization", title: "Query Optimization", icon: "⚡",
            concepts: [
              "EXPLAIN / EXPLAIN ANALYZE — read actual execution plans",
              "Seq Scan vs Index Scan vs Bitmap Scan — know when each fires",
              "B-tree, Hash, GIN, GiST index types and use cases",
              "Covering index with INCLUDE — avoid table heap lookups",
              "Partition pruning on large date-partitioned tables",
              "SARGability — avoid functions on indexed columns in WHERE",
              "Statistics & ANALYZE — keep planner estimates accurate",
            ],
            code: `-- Inspect the execution plan
EXPLAIN ANALYZE
SELECT o.order_id, c.name, o.total
FROM orders o
JOIN customers c ON o.customer_id = c.id
WHERE o.created_at > '2024-01-01'
  AND c.country = 'India';

-- Create covering index (no heap fetch needed)
CREATE INDEX idx_orders_cover
ON orders(customer_id, created_at)
INCLUDE (total, status);

-- BAD: non-SARGable — forces full table scan
WHERE YEAR(created_at) = 2024

-- GOOD: index-friendly date range
WHERE created_at >= '2024-01-01'
  AND created_at  < '2025-01-01';

-- Partial index for common filter
CREATE INDEX idx_active_orders
ON orders(customer_id, created_at)
WHERE status = 'active';`,
          },
          {
            id: "subqueries", title: "Subquery Patterns", icon: "⊂",
            concepts: [
              "Correlated vs non-correlated subqueries — execution difference",
              "EXISTS vs IN — EXISTS wins on large outer result sets",
              "Scalar subquery in SELECT clause",
              "LATERAL JOIN — row-by-row correlated subquery (PostgreSQL/BQ)",
              "Derived table in FROM clause",
              "Anti-join pattern: LEFT JOIN WHERE right.col IS NULL",
            ],
            code: `-- Correlated (readable but re-executes per outer row)
SELECT name, dept, salary
FROM employees e
WHERE salary = (
  SELECT MAX(salary)
  FROM employees
  WHERE dept = e.dept   -- correlated reference
);

-- Better: LATERAL JOIN (PostgreSQL / BigQuery)
SELECT d.dept_name, t.name, t.salary
FROM departments d
CROSS JOIN LATERAL (
  SELECT name, salary
  FROM employees
  WHERE dept_id = d.dept_id
  ORDER BY salary DESC
  LIMIT 1
) AS t;

-- Anti-join: customers with NO orders
SELECT c.* FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.customer_id IS NULL;`,
          },
        ],
        datasets: [
          "TPC-H Benchmark (10GB+) — tpc.org/tpch",
          "Stack Overflow Data Explorer — data.stackexchange.com",
          "pgexercises.com — interactive PostgreSQL challenges",
          "SQLZoo Advanced — sqlzoo.net",
        ],
        interview_qs: [
          "When would you use a CTE vs temp table vs subquery?",
          "What is a correlated subquery — rewrite it as a JOIN",
          "How do you debug a slow query — walk me through step by step",
          "What is a covering index and when does it eliminate table lookups?",
          "Write a recursive CTE to flatten a 5-level category tree",
          "Explain LATERAL JOIN and when it outperforms a subquery",
        ],
      },
      {
        day: 3, label: "SQL·03",
        title: "ETL Patterns & Data Warehouse Design",
        tagline: "The SQL that lives inside real production pipelines.",
        hours: "7–8 hrs",
        tips: [
          "SCD Type 2 is the #1 warehouse design question — know it cold.",
          "Always discuss idempotency + re-run safety in ETL design.",
          "Cohort retention is asked at every analytics-forward company.",
        ],
        topics: [
          {
            id: "scd", title: "Slowly Changing Dimensions", icon: "⏱",
            concepts: [
              "SCD Type 1 — Overwrite, no history kept",
              "SCD Type 2 — Full history with start/end dates + is_current flag",
              "SCD Type 3 — Store previous value in a separate column",
              "MERGE / UPSERT — atomic detect-and-apply changes",
              "Surrogate key vs natural key in dimensions",
              "Effective dating patterns: valid_from / valid_to",
            ],
            code: `-- SCD Type 2 with MERGE (Snowflake / BigQuery syntax)
MERGE INTO dim_customers AS tgt
USING stg_customers    AS src
  ON  tgt.customer_id = src.customer_id
  AND tgt.is_current  = TRUE

-- Existing record changed → expire it
WHEN MATCHED AND (
    tgt.address <> src.address
 OR tgt.email   <> src.email
) THEN UPDATE SET
    is_current = FALSE,
    end_date   = CURRENT_DATE

-- New record → insert current version
WHEN NOT MATCHED THEN INSERT (
  customer_id, address, email,
  start_date, end_date, is_current
) VALUES (
  src.customer_id, src.address, src.email,
  CURRENT_DATE, NULL, TRUE
);`,
          },
          {
            id: "dedup", title: "Deduplication & Data Quality", icon: "✦",
            concepts: [
              "ROW_NUMBER dedup — keep latest per natural key",
              "EXCEPT / MINUS — diff two result sets for change detection",
              "Data freshness check — staleness monitor query",
              "NULL audit — count nulls across every column",
              "Referential integrity validation query",
              "Outlier detection using STDDEV",
              "Idempotent INSERT — ON CONFLICT DO UPDATE",
            ],
            code: `-- Dedup: keep only latest record per customer
WITH ranked AS (
  SELECT *,
    ROW_NUMBER() OVER (
      PARTITION BY customer_id
      ORDER BY updated_at DESC
    ) AS rn
  FROM raw_customers
)
SELECT * FROM ranked WHERE rn = 1;

-- Data freshness monitor
SELECT
  MAX(created_at)                              AS latest_record,
  NOW() - MAX(created_at)                      AS lag_duration,
  CASE
    WHEN MAX(created_at) < NOW() - INTERVAL '2 hours'
    THEN 'STALE' ELSE 'FRESH'
  END                                          AS status
FROM fact_orders;

-- Idempotent load (safe to re-run)
INSERT INTO fact_orders (order_id, total, loaded_at)
SELECT order_id, total, NOW()
FROM stg_orders
ON CONFLICT (order_id)
DO UPDATE SET
  total     = EXCLUDED.total,
  loaded_at = NOW();`,
          },
          {
            id: "analytics", title: "Analytical Reporting Patterns", icon: "◈",
            concepts: [
              "Cohort retention — % of users returning each month",
              "Funnel analysis — drop-off at each conversion step",
              "Sessionization — group events by 30-min inactivity gap",
              "Day-over-Day / Week-over-Week % change with LAG",
              "Market basket / co-occurrence analysis",
              "LTV (Lifetime Value) calculation pattern",
            ],
            code: `-- Month-over-Month Cohort Retention
WITH cohorts AS (
  SELECT user_id,
    DATE_TRUNC('month', MIN(created_at)) AS cohort_mo
  FROM users
  GROUP BY user_id
),
activity AS (
  SELECT user_id,
    DATE_TRUNC('month', event_date) AS act_mo
  FROM events
)
SELECT
  c.cohort_mo,
  DATEDIFF('month', c.cohort_mo, a.act_mo) AS month_number,
  COUNT(DISTINCT a.user_id)                AS retained_users
FROM cohorts c
JOIN activity a USING (user_id)
GROUP BY 1, 2
ORDER BY 1, 2;

-- Week-over-Week Revenue % Change
SELECT
  week,
  revenue,
  LAG(revenue) OVER (ORDER BY week)            AS prev_week_rev,
  ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY week))
    / NULLIF(LAG(revenue) OVER (ORDER BY week), 0), 2) AS wow_pct
FROM weekly_revenue;`,
          },
        ],
        datasets: [
          "Kaggle E-Commerce UCI Dataset — kaggle.com",
          "Chicago Data Portal — data.cityofchicago.org",
          "NYC Taxi TLC Trip Records — nyc.gov/tlc",
          "AWS Open Data Registry — registry.opendata.aws",
        ],
        interview_qs: [
          "Design an SCD Type 2 pipeline from scratch — walk me through it",
          "How do you deduplicate a 500M-row table efficiently?",
          "What is a surrogate key and why use it over a natural key?",
          "How do you detect data quality issues before loading to prod?",
          "Build a cohort retention query from raw event logs",
          "What makes a pipeline idempotent — why does it matter?",
        ],
      },
      {
        day: 4, label: "SQL·04",
        title: "Cloud SQL & System Design",
        tagline: "BigQuery, Snowflake, distributed thinking at scale.",
        hours: "7–8 hrs",
        tips: [
          "QUALIFY is a Snowflake/BQ-specific power move — use it to signal depth.",
          "Always discuss grain definition before designing any fact table.",
          "Late-arriving data + idempotency = things that separate junior from senior.",
        ],
        topics: [
          {
            id: "cloud", title: "BigQuery / Snowflake Specifics", icon: "☁",
            concepts: [
              "Partitioning vs Clustering (BigQuery) / Micro-partitions (Snowflake)",
              "QUALIFY clause — filter window function results inline",
              "ARRAY / STRUCT / UNNEST — flatten nested JSON",
              "Time Travel & Zero-Copy Cloning (Snowflake)",
              "Materialized Views — when to use vs regular views",
              "INFORMATION_SCHEMA — query metadata programmatically",
            ],
            code: `-- QUALIFY: Top 1 per user (BigQuery / Snowflake)
SELECT user_id, event_type, event_time
FROM events
QUALIFY ROW_NUMBER() OVER (
  PARTITION BY user_id
  ORDER BY event_time DESC
) = 1;

-- UNNEST nested JSON array (BigQuery)
SELECT
  order_id,
  item.product_id,
  item.quantity
FROM orders,
UNNEST(JSON_EXTRACT_ARRAY(line_items)) AS raw_item,
UNNEST([STRUCT(
  JSON_VALUE(raw_item, '$.product_id') AS product_id,
  CAST(JSON_VALUE(raw_item,'$.quantity') AS INT64) AS quantity
)]) AS item;

-- Snowflake Time Travel: query 3 days ago
SELECT * FROM orders
  AT (OFFSET => -(60 * 60 * 72));`,
          },
          {
            id: "pipeline", title: "Pipeline Design Patterns", icon: "◉",
            concepts: [
              "Incremental load vs full refresh — tradeoffs at scale",
              "Handling late-arriving facts in warehouse tables",
              "Schema evolution — adding columns safely downstream",
              "Star schema vs Data Vault vs One Big Table (OBT)",
              "Watermark-based incremental loads",
              "Backfill strategy for 2+ years of historical data",
            ],
            code: `-- Watermark-based incremental load (idempotent)
INSERT INTO fact_orders
  (order_id, customer_id, total, order_date, loaded_at)
SELECT
  order_id, customer_id, total, order_date, NOW()
FROM stg_orders
WHERE order_date >= (
  SELECT COALESCE(MAX(order_date), '1900-01-01')
  FROM fact_orders
)
ON CONFLICT (order_id)
DO UPDATE SET
  total     = EXCLUDED.total,
  loaded_at = NOW();

-- Late-arriving fact correction
UPDATE fact_sales f
SET
  return_amount = r.return_amount,
  updated_at    = NOW()
FROM stg_returns r
WHERE f.order_id   = r.order_id
  AND r.return_date > f.order_date;`,
          },
          {
            id: "schema", title: "Schema & Architecture Design", icon: "⬡",
            concepts: [
              "Fact vs Dimension tables — grain definition is everything",
              "Conformed dimensions — shared across multiple fact tables",
              "Factless fact tables — tracking event existence",
              "Junk dimensions — low-cardinality flag columns",
              "Bridge tables — resolve many-to-many relationships",
              "Slowly changing fact — versioned metric snapshots",
            ],
            code: `-- Star Schema: Sales fact table
CREATE TABLE fact_sales (
  sale_key       BIGINT        PRIMARY KEY,
  date_key       INT           REFERENCES dim_date(date_key),
  product_key    INT           REFERENCES dim_product(product_key),
  customer_key   INT           REFERENCES dim_customer(customer_key),
  store_key      INT           REFERENCES dim_store(store_key),
  quantity       INT,
  unit_price     DECIMAL(10,2),
  discount_amt   DECIMAL(10,2),
  net_revenue    DECIMAL(10,2)
);

-- Bridge table: Customer ↔ multiple segments
CREATE TABLE bridge_customer_segment (
  customer_key   INT,
  segment_key    INT,
  weight_factor  DECIMAL(5,4),   -- for weighted aggregations
  PRIMARY KEY (customer_key, segment_key)
);`,
          },
        ],
        datasets: [
          "BigQuery Public Datasets — cloud.google.com/bigquery/public-data",
          "Snowflake Sample Data — docs.snowflake.com/sample-data",
          "StrataScratch Interview Questions — stratascratch.com",
          "DataLemur SQL Questions — datalemur.com",
        ],
        interview_qs: [
          "How do you handle late-arriving data in a fact table?",
          "Partitioning vs clustering in BigQuery — when do you use each?",
          "Design a daily active users (DAU) pipeline at 1B events/day",
          "What is schema-on-read vs schema-on-write?",
          "Star schema vs Data Vault — when would you choose each?",
          "How do you safely backfill 2 years of historical data?",
        ],
      },
    ],
  },
  {
    id: "pandas",
    name: "Pandas",
    icon: "🐼",
    color: "#FF6B6B",
    desc: "Data wrangling, EDA & transformation at medium scale",
    days: [
      {
        day: 1, label: "PD·01",
        title: "Core DataFrames & Data Wrangling",
        tagline: "The 80% of Pandas that shows up in every interview.",
        hours: "5–6 hrs",
        tips: [
          "Vectorized ops >> apply() >> map() — know the speed hierarchy.",
          "Always .copy() after boolean filter before any mutation.",
          "transform() is the Pandas equivalent of SQL window functions.",
        ],
        topics: [
          {
            id: "basics", title: "DataFrame Fundamentals", icon: "▦",
            concepts: [
              "pd.read_csv / read_parquet / read_json / read_sql — I/O patterns",
              "dtypes inspection and casting — astype()",
              "Index vs RangeIndex — set_index / reset_index",
              "loc[] vs iloc[] — label vs positional selection",
              "Boolean masking — filter rows with conditions",
              "Chaining with query() — readable filters",
              "copy() — avoid SettingWithCopyWarning",
            ],
            code: `import pandas as pd
import numpy as np

# Load and inspect
df = pd.read_parquet("orders.parquet")
print(df.dtypes)
print(df.shape)
df.info()

# Type casting
df['order_date'] = pd.to_datetime(df['order_date'])
df['amount']     = df['amount'].astype('float32')
df['status']     = df['status'].astype('category')

# loc vs iloc
shipped = df.loc[df['status'] == 'shipped', ['id', 'amount']]
first5  = df.iloc[:5, :4]

# query() — readable chained filter
high_value = df.query("amount > 1000 and country == 'India'")

# Always copy() before mutating a slice!
filtered = df[df['amount'] > 0].copy()
filtered['tax'] = filtered['amount'] * 0.18`,
          },
          {
            id: "cleaning", title: "Data Cleaning & Transformation", icon: "✂",
            concepts: [
              "isnull / notna / fillna / dropna — NULL strategy for each type",
              "duplicated() / drop_duplicates(keep='last')",
              "str accessor — vectorized string ops (lower, strip, split)",
              "apply() vs map() vs vectorized — know speed order",
              "pd.cut() / pd.qcut() — bin continuous values",
              "rename / drop / reorder columns",
              "melt() / pivot() / pivot_table() — reshape data",
            ],
            code: `# Null handling strategy
df.isnull().sum()                              # audit all nulls
df['salary'].fillna(df['salary'].median(), inplace=True)
df.dropna(subset=['customer_id'], inplace=True)

# Deduplication (keep latest updated record)
df = (df.sort_values('updated_at')
        .drop_duplicates(subset='customer_id', keep='last'))

# Vectorized string ops (fast, no apply)
df['email']  = df['email'].str.lower().str.strip()
df['domain'] = df['email'].str.split('@').str[1]

# Binning salary into bands
df['salary_band'] = pd.cut(
    df['salary'],
    bins=[0, 50000, 100000, 200000, np.inf],
    labels=['Entry', 'Mid', 'Senior', 'Staff']
)

# Pivot for cross-tab analysis
pivot = df.pivot_table(
    values='revenue',
    index='region',
    columns='quarter',
    aggfunc='sum',
    fill_value=0
)`,
          },
          {
            id: "groupagg", title: "GroupBy & Aggregations", icon: "⊕",
            concepts: [
              "groupby().agg({col: func}) — multi-function aggregation",
              "Named aggregations with pd.NamedAgg",
              "transform() — return same-index result (window-like)",
              "filter() on groups — remove groups by condition",
              "groupby + apply() — custom per-group function",
              "Resample — time-series groupby by frequency (M, W, D)",
            ],
            code: `# Multi-function aggregation with named results
summary = df.groupby('dept').agg(
    total_salary = ('salary', 'sum'),
    avg_salary   = ('salary', 'mean'),
    head_count   = ('emp_id', 'count'),
    max_bonus    = ('bonus',  'max')
).reset_index()

# transform(): add group stats back to original DataFrame
# (like SQL window function — same shape as input)
df['dept_avg']  = df.groupby('dept')['salary'].transform('mean')
df['above_avg'] = df['salary'] > df['dept_avg']

# Resample: aggregate to monthly revenue
monthly = (
    df.set_index('sale_date')
      .resample('ME')['revenue']
      .sum()
      .rename('monthly_revenue')
)`,
          },
        ],
        datasets: [
          "Kaggle Titanic Dataset — kaggle.com/c/titanic",
          "Kaggle House Prices — kaggle.com/c/house-prices",
          "Seaborn built-in datasets — seaborn.pydata.org/datasets",
          "UCI ML Repository — archive.ics.uci.edu/ml",
        ],
        interview_qs: [
          "What is the difference between loc and iloc — give an edge case",
          "How do you handle missing values — what strategy for each type?",
          "Explain transform() vs apply() — when do you use each?",
          "Deduplicate a 10M row DataFrame keeping the most recent record",
          "What causes SettingWithCopyWarning and how do you fix it?",
          "Pivot a long-format sales table to wide format by quarter",
        ],
      },
      {
        day: 2, label: "PD·02",
        title: "Merges, Time Series & Performance",
        tagline: "Production-grade Pandas for real data pipelines.",
        hours: "6–7 hrs",
        tips: [
          "Always check shape before and after merge — fan-outs are silent killers.",
          "category dtype alone can reduce string column memory by 90%.",
          "Parquet is the default format in production — never deliver CSVs.",
        ],
        topics: [
          {
            id: "merges", title: "Merges, Joins & Concatenation", icon: "⟆",
            concepts: [
              "pd.merge() — how / left / right / outer / cross join types",
              "merge on multiple keys simultaneously",
              "suffixes parameter — handle column name conflicts",
              "validate='m:1' — assert join cardinality upfront",
              "pd.concat() — stack DataFrames row or column wise",
              "merge_asof() — nearest-key merge for time-series event joining",
              "Fan-out detection: check shape before and after every merge",
            ],
            code: `# Standard merge with cardinality validation
result = pd.merge(
    orders, customers,
    on='customer_id',
    how='left',
    validate='m:1'    # assert no customer duplicates!
)

# Multi-key merge
df = pd.merge(
    fact, dim,
    on=['product_id', 'date_key'],
    suffixes=('_fact', '_dim')
)

# Fan-out check (do this before every merge)
print("Before:", orders.shape)
merged = pd.merge(orders, promo, on='promo_id', how='left')
print("After:", merged.shape)   # should NOT grow unexpectedly

# merge_asof: assign last known price to each trade
trades = pd.merge_asof(
    trades.sort_values('date'),
    prices.sort_values('date'),
    on='date',
    by='ticker',
    direction='backward'
)`,
          },
          {
            id: "timeseries", title: "Time Series Operations", icon: "📈",
            concepts: [
              "pd.to_datetime() — parse with format= for 10x speed",
              "DatetimeIndex — set_index for time-series methods",
              "resample() — downsample/upsample by any frequency",
              "rolling(window) — moving average, rolling std dev",
              "shift(n) — lag/lead for period-over-period comparison",
              "diff() — first-order difference between periods",
              "between_time() / truncate() — slice by time range",
            ],
            code: `# Parse dates with format for speed
df['date'] = pd.to_datetime(df['date'], format='%Y-%m-%d')
df = df.set_index('date').sort_index()

# Resample to weekly totals
weekly = df['revenue'].resample('W').sum()

# 7-day rolling average (at least 1 day of data)
df['rev_7d_avg'] = df['revenue'].rolling(7, min_periods=1).mean()

# Week-over-week % change
df['wow_pct'] = df['revenue'].pct_change(7) * 100

# Lag features for ML models
for lag in [1, 7, 30]:
    df[f'rev_lag_{lag}'] = df['revenue'].shift(lag)

# Year-to-date cumulative sum
df['ytd_revenue'] = (
    df.groupby(df.index.year)['revenue'].cumsum()
)`,
          },
          {
            id: "perf", title: "Performance & Memory Optimization", icon: "⚡",
            concepts: [
              "category dtype — massive memory reduction for string columns",
              "int8/int16/float32 — downcast numerics to reduce RAM",
              "chunked read — read_csv(chunksize=) for files > RAM",
              "eval() and query() — avoid temporary DataFrames",
              "Vectorized numpy operations — eliminate Python loops",
              "Parquet over CSV — columnar, compressed, 10x faster reads",
              "memory_usage(deep=True) — audit actual memory consumption",
            ],
            code: `# Audit current memory usage
print(df.memory_usage(deep=True).sum() / 1e6, "MB")

# Downcast on load for instant savings
df = pd.read_csv('data.csv', dtype={
    'status':   'category',
    'country':  'category',
    'amount':   'float32',
    'quantity': 'int16'
})

# Process huge files in chunks (never load all at once)
chunks = []
for chunk in pd.read_csv('huge_file.csv', chunksize=100_000):
    filtered = chunk[chunk['amount'] > 0]
    agg      = filtered.groupby('dept')['revenue'].sum()
    chunks.append(agg)

result = pd.concat(chunks).groupby(level=0).sum()

# eval() — in-place expression, avoids intermediate DataFrames
df.eval('profit = revenue - cost - tax', inplace=True)`,
          },
        ],
        datasets: [
          "Kaggle NYC Taxi Dataset — kaggle.com/datasets/NYC-taxi",
          "Yahoo Finance via yfinance — pip install yfinance",
          "FRED Economic Data — fred.stlouisfed.org",
          "Kaggle Retail Sales Dataset — kaggle.com",
        ],
        interview_qs: [
          "What is merge_asof and when would you use it in a pipeline?",
          "How do you detect and handle a fan-out (row explosion) after a join?",
          "Reduce a 4GB DataFrame to fit in 1GB RAM — walk me through it",
          "Calculate a 30-day rolling average with minimum 7 days of data",
          "What is the difference between resample() and rolling()?",
          "When would you use eval() and what are its limitations?",
        ],
      },
    ],
  },
  {
    id: "pyspark",
    name: "PySpark",
    icon: "⚡",
    color: "#A78BFA",
    desc: "Distributed data processing at petabyte scale",
    days: [
      {
        day: 1, label: "SP·01",
        title: "Spark Architecture & Core Operations",
        tagline: "Understand the engine before you tune it.",
        hours: "6–7 hrs",
        tips: [
          "Shuffle is the root of all Spark performance problems — always minimize it.",
          "Broadcast join under 10MB is automatic — above that you hint manually.",
          "explain() before optimize() — always read the plan first.",
        ],
        topics: [
          {
            id: "arch", title: "Spark Architecture & Core Concepts", icon: "◉",
            concepts: [
              "Driver vs Executor — what runs where in the cluster",
              "DAG — Directed Acyclic Graph of transformations",
              "Narrow vs Wide transformations — shuffle boundary",
              "Lazy evaluation — nothing runs until an action is called",
              "Partitions — unit of parallelism, target 128MB each",
              "Stage, Task, Job — the execution hierarchy",
              "Catalyst optimizer — how Spark rewrites your queries internally",
            ],
            code: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import StructType, StringType, DoubleType

spark = SparkSession.builder \\
    .appName("DE_Interview_Prep") \\
    .config("spark.sql.shuffle.partitions", "200") \\
    .config("spark.executor.memory", "4g") \\
    .getOrCreate()

# Read data
df = spark.read.parquet("s3://bucket/orders/")

# Check partition count
print("Partitions:", df.rdd.getNumPartitions())

# Narrow transformation (no shuffle)
filtered = df.filter(F.col("amount") > 100) \\
             .select("order_id", "amount", "country")

# Wide transformation (shuffle happens here)
grouped = filtered.groupBy("country").agg(
    F.sum("amount").alias("total_revenue"),
    F.count("*").alias("order_count")
)

# Always inspect the plan before running
grouped.explain(extended=True)`,
          },
          {
            id: "df_ops", title: "DataFrame & SQL Operations", icon: "▦",
            concepts: [
              "filter() / where() — push down filters as early as possible",
              "select() / withColumn() / drop() — column operations",
              "withColumn + when/otherwise — conditional column creation",
              "join() — specify broadcast hint for small tables",
              "unionByName() — stack DataFrames by column name safely",
              "createOrReplaceTempView() — mix DataFrames and SQL",
              "cache() / persist() — avoid recomputation of expensive steps",
            ],
            code: `from pyspark.sql.functions import broadcast, when

# withColumn + when/otherwise (conditional)
df = df.withColumn("segment",
    when(F.col("amount") > 10000, "enterprise")
    .when(F.col("amount") > 1000,  "mid-market")
    .otherwise("smb")
)

# Broadcast join — small dimension table
result = orders.join(
    broadcast(dim_product),
    on="product_id",
    how="left"
)

# Register as temp view and use SQL
df.createOrReplaceTempView("orders")
top = spark.sql("""
    SELECT country, SUM(amount) AS total
    FROM orders
    WHERE status = 'completed'
    GROUP BY country
    ORDER BY total DESC
    LIMIT 10
""")

# Cache expensive intermediate result
enriched = orders.join(
    broadcast(customers), "cust_id"
).cache()
enriched.count()  # materialize the cache`,
          },
          {
            id: "window_sp", title: "Window Functions in PySpark", icon: "◫",
            concepts: [
              "Window spec — partitionBy + orderBy + rowsBetween",
              "rank / dense_rank / row_number over Window",
              "lag / lead with Window.partitionBy().orderBy()",
              "Cumulative sum with rowsBetween(unboundedPreceding, 0)",
              "Running average with rangeBetween",
              "QUALIFY equivalent — filter after window with .where()",
            ],
            code: `from pyspark.sql.window import Window

# Define window specs
w_dept = Window.partitionBy("dept").orderBy(F.desc("salary"))
w_running = (
    Window.partitionBy("dept")
          .orderBy("salary")
          .rowsBetween(Window.unboundedPreceding, 0)
)

# Apply window functions
df = df \\
    .withColumn("rank",        F.rank().over(w_dept)) \\
    .withColumn("dense_rank",  F.dense_rank().over(w_dept)) \\
    .withColumn("running_sum", F.sum("salary").over(w_running)) \\
    .withColumn("prev_salary", F.lag("salary", 1).over(w_dept))

# QUALIFY equivalent: top 1 per department
top_per_dept = df.filter(F.col("rank") == 1)

# 7-day rolling average (time-series)
w7 = (
    Window.partitionBy("store_id")
          .orderBy(F.col("sale_date").cast("long"))
          .rangeBetween(-6 * 86400, 0)
)
df = df.withColumn("rev_7d_avg", F.avg("revenue").over(w7))`,
          },
        ],
        datasets: [
          "Databricks Community Edition — community.cloud.databricks.com",
          "Google Colab with PySpark — colab.research.google.com",
          "NYC Taxi on Spark — built into Databricks DBFS",
          "TPC-H on Spark — github.com/spark-sql-perf",
        ],
        interview_qs: [
          "Explain narrow vs wide transformations with real examples",
          "What happens step-by-step when you call .show() on a DataFrame?",
          "When would you broadcast a join and what is the default threshold?",
          "What is lazy evaluation and why does Spark use it?",
          "Implement ROW_NUMBER + filter (QUALIFY equivalent) in PySpark",
          "When should you cache() a DataFrame? What are the tradeoffs?",
        ],
      },
      {
        day: 2, label: "SP·02",
        title: "Optimization, Delta Lake & Streaming",
        tagline: "Production Spark — what senior DEs actually do all day.",
        hours: "7–8 hrs",
        tips: [
          "Salting is the most common advanced Spark interview answer — practice it.",
          "Delta Lake MERGE is just SCD Type 1/2 — connect it to warehouse concepts.",
          "Watermark = how late can data arrive before Spark drops it — know cold.",
        ],
        topics: [
          {
            id: "optim", title: "Performance Optimization", icon: "⚡",
            concepts: [
              "Skew handling — salting technique, skewHint in Spark 3",
              "Repartition vs Coalesce — when each is correct to use",
              "spark.sql.shuffle.partitions — tune for your cluster size",
              "Predicate pushdown — filter before expensive scans",
              "Projection pushdown — select only columns you need",
              "AQE (Adaptive Query Execution) — Spark 3.x auto-tuning",
              "Spill to disk — symptom, root cause, and fix",
            ],
            code: `# Repartition (shuffle) vs Coalesce (no shuffle)
df_balanced  = df.repartition(200, "country")  # even distribution
df_reduced   = df.coalesce(10)                  # reduce only, no shuffle

# Fix data skew with salting technique
import math
SALT = 10

df_large = df_large.withColumn(
    "salt", (F.rand() * SALT).cast("int")
)
df_small_salted = df_small.crossJoin(
    spark.range(SALT).withColumnRenamed("id", "salt")
)
result = df_large.join(
    df_small_salted, on=["join_key", "salt"], how="left"
).drop("salt")

# Enable AQE (Spark 3+) — handles skew automatically
spark.conf.set("spark.sql.adaptive.enabled",                     "true")
spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled",  "true")
spark.conf.set("spark.sql.adaptive.skewJoin.enabled",            "true")`,
          },
          {
            id: "delta", title: "Delta Lake Patterns", icon: "Δ",
            concepts: [
              "ACID transactions on data lake (parquet + transaction log)",
              "MERGE INTO — upsert pattern for SCD Type 1 and Type 2",
              "Time Travel — query any historical version by version or timestamp",
              "Schema evolution — mergeSchema / overwriteSchema options",
              "OPTIMIZE + ZORDER — file compaction + co-location",
              "VACUUM — purge old data files beyond retention period",
              "Change Data Feed (CDF) — stream table changes downstream",
            ],
            code: `from delta.tables import DeltaTable

# Create partitioned Delta table
df.write.format("delta") \\
    .partitionBy("event_date") \\
    .save("/mnt/delta/events")

# MERGE: SCD Type 1 upsert
dt = DeltaTable.forPath(spark, "/mnt/delta/customers")
dt.alias("tgt").merge(
    updates.alias("src"),
    "tgt.customer_id = src.customer_id"
).whenMatchedUpdateAll() \\
 .whenNotMatchedInsertAll() \\
 .execute()

# Time Travel: read version 5 or 3 days ago
by_version   = spark.read.format("delta") \\
    .option("versionAsOf", 5) \\
    .load("/mnt/delta/orders")

by_timestamp = spark.read.format("delta") \\
    .option("timestampAsOf", "2024-01-01") \\
    .load("/mnt/delta/orders")

# Compact small files + Z-order for query speed
spark.sql("""
    OPTIMIZE delta.\`/mnt/delta/events\`
    ZORDER BY (user_id, event_type)
""")`,
          },
          {
            id: "streaming", title: "Structured Streaming", icon: "〜",
            concepts: [
              "readStream vs read — micro-batch processing model",
              "Kafka source — subscribe to one or many topics",
              "Watermark — handle late-arriving events gracefully",
              "Windowed aggregations — tumbling and sliding windows",
              "outputMode: append / complete / update",
              "Checkpointing — fault-tolerant, exactly-once semantics",
              "foreachBatch() — apply batch DataFrame ops to a stream",
            ],
            code: `# Read from Kafka topic
stream_df = spark.readStream \\
    .format("kafka") \\
    .option("kafka.bootstrap.servers", "broker:9092") \\
    .option("subscribe", "order_events") \\
    .load()

# Parse JSON payload
from pyspark.sql.types import StructType, StringType, DoubleType, TimestampType
schema = (StructType()
    .add("user_id",    StringType())
    .add("amount",     DoubleType())
    .add("country",    StringType())
    .add("event_time", TimestampType()))

events = stream_df.select(
    F.from_json(F.col("value").cast("string"), schema).alias("d")
).select("d.*")

# Watermark + 5-minute tumbling window aggregation
windowed = events \\
    .withWatermark("event_time", "10 minutes") \\
    .groupBy(
        F.window("event_time", "5 minutes"),
        "country"
    ).agg(F.sum("amount").alias("revenue"))

# Write to Delta Lake with checkpointing
windowed.writeStream \\
    .format("delta") \\
    .outputMode("append") \\
    .option("checkpointLocation", "/mnt/checkpoints/revenue") \\
    .start("/mnt/delta/streaming_revenue")`,
          },
        ],
        datasets: [
          "Databricks Datasets (DBFS) — /databricks-datasets/",
          "Confluent Kafka Free Tier — confluent.io/get-started",
          "Delta Lake Quickstart — docs.delta.io/latest/quick-start",
          "Apache Spark Streaming Guide — spark.apache.org/docs",
        ],
        interview_qs: [
          "What is data skew and how do you fix it using salting?",
          "Repartition vs Coalesce — when do you use each and why?",
          "How does Delta Lake guarantee ACID transactions on a data lake?",
          "What is a watermark in structured streaming — explain with an example",
          "Walk through an end-to-end streaming pipeline with exactly-once semantics",
          "What is AQE and what three things does it auto-tune?",
        ],
      },
    ],
  },
];
