---
layout: default
title: Jakarta NoSQL
sort: 11
nav_title: Jakarta NoSQL
nav_group: specifications
nav_icon: jakarta-nosql
---

<div class="home-decor" aria-hidden="true"></div>

<h1 class="spec-heading" id="jakarta-nosql">{% include icon.liquid name="jakarta-nosql" %}<span>Jakarta NoSQL</span></h1>

<p class="jd-subtitle">Standardized NoSQL persistence for Java, from portable operations to native database capabilities.</p>

[Jakarta NoSQL](https://github.com/jakartaee/nosql) standardizes object mapping and persistence operations for NoSQL databases. Eclipse JNoSQL implements it and adds database-model and provider-specific capabilities: the specification covers Key-Value, Document, and Wide-Column, and JNoSQL extends it with Graph, Time Series, and Vector support.

<div class="jd-layout"><div class="jd-layout-grid"><div class="jd-overview">
<h2 id="getting-started">Get Started in Three Steps</h2>
{% include jakarta-data-steps.liquid items=site.data.jakarta_nosql.steps %}
<h2 id="key-features">Key Features</h2>
{% include jakarta-data-features.liquid items=site.data.jakarta_nosql.features grouped=true %}
</div>
{% include jakarta-nosql-levels.liquid %}
</div></div>

## Quickstart {#quickstart}

You need a configured JNoSQL database provider, a CDI environment, and compatible Java and JNoSQL versions; see the [Minimum Requirements](/docs/minimum.html) and the guide for your database model ([Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html), or [Vector](/docs/vector.html)). The examples use the same `Product` entity as [Jakarta Data](/docs/jakarta-data.html) and omit the `java.*` imports.

### Step 1 — Map your entity {#step-1-map-your-entity}

Entities are mapped with `@Entity`, `@Id`, and `@Column`:

```java
import jakarta.nosql.Column;
import jakarta.nosql.Entity;
import jakarta.nosql.Id;

@Entity
public class Product {

    @Id
    private String id;

    @Column
    private String name;

    @Column
    private BigDecimal price;

    @Column
    private int stock;

    Product() {
    }

    public Product(String id, String name, BigDecimal price, int stock) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    // other accessors omitted for brevity
}
```

See [Object Mapping](#object-mapping) and the [Mapping Annotations](/docs/annotations.html) reference.

### Step 2 — Inject a template {#step-2-inject-a-template}

Entities, templates, and repositories are discovered and injected through CDI, so a CDI-managed class injects `jakarta.nosql.Template`, which provides the standard persistence operations:

```java
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.nosql.Template;

@ApplicationScoped
public class ProductService {

    @Inject
    Template template;
}
```

<span id="cdi-integration"></span>

### Step 3 — Persist and query {#step-3-persist-and-query}

Inside `ProductService`, insert, find, update and delete use the `Template` methods:

```java
Product keyboard = new Product("p-1", "Keyboard", new BigDecimal("49.90"), 25);

template.insert(keyboard);

Optional<Product> found = template.find(Product.class, "p-1");

template.update(new Product("p-1", "Keyboard", new BigDecimal("44.90"), 25));

template.delete(Product.class, "p-1");
```

Querying beyond lookup by identifier is covered by the [Fluent API](#fluent-api) and the [Query API](#query-api). Which operations succeed depends on the database; Key-Value databases, for example, primarily support identifier-based operations.

## Object Mapping {#object-mapping}

Jakarta NoSQL defines its own mapping semantics for NoSQL databases. Entities are plain Java classes described with a small set of annotations, as in [Step 1](#step-1-map-your-entity):

* `@Entity` marks the class as persistable.
* `@Id` identifies the attribute used as the entity's identifier (the key, in a Key-Value database).
* `@Column` marks an attribute to be persisted.
* `@Embeddable` maps a value object stored inside an entity, and `@Convert` applies an `AttributeConverter` to convert an attribute to and from its stored form.

This abstraction lets the same entity be persisted across supported database implementations, subject to provider capabilities and the differences between data models. See [Mapping Annotations](/docs/annotations.html) for the complete list.

## Standard Template {#standard-template}

<span id="the-template-api"></span>

`jakarta.nosql.Template` is the common foundation for persistence operations in Jakarta NoSQL. It provides `insert`, `update`, `find`, `delete`, and the [Fluent API](#fluent-api) and [Query API](#query-api) entry points (`select`, `delete`, `update`, `query`, and `typedQuery`), as shown in the [quickstart](#step-3-persist-and-query).

### NoSQL-specific capabilities {#nosql-specific-capabilities}

NoSQL databases expose capabilities that generic repository abstractions may not represent. Time to live (TTL) is a concise example:

```java
template.insert(product, Duration.ofMinutes(10));
```

Expiration is useful for caching and temporary application data. However, TTL behavior depends on the provider, and databases do not implement expiration in the same way. Some capabilities require specialized templates or extensions; for example, `KeyValueTemplate` offers `put(entity, ttl)`.

## Fluent API {#fluent-api}

Querying NoSQL databases becomes complicated when an application uses more than one technology. Each database exposes its own query language, driver, query builder, and operational semantics, so without a common abstraction developers must learn and maintain a different query-construction mechanism per integration.

Eclipse JNoSQL addresses this with a fluent Java query API integrated with Jakarta NoSQL's `Template`. Its main benefits are:

* **Expressiveness:** queries are readable Java method chains.
* **Consistency:** familiar operations are reused across supported NoSQL integrations.
* **Productivity:** less boilerplate than building database-specific query objects.
* **Composability:** filters, ordering, limits, and other supported operations can be combined.
* **Integration:** you query mapped Java entities instead of converting results into domain objects by hand.
* **Extensibility:** specialized, database-specific operations remain available when needed.

The Fluent API simplifies development; it does not make all NoSQL query languages interchangeable.

### Selecting entities {#selecting-entities}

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

### Composing conditions {#composing-conditions}

```java
List<Product> products = template.select(Product.class)
        .where("name").like("Keyboard%")
        .and("price").lte(new BigDecimal("150.00"))
        .result();
```

Conditions are combined with `and` and `or`. The available operators (`eq`, `gt`, `gte`, `lt`, `lte`, `like`, `between`, `in`, among others) are defined by Jakarta NoSQL, but which of them a database can execute, and how, depends on the provider.

### Deleting entities {#deleting-entities}

```java
template.delete(Product.class)
        .where("price").lt(new BigDecimal("10.00"))
        .execute();
```

The same style retrieves and deletes data. Bulk operations may have different semantics and limitations across providers.

### Relationship with Jakarta Data {#relationship-with-jakarta-data}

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

### Database abstraction {#database-abstraction}

Applications express query intent through Java APIs, and the implementation adapts the supported operations to the underlying database. Document and Wide-Column databases, for instance, may use different native query mechanisms, and not every operation is available for every database type. Many Key-Value databases primarily support identifier-based operations rather than filtering by arbitrary attributes.

### Specialized fluent operations {#specialized-fluent-operations}

The fluent style also appears in specialized models. The Vector API adds similarity-oriented operations:

```java
List<Article> articles = vectorTemplate.search(Article.class)
        .vector(queryVector)
        .limit(Limit.of(10))
        .result();
```

The common style keeps the API familiar while allowing model-specific capabilities. See the [Vector guide](/docs/vector.html) for the Vector API.

The fluent APIs above are Jakarta NoSQL and Eclipse JNoSQL Java APIs, distinct from the query language described in [Jakarta Query](/docs/jakarta-query.html).

## Query API {#query-api}

<span class="jd-badge">Since Jakarta NoSQL 1.1</span>

`Template.query` runs a textual query written in the Jakarta Common Query Language. The entity is inferred from the query string, and parameters are bound by name or position:

```java
List<Product> products = template
        .query("SELECT * FROM Product WHERE price > :min")
        .bind("min", new BigDecimal("100.00"))
        .result();

List<Product> cheap = template
        .typedQuery("SELECT * FROM Product WHERE price < :max", Product.class)
        .bind("max", new BigDecimal("10.00"))
        .result();
```

`typedQuery` returns a `TypedQuery<Product>`, so no result type has to be inferred by the caller. A database that cannot execute dynamic queries throws `UnsupportedOperationException`. For the query language itself, see [Jakarta Query](/docs/jakarta-query.html).

## Projections {#projections}

<span class="jd-badge">Since Jakarta NoSQL 1.1</span>

`@Projection` declares a Java type, usually a record, that holds only selected attributes of an entity instead of the whole entity:

```java
import jakarta.nosql.Projection;

@Projection(from = Product.class)
public record ProductSummary(String name, BigDecimal price) {
}
```

The `from` attribute names the entity the projection reads. For retrieving projections through a repository, see the examples in [Jakarta Data](/docs/jakarta-data.html#query-modifier-annotations).

## Database Model Templates {#database-model-templates}

<span class="jd-badge">JNoSQL Specialization</span>

Eclipse JNoSQL provides specialized templates that expose model-specific capabilities without forcing every database model into one universal interface. Every template shares the common `Template` operations and adds the capabilities of its database model:

| Template | Model |
|---|---|
| `KeyValueTemplate` | [Key-Value](/docs/key-value.html) |
| `DocumentTemplate` | [Document](/docs/document.html) |
| `ColumnTemplate` | [Wide-Column](/docs/column.html) |
| `GraphTemplate` | [Graph](/docs/graph.html) |
| `TimeSeriesTemplate` | [Time Series](/docs/time-series.html) |
| `VectorTemplate` | [Vector](/docs/vector.html) |

Inject the specialized template where those capabilities are needed, for example `@Inject VectorTemplate template;`. The levels shown in the overview describe increasing specialization, not a strict interface hierarchy.

## Provider-Specific Templates {#provider-specific-templates}

<span class="jd-badge">JNoSQL Specialization</span>

Some database providers add a template of their own for native queries and vendor-specific capabilities. These interfaces are present in [JNoSQL Databases](https://github.com/eclipse-jnosql/jnosql-databases), in the `mapping` package of each module (group `org.eclipse.jnosql.databases`):

| Database | Template | Extends |
| --- | --- | --- |
| ArangoDB | `ArangoDBTemplate` | `DocumentTemplate`, `GraphTemplate` |
| Cassandra | `CassandraTemplate` | `ColumnTemplate` |
| Couchbase | `CouchbaseTemplate` | `DocumentTemplate` |
| DynamoDB | `DynamoDBTemplate` | `DocumentTemplate` |
| Elasticsearch | `ElasticsearchTemplate` | `DocumentTemplate` |
| Hazelcast | `HazelcastTemplate` | `KeyValueTemplate` |
| MongoDB | `MongoDBTemplate` | `DocumentTemplate` |
| Neo4j | `Neo4JTemplate` | `GraphTemplate` |
| Oracle NoSQL | `OracleNoSQLTemplate` | `DocumentTemplate` |
| OrientDB | `OrientDBTemplate` | `DocumentTemplate` |
| ScyllaDB | `ScyllaDBTemplate` | `ColumnTemplate` |
| Solr | `SolrTemplate` | `DocumentTemplate` |
| Apache TinkerPop | `TinkerpopTemplate` | `GraphTemplate` |

A provider template is injected like any other template, and its operations are tied to that database. Not every provider has one; see [Supported Databases](/docs/supported_dbs.html). For native queries through repositories, see [Provider-Specific Repositories](/docs/jakarta-data.html#provider-specific-repositories).

## References {#references}

* [Jakarta NoSQL specification](https://jakarta.ee/specifications/nosql/)
* [Jakarta NoSQL source repository](https://github.com/jakartaee/nosql)
* [Eclipse JNoSQL](https://github.com/eclipse-jnosql/jnosql)
* [JNoSQL Databases](https://github.com/eclipse-jnosql/jnosql-databases)
