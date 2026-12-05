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

Jakarta NoSQL defines its own mapping semantics for NoSQL databases. Entities are plain Java classes described with a small set of annotations, as in [Step 1](#step-1-map-your-entity). This abstraction lets the same entity be persisted across supported database implementations, subject to provider capabilities and the differences between data models.

| Annotation | Purpose | Origin |
| --- | --- | --- |
| `@Entity` | Declare a persistent entity | Jakarta NoSQL |
| `@Id` | Identify an entity | Jakarta NoSQL |
| `@Column` | Map an attribute | Jakarta NoSQL |
| `@MappedSuperclass` | Reuse persistent attributes in subclasses | Jakarta NoSQL |
| `@Embeddable` | Represent a value object stored with its owner | Jakarta NoSQL |
| `@Convert` | Apply an `AttributeConverter` to an attribute | Jakarta NoSQL |
| `@Database` | Select the database model and provider of an injected template | Eclipse JNoSQL (CDI qualifier) |

The Jakarta NoSQL annotations are in the `jakarta.nosql` package. `@Database` is not a mapping annotation but an Eclipse JNoSQL CDI qualifier. Inheritance, discriminators, converters and `@Projection` are covered in [Mapping Annotations](/docs/annotations.html).

### Basic entity mapping

The `Product` entity from [Step 1](#step-1-map-your-entity) is the basic case: `@Entity`, `@Id` and `@Column` are enough. By default the entity is stored under its simple class name and each attribute under its own name.

### Different stored names

Give `@Entity` or `@Column` a value to choose the stored name:

```java
@Entity("products")
public class Product {

    @Id
    private String id;

    @Column("unit_price")
    private BigDecimal price;

    // other attributes omitted
}
```

Queries still refer to the Java attribute name (`price`), which the implementation maps to `unit_price`.

### Embedded value objects

`@Embeddable` describes a value object without identity. Its `@Column` attributes are stored with the owning entity:

```java
@Embeddable
public class ProductDetails {

    @Column
    private String manufacturer;

    @Column
    private String warranty;
}

@Entity
public class Product {

    @Id
    private String id;

    @Column
    private ProductDetails details;
}
```

### Attribute converters

An `AttributeConverter<X, Y>` converts an attribute of type `X` to a storable type `Y`. Declare it with `@Converter` and select it with `@Convert`:

```java
import jakarta.nosql.AttributeConverter;
import jakarta.nosql.Converter;

public record Sku(String value) {
}

@Converter
public class SkuConverter implements AttributeConverter<Sku, String> {

    @Override
    public String convertToDatabaseColumn(Sku attribute) {
        return attribute == null ? null : attribute.value();
    }

    @Override
    public Sku convertToEntityAttribute(String dbData) {
        return dbData == null ? null : new Sku(dbData);
    }
}

@Entity
public class Product {

    @Id
    private String id;

    @Column
    @Convert(SkuConverter.class)
    private Sku sku;
}
```

Embedding strategies, `@MappedSuperclass` and inheritance are described in [Mapping Annotations](/docs/annotations.html).

## Standard Template {#standard-template}

<span id="the-template-api"></span>

`jakarta.nosql.Template` provides common persistence operations without a repository interface. Inject it in any CDI-managed class:

```java
import jakarta.inject.Inject;
import jakarta.nosql.Template;

@Inject
Template template;
```

Everything in this section belongs to the standard `Template` interface unless it is marked as an Eclipse JNoSQL specialization.

| Operation | Purpose | Returns |
| --- | --- | --- |
| `insert(entity)` | Persist a new entity | The inserted entity |
| `insert(entities)` | Persist several entities | `Iterable` of inserted entities |
| `insert(entity, ttl)` | Persist an entity with a time to live | The inserted entity |
| `insert(entities, ttl)` | Persist several entities with a time to live | `Iterable` of inserted entities |
| `update(entity)` | Modify an existing entity | The updated entity |
| `update(entities)` | Modify several existing entities | `Iterable` of updated entities |
| `find(type, id)` | Retrieve an entity by identifier | `Optional` of the entity |
| `delete(entity)` | Delete an entity | `void` |
| `delete(entities)` | Delete several entities | `void` |
| `delete(type, id)` | Delete an entity by identifier | `void` |
| `select(type)`, `delete(type)`, `update(type)` | Start a fluent query | See [Fluent API](#fluent-api) |
| `query(text)`, `typedQuery(text, type)` | Run a textual query | See [Query API](#query-api) |

### Insert

```java
Product keyboard = new Product("p-1", "Keyboard", new BigDecimal("49.90"), 25);

Product saved = template.insert(keyboard);
```

Continue with the returned instance, because it contains any generated or incremented values. What happens when the identifier already exists depends on the database: it may reject the insert, overwrite, or upsert.

### Update

```java
Product updated = template.update(
        new Product("p-1", "Keyboard", new BigDecimal("44.90"), 25));
```

`update` modifies an entity that already exists; it is not an upsert. Databases that distinguish updates from inserts ignore non-matching entities instead of raising an error.

### Find

```java
Optional<Product> found = template.find(Product.class, "p-1");

Product product = template.find(Product.class, "p-1")
        .orElseThrow(() -> new IllegalStateException("Product p-1 not found"));
```

`find` returns `Optional.empty()` when no entity has the identifier.

### Delete

```java
template.delete(Product.class, "p-1");

template.delete(product);
```

`delete(type, id)` removes the entity with the given identifier, and `delete(entity)` removes the given instance.

### Multiple entities

`insert`, `update` and `delete` also accept an `Iterable`:

```java
List<Product> products = List.of(
        new Product("p-2", "Mouse", new BigDecimal("19.90"), 40),
        new Product("p-3", "Monitor", new BigDecimal("199.00"), 10));

Iterable<Product> saved = template.insert(products);

Iterable<Product> updated = template.update(saved);

template.delete(products);
```

The returned `Iterable` keeps the order of the input. A bulk call is a convenience, not a transaction: the API does not require it to be atomic, and partial effects depend on the database.

### Time to live {#nosql-specific-capabilities}

The standard `insert` overloads accept a `Duration` after which the database may expire the entity:

```java
template.insert(keyboard, Duration.ofMinutes(10));

template.insert(products, Duration.ofHours(1));
```

Expiration is useful for caches and temporary data, but it is optional. A provider may throw `UnsupportedOperationException` when it has no per-entity expiration, may round the duration to a coarser unit, or may not apply it, so check the provider documentation. This is a Jakarta NoSQL operation. As an Eclipse JNoSQL specialization, `KeyValueTemplate` also offers `put(entity, ttl)`; see the [Key-Value guide](/docs/key-value.html).

## Fluent API {#fluent-api}

The Fluent API builds queries from Java method chains instead of query strings or database-specific query objects. Its entry points, `select`, `delete` and `update`, are part of the standard `jakarta.nosql.Template`, so no specialized template is needed:

```java
@Inject
Template template;
```

You query mapped entities and receive mapped instances, with no manual conversion. The API is portable in style, not in capability: it does not make every NoSQL query language interchangeable, and what a database can execute is described in [Database limitations](#database-abstraction). Specialized templates add model-specific fluent operations, such as the Eclipse JNoSQL [vector search](#specialized-fluent-operations).

### Selecting entities {#selecting-entities}

```java
List<Product> products = template.select(Product.class).result();

List<Product> keyboards = template.select(Product.class)
        .where("name").eq("Keyboard")
        .result();
```

`select(Product.class)` selects `Product` entities and `where` adds a condition. Attribute names are the Java attribute names (such as `price`), which the implementation maps to the stored names. `id` always refers to the identifier. `result()` is generic, so assign it to a typed variable.

### Conditions {#conditions}

`where(attribute)` and the connectors `and(attribute)` and `or(attribute)` return a condition with these methods:

| Method | Meaning |
| --- | --- |
| `eq(value)` | Equal to |
| `gt(value)` | Greater than |
| `gte(value)` | Greater than or equal to |
| `lt(value)` | Less than |
| `lte(value)` | Less than or equal to |
| `between(a, b)` | Between two values |
| `in(values)` | Equal to any value of an `Iterable` |
| `like(text)` | Matches a text pattern |
| `contains(text)` | Contains the text |
| `startsWith(text)` | Starts with the text |
| `endsWith(text)` | Ends with the text |
| `not()` | Negates the next condition |

```java
template.select(Product.class).where("name").eq("Keyboard").result();
template.select(Product.class).where("stock").gt(0).result();
template.select(Product.class).where("stock").gte(5).result();
template.select(Product.class).where("stock").lt(5).result();
template.select(Product.class).where("price").lte(new BigDecimal("10.00")).result();
template.select(Product.class)
        .where("price")
        .between(new BigDecimal("10.00"), new BigDecimal("50.00"))
        .result();
template.select(Product.class)
        .where("category").in(List.of("peripherals", "audio")).result();
template.select(Product.class).where("name").like("Key%").result();
template.select(Product.class).where("name").contains("board").result();
template.select(Product.class).where("name").startsWith("Key").result();
template.select(Product.class).where("name").endsWith("board").result();
template.select(Product.class).where("category").not().eq("legacy").result();
```

There is no separate not-equal method; use `not().eq(value)`. The fluent API has no null-check methods.

### Combining conditions {#composing-conditions}

Chain conditions with `and` and `or`, and negate one with `not()`:

```java
List<Product> available = template.select(Product.class)
        .where("category").eq("peripherals")
        .and("stock").gt(0)
        .result();

List<Product> candidates = template.select(Product.class)
        .where("category").eq("audio")
        .or("category").eq("peripherals")
        .result();

List<Product> current = template.select(Product.class)
        .where("category").not().eq("legacy")
        .and("name").like("Key%")
        .result();
```

Conditions are added one after another; the fluent API has no grouping for nested conditions, so use the [Query API](#query-api) for expressions that need them.

### Sorting and limits {#sorting-and-limits}

```java
List<Product> cheapestFirst = template.select(Product.class)
        .where("stock").gt(0)
        .orderBy("price").asc()
        .orderBy("id").asc()
        .result();

List<Product> mostExpensive = template.select(Product.class)
        .orderBy("price").desc()
        .limit(5)
        .result();

List<Product> thirdPage = template.select(Product.class)
        .orderBy("name").asc()
        .skip(20)
        .limit(10)
        .result();
```

`orderBy` can be repeated for several attributes, `skip` is the offset and `limit` is the maximum number of results; both take a `long`. This API does not use the Jakarta Data `Sort` or `Limit` types. Without a total order, the same query may return rows in a different order between calls, so finish with a unique attribute such as `id` when paging.

### Query execution {#query-execution}

| Method | Returns | Empty result |
| --- | --- | --- |
| `result()` | `List` | Empty list |
| `singleResult()` | `Optional` | `Optional.empty()` |
| `stream()` | `Stream` | Empty stream |
| `count()` | `long` | `0` |

```java
List<Product> list = template.select(Product.class).where("stock").eq(0).result();

Optional<Product> one = template.select(Product.class).where("id").eq("p-1").singleResult();

long outOfStock = template.select(Product.class).where("stock").eq(0).count();

try (Stream<Product> stream = template.select(Product.class).where("stock").gt(0).stream()) {
    stream.map(Product::getName).forEach(System.out::println);
}
```

`singleResult()` throws `jakarta.data.exceptions.NonUniqueResultException` when more than one entity matches. Close a stream when you finish with it.

### Deleting entities {#deleting-entities}

```java
template.delete(Product.class)
        .where("stock").eq(0)
        .and("category").eq("legacy")
        .execute();
```

Use a restrictive predicate: without `where`, the delete targets every entity of the type. Support for conditional deletion, and its semantics, depend on the database.

### Updating entities {#updating-entities}

```java
template.update(Product.class)
        .set("stock").to(0)
        .where("category").eq("legacy")
        .execute();
```

Update semantics depend on the database; a Key-Value database that supports only key-based updates throws `UnsupportedOperationException`.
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

### Database limitations {#database-abstraction}

The same template programming model does not guarantee identical query capabilities across databases. Applications express query intent in Java, and the implementation adapts the supported operations to the underlying database. A pure Key-Value database, for example, supports identifier-based access rather than arbitrary attribute filtering: its fluent API rejects `and`, `or`, `not`, text predicates, sorting, `skip` and `limit` with `UnsupportedOperationException`. See the [Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html) and [Vector](/docs/vector.html) guides, and the [query capabilities reference](https://github.com/eclipse-jnosql/jnosql-databases/blob/main/docs/query-capabilities.adoc) for per-database support.

### Specialized fluent operations {#specialized-fluent-operations}

The fluent style also appears in specialized models. As an Eclipse JNoSQL specialization, `VectorTemplate` adds similarity-oriented operations that are not part of the standard `Template`:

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
