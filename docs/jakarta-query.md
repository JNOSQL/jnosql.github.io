---
layout: default
title: Jakarta Query
sort: 12
nav_title: Jakarta Query
nav_group: specifications
nav_icon: jakarta-query
---

<h1 class="spec-heading" id="jakarta-query">{% include icon.liquid name="jakarta-query" %}<span>Jakarta Query</span></h1>

[Jakarta Query](https://github.com/jakartaee/query) defines a common query language for expressing persistence queries across Jakarta technologies. Eclipse JNoSQL implements it, so one query language can be shared by the other Jakarta persistence specifications instead of each defining its own dialect.

## Jakarta Common Query Language (JCQL)

The language defined by Jakarta Query is the **Jakarta Common Query Language (JCQL)**. It is a textual query language: it is neither a repository API nor an annotation-based language, and it is not a type-safe Java API.

* **Common query concepts:** a shared language rather than one dialect per specification.
* **Reusable query expressions:** the same kind of expression can be used by Jakarta Data and Jakarta NoSQL.
* **Consistency:** the persistence specifications build on the same query concepts.

Jakarta Query is a specification-level foundation, not an extra runtime service. Eclipse JNoSQL is the layer that executes queries against databases.

## Relationship with Jakarta Data and Jakarta NoSQL

* **[Jakarta Data](/docs/jakarta-data.html)** defines repositories. Query strings written with `@Query` in a repository build on the shared query concepts.
* **[Jakarta NoSQL](/docs/jakarta-nosql.html)** defines mapping and templates for NoSQL databases, whose queries can use the same language.
* **Eclipse JNoSQL** implements the three specifications and translates supported queries to the underlying database.

The Fluent API of the `Template` is a Java API for query construction and is separate from the query language.

## Database capabilities

Query execution respects the capabilities of the underlying database. A Key-Value database primarily supports identifier-based access, while Document and Wide-Column databases offer richer filtering with provider-specific limits, and Graph, Time Series, and Vector databases have their own model-specific operations. See the guides for each model: [Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html), and [Vector](/docs/vector.html).

## Language reference

The detailed language reference, including functions, temporal expressions, arithmetic, concatenation, attribute comparisons, and calculated updates, will be added to this page. Until then, the specification is the authoritative source: [jakartaee/query](https://github.com/jakartaee/query).
