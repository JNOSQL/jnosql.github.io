---
layout: default
title: Jakarta Query
sort: 12
nav_title: Jakarta Query
nav_group: specifications
nav_icon: jakarta-query
---

<div class="home-decor" aria-hidden="true"></div>

<h1 class="spec-heading" id="jakarta-query">{% include icon.liquid name="jakarta-query" %}<span>Jakarta Query</span></h1>

<p class="jd-subtitle">One query language. Multiple persistence APIs. Different database capabilities.</p>

[Jakarta Query](https://github.com/jakartaee/query) is a unifying specification that defines a common object-oriented query language for the Jakarta ecosystem. It is a language specification, not a Java query execution API: Jakarta Data and Jakarta NoSQL use it, and Eclipse JNoSQL executes the queries against your database.

The Jakarta Persistence Query Language (JPQL) has been widely used since 2006, but it is defined inside Jakarta Persistence. Jakarta Data 1.0 introduced the Jakarta Data Query Language (JDQL), a strict subset of JPQL intended for non-relational databases. Maintaining JPQL and JDQL separately became inconvenient, so Jakarta Query took over their evolution. It defines two levels: the persistence language, and the Jakarta Common Query Language (JCQL), a strict subset designed for Jakarta Data and Jakarta NoSQL providers on non-relational datastores. Developers rely on one query model instead of independently evolving languages.

<div class="jd-layout jq-layout"><div class="jq-layout-grid"><div class="jq-main">
<h2 id="language-levels">One Specification, Two Language Levels</h2>
{% include jakarta-query-levels.liquid %}
<p>The Eclipse JNoSQL documentation focuses on JCQL.</p>
<h2 id="one-query-two-apis">One Query, Two APIs</h2>
<p>The same JCQL query, <code>FROM Product WHERE price &lt; :max</code>, used through two APIs.</p>
{% include jakarta-query-apis.liquid %}
<h2 id="query-key-features">Key Features</h2>
{% include jakarta-data-features.liquid items=site.data.jakarta_query.features %}
</div>
{% include jakarta-query-portability.liquid %}
</div></div>

## Jakarta Common Query Language (JCQL) {#jakarta-common-query-language-jcql}

JCQL is a textual query language. It is neither a repository API nor an annotation-based language, and it is not a type-safe Java API.

* **Common query concepts:** a shared language rather than one dialect per specification.
* **Reusable query expressions:** the same kind of expression can be used by Jakarta Data and Jakarta NoSQL.
* **Consistency:** the persistence specifications build on the same query concepts.

Jakarta Query is a specification-level foundation, not an extra runtime service. Eclipse JNoSQL is the layer that executes queries against databases.

## Relationship with Jakarta Data and Jakarta NoSQL {#relationship-with-jakarta-data-and-jakarta-nosql}

* **[Jakarta Data](/docs/jakarta-data.html)** defines repositories. Query strings written with `@Query` in a repository build on the shared query concepts.
* **[Jakarta NoSQL](/docs/jakarta-nosql.html)** defines mapping and templates for NoSQL databases. Since Jakarta NoSQL 1.1, `Template.query` and `Template.typedQuery` execute JCQL strings; see the [Query API](/docs/jakarta-nosql.html#query-api).
* **Eclipse JNoSQL** implements the three specifications and translates supported queries to the underlying database.

The Fluent API of the `Template` is a Java API for query construction and is separate from the query language.

## Using the Same Query in Both APIs {#using-the-same-query}

Both snippets in [One Query, Two APIs](#one-query-two-apis) assume a `Product` entity with a `price` attribute and omit imports. Parameters are bound by name: `@Param` in a Jakarta Data repository, and `bind("max", max)` on a Jakarta NoSQL query. `typedQuery` is used so that `result()` returns a `List<Product>` without an unchecked conversion.

## Example Domain {#example-domain}

The queries on this page use the `Product` entity from the [Jakarta Data](/docs/jakarta-data.html#step-1-map-your-entity) and [Jakarta NoSQL](/docs/jakarta-nosql.html#step-1-map-your-entity) guides, reduced here to its attributes. In JCQL, attribute names are the names of these persistent attributes.

```java
@Entity
public class Product {

    @Id
    private String id;
    @Column
    private String name;
    @Column
    private String category;
    @Column
    private BigDecimal price;
    @Column
    private int stock;
    @Column
    private int minimumStock;
    @Column
    private LocalDate expirationDate;
}
```

## Query Operations {#query-operations}

A JCQL statement is a `SELECT` statement, an `UPDATE` statement or a `DELETE` statement. In the common language, a statement is made of the clauses below; there are no joins.

| Clause | Purpose | Notes |
| --- | --- | --- |
| `SELECT` | Select attributes, `ID(THIS)` or `COUNT(THIS)` | Optional; without it, queries return entities |
| `FROM` | Identify the entity | Optional in a select when the API supplies the entity; written as `DELETE FROM` in a delete |
| `WHERE` | Filter entities | Optional in all three statements |
| `ORDER BY` | Define result ordering | Select statements only |
| `UPDATE` | Name the entity to modify | Followed by `SET` |
| `SET` | Define the updated attributes | A comma-separated list of `attribute = value` |
| `DELETE` | Remove matching entities | Written `DELETE FROM Entity` |

Eclipse JNoSQL parses the clauses of a select in the order `SELECT`, `FROM`, `WHERE`, `ORDER BY`. Keywords are case-insensitive; the examples write them in upper case.

### Selecting entities {#selecting-entities}

A query that has no `SELECT` clause returns whole entities. `FROM` names the entity and `WHERE` filters it:

```sql
FROM Product
```

```sql
FROM Product WHERE stock > 0
```

The entity is always the implicit variable `THIS`. It is not written as an alias, and `SELECT THIS` is not valid JCQL: to return the entity, omit the `SELECT` clause. When the API already knows the entity, such as a Jakarta Data repository or `typedQuery("WHERE stock > 0", Product.class)`, the `FROM` clause can be omitted too.

### Sorting {#sorting}

`ORDER BY` takes one or more attributes, or `ID(THIS)`, each optionally followed by `ASC` or `DESC`. The default direction is ascending, and earlier items take precedence over later ones, which only break ties:

| Form | Meaning |
| --- | --- |
| `ORDER BY name` | Ascending, by default |
| `ORDER BY name ASC` | Ascending |
| `ORDER BY price DESC` | Descending |
| `ORDER BY price DESC, name ASC` | Descending price; name breaks ties |

```sql
FROM Product
WHERE stock > 0
ORDER BY price DESC, name ASC
```

```sql
FROM Product ORDER BY ID(THIS)
```

Without `ORDER BY` the order is undefined. Sorting capabilities depend on the database: a database that cannot sort natively may reject the query or sort in Java, and the specification does not require either. Write `ASC` and `DESC` in upper case; the current Eclipse JNoSQL parser only recognizes an upper-case `DESC`.

### Updating entities {#updating-entities}

`UPDATE` names the entity, `SET` assigns a literal, a bound parameter or an expression to one or more attributes, and `WHERE` selects the entities to change. Use `ID(THIS)` to refer to the identifier, whatever the attribute is called in the class:

```sql
UPDATE Product
SET price = :price
WHERE ID(THIS) = :id
```

```sql
UPDATE Product
SET category = 'books', stock = 0
WHERE name = 'Java'
```

An attribute can be set to `NULL` with `SET category = NULL`. Without `WHERE`, every entity is updated. Calculated assignments such as `stock = stock - 1` are covered in [Calculated Updates](#calculated-updates).

### Deleting entities {#deleting-entities}

```sql
DELETE FROM Product
WHERE stock = 0
```

Without `WHERE`, `DELETE FROM Product` removes every `Product`. Conditional updates and deletes are not supported by every database; a Key-Value database, for example, generally works by identifier. See the [compatibility reference](#database-compatibility).

### Pagination and limits {#pagination-and-limits}

JCQL has no `LIMIT`, `OFFSET` or `SKIP` clause. Limits and pagination are supplied by the API that executes the query:

| API | Mechanism | Documentation |
| --- | --- | --- |
| Jakarta Data | `Limit`, `PageRequest` and `@First` method parameters or annotations | [Special Parameters](/docs/jakarta-data.html#special-limit), [Pagination](/docs/jakarta-data.html#pagination) |
| Jakarta NoSQL | `skip` and `limit` on the Fluent API | [Sorting and limits](/docs/jakarta-nosql.html#sorting-and-limits) |

### Outside the common language {#outside-jcql}

The following belong to the Jakarta Persistence persistence language, not to JCQL, and are not part of this reference: joins, aliases, `GROUP BY`, `HAVING`, `DISTINCT`, aggregate functions other than `COUNT(THIS)`, `NULLS FIRST` and `NULLS LAST`, and labels on selected items (`AS`). The Eclipse JNoSQL parser rejects them, as it does `LIMIT`, `SELECT *` and `SELECT THIS`.

## Parameters and Literals {#parameters-and-literals}

Parameters keep the query definition separate from the values supplied at runtime, so the query text stays constant and values are never parsed as query text. Literals write a fixed value directly in the query.

| Form | Syntax | Example |
| --- | --- | --- |
| Named parameter | `:` followed by an identifier | `:category` |
| Positional parameter | `?` followed by an integer, numbered from `?1` | `?1` |
| String literal | Text in single quotes | `'Keyboard'` |
| Integer literal | Digits, optionally negative | `10`, `-10` |
| Decimal literal | Digits with a decimal point | `49.90` |
| Boolean literal | `TRUE` or `FALSE` | `TRUE` |
| Null | `IS NULL`, `IS NOT NULL` or `SET attribute = NULL` | `category IS NULL` |

### Named and positional parameters {#parameters}

```sql
FROM Product
WHERE category = :category
AND price < :max
```

```sql
FROM Product
WHERE category = ?1
AND price < ?2
```

Positional parameters are numbered sequentially from `?1`. A parameter may occur more than once in a query, and named and positional parameters must not be mixed in the same query. The Java side binds the values: Jakarta Data with [`@Query` and `@Param`](/docs/jakarta-data.html#explicit-queries), and Jakarta NoSQL with [`bind`](/docs/jakarta-nosql.html#query-parameters).

### Literals {#literals}

```sql
FROM Product WHERE name = 'Keyboard'
FROM Product WHERE name = 'O''Brien'
FROM Product WHERE stock = 10
FROM Product WHERE price < 49.90
FROM Product WHERE active = TRUE
FROM Product WHERE category IS NULL
```

* **Strings** use single quotes. A quote inside a string is written twice: `'O''Brien'`.
* **Numbers** without a decimal point are integers and numbers with one are decimals. The suffixes `L`, `D` and `F` and hexadecimal literals are not accepted by the Eclipse JNoSQL parser.
* **Booleans** are the keywords `TRUE` and `FALSE`. The last example assumes a boolean `active` attribute, which `Product` does not declare.
* **Null** is not a value in a comparison: `category = NULL` is invalid. Use `IS NULL` or `IS NOT NULL` to test, and `NULL` only as the new value in `SET`.
* **Dates and times** have no literal syntax. The current date and time are written with `LOCAL DATE`, `LOCAL TIME` and `LOCAL DATETIME`; see [Temporal Expressions](#temporal-expressions). A quoted string is a string, not a date.

Eclipse JNoSQL also accepts double-quoted strings, which are not part of JCQL; use single quotes for portable queries.

### Keywords and identifiers {#keywords-and-identifiers}

* **Keywords** such as `FROM`, `WHERE` and `ORDER BY` are case-insensitive. Avoid using a reserved word as an entity or attribute name, because that is not portable between providers.
* **Identifiers** are case-sensitive: `name` and `Name` are different attributes.
* **Entity names** follow the `FROM` clause. Eclipse JNoSQL resolves the name given to `@Entity` or the simple class name of the entity, such as `Product`.
* **Attribute names** are persistent attributes of the entity in the `FROM` clause; there is no alias to qualify them.
* **Aliases** are not part of JCQL. The entity is the implicit variable `THIS`, which appears only in `ID(THIS)` and `COUNT(THIS)`. `FROM Product p` is rejected.

## Conditional Expressions {#conditional-expressions}

Conditions combine comparisons (`=`, `<>`, `<`, `<=`, `>`, `>=`), the Boolean operators `AND`, `OR` and `NOT`, and the `IN`, `BETWEEN` and `LIKE` predicates.

```sql
FROM Product WHERE category IN ('books', 'music') AND price BETWEEN 10 AND 50
FROM Product WHERE name LIKE 'Key%'
```

## Projections and Aggregation {#projections-and-aggregation}

A query returns complete entities unless a `SELECT` clause chooses what to retrieve instead. Selecting fewer attributes avoids loading data the caller does not need.

| Selection form | Query | Result |
| --- | --- | --- |
| Entity | `FROM Product` | Complete entities |
| One attribute | `SELECT name FROM Product` | The attribute values |
| Several attributes | `SELECT name, price FROM Product` | One value per selected attribute, for each entity |
| Identifier | `SELECT ID(THIS) FROM Product` | The identifiers |
| Count | `SELECT COUNT(THIS) FROM Product WHERE stock > 0` | A single count |

```sql
FROM Product
```

```sql
SELECT name FROM Product
```

```sql
SELECT name, price FROM Product
```

```sql
SELECT ID(THIS) FROM Product
```

```sql
SELECT COUNT(THIS)
FROM Product
WHERE stock > 0
```

A select clause takes either a list of attributes, a single `ID(THIS)` or a single `COUNT(THIS)`; they cannot be combined, so `SELECT category, COUNT(THIS)` is invalid. `COUNT(THIS)` is the only aggregate function in the common language, and it needs a database that can count: it is not required for stores that only offer key-based lookups. `GROUP BY`, `HAVING`, `DISTINCT`, `SUM`, `AVG`, `MIN` and `MAX` belong to the persistence language and are not JCQL.

The selected values are mapped to Java types by the API that runs the query: a single attribute to its type, several attributes to a `@Projection` record, and `COUNT(THIS)` to a number. See [Projections](/docs/jakarta-nosql.html#projections) in the Jakarta NoSQL guide and [`@Query` with projections](/docs/jakarta-data.html#explicit-queries) in the Jakarta Data guide.

## Standard Functions {#standard-functions}

The common language includes `ABS`, `LENGTH`, `LOWER`, `UPPER`, `LEFT` and `RIGHT`. Function support on attributes depends on the database provider; see the [compatibility reference](#database-compatibility).

```sql
FROM Product WHERE UPPER(name) = 'KEYBOARD'
FROM Product WHERE LENGTH(name) > 5
```

## Scalar Expressions {#scalar-expressions}

Expressions can use arithmetic operators, compare two attributes and concatenate strings with `||`.

```sql
FROM Product WHERE stock < minimumStock
FROM Product WHERE price * stock > 1000
```

## Temporal Expressions {#temporal-expressions}

`LOCAL DATE`, `LOCAL TIME` and `LOCAL DATETIME` evaluate to the current date, time and date-time of the database server.

```sql
FROM Product WHERE expirationDate < LOCAL DATE
```

## Calculated Updates {#calculated-updates}

An `UPDATE` can compute new values from attributes, expressions and functions. Support for calculated updates varies by provider.

```sql
UPDATE Product SET stock = stock - 1 WHERE id = :id
```

## Database Compatibility {#database-compatibility}

Query execution respects the capabilities of the underlying database. A Key-Value database primarily supports identifier-based access, while Document and Wide-Column databases offer richer filtering with provider-specific limits, and Graph, Time Series, and Vector databases have their own model-specific operations. See the guides for each model: [Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html), and [Vector](/docs/vector.html).

The [query compatibility reference](https://github.com/eclipse-jnosql/jnosql-databases/blob/main/docs/query-capabilities.adoc) lists, per provider, which functions, expressions and operations are supported (✅), supported with restrictions (⚠️) or unsupported (❌). Unsupported native expressions throw `UnsupportedOperationException`.

## Language Reference {#language-reference}

The detailed language reference will be expanded in the sections above. Until then, the specification is the authoritative source: [jakartaee/query](https://github.com/jakartaee/query).

## References {#references}

* [Jakarta Query specification and source](https://github.com/jakartaee/query)
* [Jakarta Data](/docs/jakarta-data.html)
* [Jakarta NoSQL](/docs/jakarta-nosql.html)
* [Jakarta Query compatibility reference](https://github.com/eclipse-jnosql/jnosql-databases/blob/main/docs/query-capabilities.adoc)
