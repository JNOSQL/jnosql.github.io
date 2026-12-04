---
layout: default
title: Jakarta Data
sort: 10
nav_title: Jakarta Data
nav_group: specifications
nav_icon: jakarta-data
---

<h1 class="spec-heading" id="jakarta-data">{% include icon.liquid name="jakarta-data" %}<span>Jakarta Data</span></h1>

[Jakarta Data](https://github.com/jakartaee/data) standardizes repository-oriented persistence. Eclipse JNoSQL implements it, so you declare an interface and the framework provides the implementation. Whether a given capability is available in a particular release, and how a database executes it, depend on the version and on the underlying database model and provider.

* **Repository interfaces:** declare an interface and let JNoSQL provide the implementation.
* **Derived queries:** queries built from method names such as `findByName`.
* **Query capabilities:** annotation-based queries (`@Query`) and the Jakarta Data Query Language (JDQL), including named parameters.
* **Pagination and sorting:** through the standard `Limit`, `Sort`, and `PageRequest` types.

## Repositories

A Jakarta Data repository is an interface whose implementation is provided by Eclipse JNoSQL. This removes most of the persistence boilerplate:

```java
@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    List<Product> findByName(String name);

    List<Product> findByPriceLessThan(BigDecimal price);
}
```

The entity is mapped with the Jakarta NoSQL annotations; see [Jakarta NoSQL](/docs/jakarta-nosql.html#object-mapping) and the [Mapping Annotations](/docs/annotations.html) reference.

## BasicRepository and CRUD operations

`BasicRepository` provides common operations such as `save`, `findById`, and `deleteById`:

```java
@Inject
ProductRepository repository;

repository.save(new Product("p-1", "Keyboard", new BigDecimal("49.90")));

Optional<Product> byId = repository.findById("p-1");
List<Product> byName = repository.findByName("Keyboard");
```

## Derived queries

`findByName` is a derived query built from the method name. Support for queries beyond lookup by identifier depends on the capabilities of the underlying database model and provider; a Key-Value database, for instance, does not generally support querying by arbitrary attributes.

## Query annotations

For queries that are not expressed well in a method name, annotate the method with `@Query` and write the query in the Jakarta Data Query Language (JDQL), using named parameters:

```java
@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    @Query("WHERE price < :max")
    List<Product> cheaperThan(@Param("max") BigDecimal max);
}
```

JDQL is the Jakarta Data query language. The common query language shared across the Jakarta persistence specifications is described in [Jakarta Query](/docs/jakarta-query.html).

## Sorting and pagination

Sorting and pagination use the standard Jakarta Data types:

```java
@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    Page<Product> findByPriceLessThan(BigDecimal price, PageRequest pageRequest, Order<Product> order);
}
```

The `Limit` type restricts the number of results, as in the Vector API examples in the [Vector guide](/docs/vector.html).

## Relationship with Jakarta NoSQL

Jakarta Data repositories and the Jakarta NoSQL Fluent API are complementary; neither universally replaces the other.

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

Repositories favor declarative persistence, while the Fluent API gives direct control over supported query construction. See [Jakarta NoSQL](/docs/jakarta-nosql.html#fluent-api-simplifying-nosql-queries).

## Repositories by database model

Repository examples for each model are in the guides: [Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html), and [Vector](/docs/vector.html). The specification source is [jakartaee/data](https://github.com/jakartaee/data).
