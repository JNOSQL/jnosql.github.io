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

## Query Operations {#query-operations}

JCQL supports `SELECT`, `UPDATE`, `DELETE` and `ORDER BY`. A query that starts with `FROM` selects whole entities.

```sql
FROM Product WHERE category = :category ORDER BY price
DELETE FROM Product WHERE stock = 0
```

## Parameters and Literals {#parameters-and-literals}

Queries can use named parameters (`:max`), positional parameters (`?1`, numbered from 1) and literal values such as `10`, `'Keyboard'` or `true`. Named and positional parameters must not be mixed in one query.

```sql
FROM Product WHERE price < ?1
FROM Product WHERE name = 'Keyboard' AND stock > 10
```

## Conditional Expressions {#conditional-expressions}

Conditions combine comparisons (`=`, `<>`, `<`, `<=`, `>`, `>=`), the Boolean operators `AND`, `OR` and `NOT`, and the `IN`, `BETWEEN` and `LIKE` predicates.

```sql
FROM Product WHERE category IN ('books', 'music') AND price BETWEEN 10 AND 50
FROM Product WHERE name LIKE 'Key%'
```

## Projections and Aggregation {#projections-and-aggregation}

A query can select specific attributes, the identifier with `ID(THIS)`, or count the matching records with `COUNT(THIS)`. `COUNT(THIS)` is the only aggregate function in the common language.

```sql
SELECT name, price FROM Product WHERE stock > 0
SELECT COUNT(THIS) FROM Product WHERE category = :category
```

For mapping query results to Java types, see [Projections](/docs/jakarta-nosql.html#projections) in the Jakarta NoSQL guide.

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
