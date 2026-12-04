---
layout: default
title: Jakarta NoSQL
sort: 11
nav_title: Jakarta NoSQL
nav_group: specifications
nav_icon: jakarta-nosql
---

<h1 class="spec-heading" id="jakarta-nosql">{% include icon.liquid name="jakarta-nosql" %}<span>Jakarta NoSQL</span></h1>

[Jakarta NoSQL](https://github.com/jakartaee/nosql) defines mapping and persistence for NoSQL databases. Eclipse JNoSQL implements it and extends it with Graph, Time Series, and Vector support; the specification itself covers Key-Value, Document, and Wide-Column.

* **Entity mapping:** `@Entity`, `@Id`, `@Column`, `@Embeddable`, and `@Convert`, among others.
* **Database-specific persistence models:** Key-Value, Document, and Wide-Column in the specification, extended by JNoSQL with Graph, Time Series, and Vector.
* **Templates:** `Template` and model-specific templates for operations beyond conventional CRUD, such as time to live (`template.insert(entity, Duration)`).
* **CDI integration:** entities, templates, and repositories are discovered and injected through CDI.
* **Provider flexibility:** the same mapping works across databases of the same model.

Jakarta NoSQL provides abstractions suited to NoSQL databases rather than treating every NoSQL database as a relational one.

## Object Mapping

Jakarta NoSQL defines its own mapping semantics for NoSQL databases. Entities are plain Java classes described with a small set of annotations:

```java
@Entity
public class Product {

    @Id
    private String id;

    @Column
    private String name;

    @Column
    private BigDecimal price;

    // constructors, getters, and setters
}
```

* `@Entity` marks the class as persistable.
* `@Id` identifies the attribute used as the entity's identifier (the key, in a Key-Value database).
* `@Column` marks an attribute to be persisted.

This abstraction lets the same entity be persisted across supported database implementations, subject to provider capabilities and the differences between data models. See [Mapping Annotations](/docs/annotations.html) for the complete list.

## The Template API

`jakarta.nosql.Template` is the common foundation for persistence operations in Jakarta NoSQL:

```java
@Inject
Template template;

Product product = new Product("p-1", "Keyboard", new BigDecimal("49.90"));

template.insert(product);

Optional<Product> result = template.find(Product.class, "p-1");
```

### Specialized templates

Eclipse JNoSQL provides specialized templates that expose model-specific capabilities without forcing every database model into one universal interface:

| Template | Model |
|---|---|
| `KeyValueTemplate` | [Key-Value](/docs/key-value.html) |
| `DocumentTemplate` | [Document](/docs/document.html) |
| `ColumnTemplate` | [Wide-Column](/docs/column.html) |
| `GraphTemplate` | [Graph](/docs/graph.html) |
| `TimeSeriesTemplate` | [Time Series](/docs/time-series.html) |
| `VectorTemplate` | [Vector](/docs/vector.html) |

Every template shares the common `Template` operations and adds the capabilities of its database model.

## Fluent API: Simplifying NoSQL Queries

Querying NoSQL databases becomes complicated when an application uses more than one technology. Each database exposes its own query language, driver, query builder, and operational semantics, so without a common abstraction developers must learn and maintain a different query-construction mechanism per integration.

Eclipse JNoSQL addresses this with a fluent Java query API integrated with Jakarta NoSQL's `Template`. Its main benefits are:

* **Expressiveness:** queries are readable Java method chains.
* **Consistency:** familiar operations are reused across supported NoSQL integrations.
* **Productivity:** less boilerplate than building database-specific query objects.
* **Composability:** filters, ordering, limits, and other supported operations can be combined.
* **Integration:** you query mapped Java entities instead of converting results into domain objects by hand.
* **Extensibility:** specialized, database-specific operations remain available when needed.

The Fluent API simplifies development; it does not make all NoSQL query languages interchangeable.

### Selecting entities

```java
@Inject
Template template;

List<Product> products = template.select(Product.class)
        .where("price").gte(new BigDecimal("100.00"))
        .orderBy("name").asc()
        .limit(10)
        .result();
```

This query selects `Product` entities, filters them by price, orders the results by name, limits the result size, and returns mapped `Product` instances.

### Composing conditions

```java
List<Product> products = template.select(Product.class)
        .where("name").like("Keyboard%")
        .and("price").lte(new BigDecimal("150.00"))
        .result();
```

Conditions are combined with `and` and `or`. The available operators (`eq`, `gt`, `gte`, `lt`, `lte`, `like`, `between`, `in`, among others) are defined by Jakarta NoSQL, but which of them a database can execute, and how, depends on the provider.

### Deleting entities

```java
template.delete(Product.class)
        .where("price").lt(new BigDecimal("10.00"))
        .execute();
```

The same style retrieves and deletes data. Bulk operations may have different semantics and limitations across providers.

### Relationship with Jakarta Data

Jakarta Data repositories and the Fluent API are complementary; neither universally replaces the other.

**Jakarta Data repository**, ideal for declaring common operations on an interface:

```java
List<Product> findByName(String name);
```

**Jakarta NoSQL Fluent API**, useful when the application needs explicit query construction:

```java
template.select(Product.class)
        .where("name").eq("Keyboard")
        .result();
```

Repositories favor declarative persistence, while the Fluent API gives direct control over supported query construction. Templates also cover model-specific operations through specialized templates. See [Jakarta Data](/docs/jakarta-data.html).

### Database abstraction

Applications express query intent through Java APIs, and the implementation adapts the supported operations to the underlying database. Document and Wide-Column databases, for instance, may use different native query mechanisms, and not every operation is available for every database type. Many Key-Value databases primarily support identifier-based operations rather than filtering by arbitrary attributes.

### Specialized fluent operations

The fluent style also appears in specialized models. The Vector API adds similarity-oriented operations:

```java
List<Article> articles = vectorTemplate.search(Article.class)
        .vector(queryVector)
        .limit(Limit.of(10))
        .result();
```

The common style keeps the API familiar while allowing model-specific capabilities. See the [Vector guide](/docs/vector.html) for the Vector API.

The fluent APIs above are Jakarta NoSQL and Eclipse JNoSQL Java APIs, distinct from the query language described in [Jakarta Query](/docs/jakarta-query.html).

## NoSQL-Specific Capabilities

NoSQL databases expose capabilities that generic repository abstractions may not represent. Time to live (TTL) is a concise example:

```java
template.insert(product, Duration.ofMinutes(10));
```

Expiration is useful for caching and temporary application data. However, TTL behavior depends on the provider, and databases do not implement expiration in the same way. Some capabilities require specialized templates or extensions; for example, `KeyValueTemplate` offers `put(entity, ttl)`.

## CDI Integration

Entities, templates, and repositories are discovered and injected through CDI, as in the `@Inject Template template;` examples above. See the [Minimum Requirements](/docs/minimum.html) for the runtime needed.
