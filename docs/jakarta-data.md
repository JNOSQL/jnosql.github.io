---
layout: default
title: Jakarta Data
sort: 10
nav_title: Jakarta Data
nav_group: specifications
nav_icon: jakarta-data
---

<div class="home-decor" aria-hidden="true"></div>

<h1 class="spec-heading" id="jakarta-data">{% include icon.liquid name="jakarta-data" %}<span>Jakarta Data</span></h1>

<p class="jd-subtitle">Repository-oriented persistence for enterprise Java, with a simple and productive programming model for NoSQL databases.</p>

[Jakarta Data](https://github.com/jakartaee/data) standardizes repository-oriented persistence. You declare repository interfaces, and Eclipse JNoSQL provides their implementations, so common persistence code does not have to be written by hand. Which capabilities are available depends on the Jakarta Data and Eclipse JNoSQL versions you use and on the underlying database model and provider.

## Get Started in Three Steps {#getting-started}

{% include jakarta-data-steps.liquid %}

The steps below use a `Product` entity. You need a configured JNoSQL database provider and a CDI environment; see the [Minimum Requirements](/docs/minimum.html) and the guide for your database model ([Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html), or [Vector](/docs/vector.html)) for the dependencies and configuration.

### Step 1 — Map your entity {#step-1-map-your-entity}

Entities are mapped with the Jakarta NoSQL annotations `@Entity`, `@Id`, and `@Column`:

```java
import jakarta.nosql.Column;
import jakarta.nosql.Entity;
import jakarta.nosql.Id;

import java.math.BigDecimal;
import java.time.LocalDate;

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

    @Column
    private int minimumStock;

    @Column
    private String category;

    @Column
    private LocalDate expirationDate;

    Product() {
    }

    public Product(String id, String name, BigDecimal price, int stock,
                   int minimumStock, String category, LocalDate expirationDate) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
        this.minimumStock = minimumStock;
        this.category = category;
        this.expirationDate = expirationDate;
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public int getStock() {
        return stock;
    }

    public int getMinimumStock() {
        return minimumStock;
    }

    public String getCategory() {
        return category;
    }

    public LocalDate getExpirationDate() {
        return expirationDate;
    }
}
```

See [Jakarta NoSQL](/docs/jakarta-nosql.html#object-mapping) and the [Mapping Annotations](/docs/annotations.html) reference for the mapping details.

### Step 2 — Create a repository {#step-2-create-a-repository}

Declare an interface annotated with `@Repository`. Extending `BasicRepository` provides `save`, `findById`, and other common operations, and a method such as `findByCategory` is a derived query built from its name:

```java
import jakarta.data.repository.BasicRepository;
import jakarta.data.repository.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    List<Product> findByCategory(String category);
}
```

You do not write an implementation: Eclipse JNoSQL provides it automatically.

### Step 3 — Inject and use {#step-3-inject-and-use}

Inject the repository into a CDI-managed class:

```java
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@ApplicationScoped
public class ProductService {

    @Inject
    ProductRepository repository;

    public void run() {
        Product keyboard = new Product("p-1", "Keyboard", new BigDecimal("49.90"),
                25, 5, "peripherals", LocalDate.of(2030, 1, 1));

        repository.save(keyboard);

        Optional<Product> byId = repository.findById("p-1");
        List<Product> peripherals = repository.findByCategory("peripherals");
    }
}
```

Support for queries beyond lookup by identifier depends on the capabilities of the database; see [Database Capabilities](#database-capabilities).

## Key Features {#key-features}

Explore the core Jakarta Data capabilities with Eclipse JNoSQL.

<div class="jd-layout"><div class="jd-layout-grid">
{% include jakarta-data-features.liquid %}
{% include jakarta-data-capabilities.liquid %}
</div></div>

## Repositories {#repositories}

A Jakarta Data repository is an interface whose implementation is provided by Eclipse JNoSQL. This removes most of the persistence boilerplate:

```java
@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    List<Product> findByName(String name);

    List<Product> findByPriceLessThan(BigDecimal price);
}
```

`BasicRepository` provides common operations such as `save`, `findById`, and `deleteById`:

```java
@Inject
ProductRepository repository;

repository.save(new Product("p-1", "Keyboard", new BigDecimal("49.90"),
        25, 5, "peripherals", LocalDate.of(2030, 1, 1)));

Optional<Product> byId = repository.findById("p-1");
List<Product> byName = repository.findByName("Keyboard");
```

Repositories are built on entities mapped with the Jakarta NoSQL annotations; see [Jakarta NoSQL](/docs/jakarta-nosql.html#object-mapping) and the [Mapping Annotations](/docs/annotations.html) reference.

## Repository Annotations {#repository-annotations}

Repository methods can be declared with annotations such as `@Find`, `@Insert`, `@Update`, `@Delete`, `@Save`, and `@First` to describe persistence operations and query modifiers instead of relying on method names. Detailed documentation of each annotation, with its version availability, will be added to this section.

## Query Methods {#query-methods}

`findByName` and `findByPriceLessThan` above are derived queries built from the method name. Support for queries beyond lookup by identifier depends on the capabilities of the underlying database model and provider; a Key-Value database, for instance, does not generally support querying by arbitrary attributes.

For queries that are not expressed well in a method name, annotate the method with `@Query` and write the query in the Jakarta Data Query Language (JDQL), using named parameters:

```java
@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    @Query("WHERE price < :max")
    List<Product> cheaperThan(@Param("max") BigDecimal max);
}
```

The common query language shared across the Jakarta persistence specifications is described in [Jakarta Query](/docs/jakarta-query.html).

## Pagination {#pagination}

Pagination and sorting use the standard Jakarta Data types. A repository method can accept a `PageRequest` and an `Order` and return a `Page`:

```java
@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    Page<Product> findByPriceLessThan(BigDecimal price, PageRequest pageRequest, Order<Product> order);
}
```

Jakarta Data supports offset-based and cursor-based pagination. Further documentation and examples for both will be added to this section.

## Special Parameters {#special-parameters}

Special parameters let a call control the query dynamically: `Limit` restricts the number of results, `Sort` and `Order` define the ordering, and `PageRequest` selects a page. The `Limit` type is also used in the Vector API examples in the [Vector guide](/docs/vector.html).

## Constraints {#constraints}

<span class="jd-badge">Since Jakarta Data 1.1</span>

Constraints such as `AtLeast`, `AtMost`, and `Between` express type-safe conditions on repository method parameters. Detailed documentation will be added to this section.

## Restrictions {#restrictions}

<span class="jd-badge">Since Jakarta Data 1.1</span>

Restrictions build dynamic, type-safe predicates using the static metamodel. Detailed documentation will be added to this section.

## Repository Specializations {#repository-specializations}

<span class="jd-badge">JNoSQL Extension</span>

Eclipse JNoSQL extends Jakarta Data with repository capabilities specific to some database models, such as vector similarity search and time series operations. See the [Vector](/docs/vector.html) and [Time Series](/docs/time-series.html) guides.

## References {#references}

* [Jakarta Data specification](https://github.com/jakartaee/data)
* [Jakarta NoSQL](/docs/jakarta-nosql.html), including the [Template API](/docs/jakarta-nosql.html#the-template-api) as an alternative to repositories
* [Jakarta Query](/docs/jakarta-query.html)
* [Mapping Annotations](/docs/annotations.html)
* [Minimum Requirements](/docs/minimum.html) and [Supported Databases](/docs/supported_dbs.html)
