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

A Jakarta Data repository is an interface annotated with `@Repository`. Eclipse JNoSQL provides its implementation, which removes most of the persistence boilerplate. What the repository exposes depends on what it extends:

| Approach | Declaration | Use it when |
| --- | --- | --- |
| [BasicRepository](#basicrepository) | `extends BasicRepository<Product, String>` | You need to save, find, and delete entities. |
| [CrudRepository](#crudrepository) | `extends CrudRepository<Product, String>` | You also need explicit insert and update operations. |
| [Custom repository](#custom-repositories) | Extends nothing | You want to expose only the operations your domain needs. |

Repositories are built on entities mapped with the Jakarta NoSQL annotations; see [Jakarta NoSQL](/docs/jakarta-nosql.html#object-mapping) and the [Mapping Annotations](/docs/annotations.html) reference. The examples reuse the `Product` entity from [Step 1](#step-1-map-your-entity). Which operations succeed also depends on the database model; see [Database Capabilities](#database-capabilities).

### BasicRepository {#basicrepository}

`BasicRepository<T, K>` provides the common operations for an entity `T` with identifier type `K`. Extend it and add your own [query methods](#query-methods):

```java
import jakarta.data.repository.BasicRepository;
import jakarta.data.repository.Repository;

@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    List<Product> findByName(String name);

    List<Product> findByPriceLessThan(BigDecimal price);
}
```

| Method | Description |
| --- | --- |
| `save(entity)` / `saveAll(entities)` | Inserts the entity, or updates it if one with the same identifier already exists. |
| `findById(id)` | Returns an `Optional` with the entity, or an empty `Optional`. |
| `findAll()` | Returns a `Stream` of all entities. |
| `findAll(pageRequest, order)` | Returns a `Page` of entities; see [Pagination](#pagination). |
| `deleteById(id)` | Deletes the entity with the identifier. |
| `delete(entity)` / `deleteAll(entities)` | Deletes the given entities. |

```java
@Inject
ProductRepository repository;

Product keyboard = new Product("p-1", "Keyboard", new BigDecimal("49.90"),
        25, 5, "peripherals", LocalDate.of(2030, 1, 1));

Product saved = repository.save(keyboard);
Optional<Product> byId = repository.findById("p-1");
List<String> names = repository.findAll().map(Product::getName).toList();
Page<Product> firstPage = repository.findAll(PageRequest.ofSize(10), Order.by(Sort.asc("name")));

repository.deleteById("p-1");
```

`findAll()` is not available on Key-Value and Wide-Column databases, which raise `UnsupportedOperationException`.

### CrudRepository {#crudrepository}

`CrudRepository<T, K>` extends `BasicRepository` and adds explicit `insert` and `update` operations, in single and list forms:

```java
import jakarta.data.repository.CrudRepository;
import jakarta.data.repository.Repository;

@Repository
public interface ProductRepository extends CrudRepository<Product, String> {
}
```

In the following snippet, `keyboard` and `mouse` are `Product` instances:

```java
Product inserted = repository.insert(keyboard);
List<Product> insertedAll = repository.insertAll(List.of(keyboard, mouse));

Product updated = repository.update(keyboard);
List<Product> updatedAll = repository.updateAll(List.of(keyboard, mouse));

Product saved = repository.save(keyboard);

repository.deleteById("p-1");
List<Product> everything = repository.findAll().toList();
```

The three write operations differ in intent:

* **`insert`** adds a new entity.
* **`update`** modifies an entity that already exists.
* **`save`** inserts the entity if its identifier is not in the database and updates it otherwise, so use it when you do not know which case applies.

The strictness of these operations depends on the database. On a database with ACID transactions, inserting an existing identifier raises `EntityExistsException`, and updating a missing entity raises `OptimisticLockingFailureException`. On databases that follow the BASE model or write by key, neither exception is raised and `insert` and `update` can behave the same. Do not assume identical upsert or transactional semantics across databases.

### Custom repositories {#custom-repositories}

A repository does not have to extend `BasicRepository` or `CrudRepository`. A custom repository declares only the methods the application needs, using the [repository annotations](#repository-annotations). Eclipse JNoSQL infers the entity from the method signatures.

```java
@Repository
public interface ProductCatalog {

    @Insert
    Product register(Product product);

    @Find
    Optional<Product> find(@By(By.ID) String id);

    @Find
    List<Product> inCategory(@By("category") String category);
}
```

`ProductCatalog` can register and look up products but has no delete or update operation, and it does not expose `findAll`. This keeps the persistence API aligned with the domain and prevents callers from performing operations the application does not intend to support.

## Repository Annotations {#repository-annotations}

Annotations declare what a repository method does. Operation annotations (`@Insert`, `@Update`, `@Save`, `@Delete`, `@Find`, `@Query`) are mutually exclusive on a method; the other annotations refine the operation. The *Since* column is shown only for annotations introduced after Jakarta Data 1.0.

| Annotation | Purpose | Since |
| --- | --- | --- |
| `@Repository` | Declare a repository | |
| `@Find` | Retrieve entities | |
| `@Insert` | Insert entities | |
| `@Update` | Update existing entities | |
| `@Save` | Persist entities (insert or update) | |
| `@Delete` | Delete entities | |
| `@Query` | Declare an explicit query | |
| `@Param` | Bind a method parameter to a named query parameter | |
| `@By` | Associate a parameter with an entity attribute | |
| `@OrderBy` | Define static ordering | |
| `@First` | Define a static result limit | Jakarta Data 1.1 |
| `@Is` | Associate a parameter with a constraint | Jakarta Data 1.1 |
| `@Select` | Define a projection | Jakarta Data 1.1 |

Eclipse JNoSQL supports every annotation in the table; the examples below were checked against the Jakarta Data 1.1.0-M4 API and the JNoSQL repository tests. The 1.1 annotations require a JNoSQL release built on Jakarta Data 1.1. The one 1.1 option JNoSQL does not apply is `nullOrdering` on `@OrderBy`; do not rely on it.

### Operation annotations {#operation-annotations}

The examples use a custom `ProductRepository` that exposes only the operations it declares:

```java
import jakarta.data.repository.By;
import jakarta.data.repository.Delete;
import jakarta.data.repository.Find;
import jakarta.data.repository.Insert;
import jakarta.data.repository.Repository;
import jakarta.data.repository.Save;
import jakarta.data.repository.Update;

@Repository
public interface ProductRepository {

    @Find
    List<Product> inCategory(@By("category") String category);

    @Insert
    Product insert(Product product);

    @Update
    Product update(Product product);

    @Save
    Product save(Product product);

    @Delete
    void delete(Product product);

    @Delete
    void deleteAll(List<Product> products);

    void deleteById(String id);

    long deleteByStock(int stock);
}
```

* **`@Find`** retrieves entities that match the parameters. Each parameter maps to an entity attribute by name, or through `@By`. The method name is free. It may return the entity, `Optional`, an array, a `List`, a `Stream`, or a `Page`.
* **`@Insert`** adds new entities. The method takes one entity, a `List`, or an array, and returns `void` or the same type it received. Which entity the repository manages is inferred from the signatures.
* **`@Update`** modifies entities that already exist, matched by identifier, with the same parameter and return rules as `@Insert`.
* **`@Save`** inserts or updates each entity depending on whether its identifier exists, with the same parameter and return rules.
* **`@Delete`** removes the given entity or entities and returns `void`.

See [insert, update, and save](#crudrepository) for how these behave across databases. `deleteById` and `deleteByStock` are not annotations but [derived delete methods](#derived-queries), the way to delete by identifier or another attribute value in a custom repository.

### Query modifier annotations {#query-modifier-annotations}

These annotations refine `@Find` and `@Query` methods. They can be grouped in one repository:

```java
import jakarta.data.constraint.AtMost;
import jakarta.data.constraint.GreaterThan;
import jakarta.data.constraint.Like;
import jakarta.data.repository.Is;
import jakarta.data.repository.First;
import jakarta.data.repository.OrderBy;
import jakarta.data.repository.Select;

@Repository
public interface ProductSearch {

    // @By: the parameter name does not have to match the attribute name
    @Find
    List<Product> inCategory(@By("category") String productCategory);

    // @OrderBy: repeatable, ascending unless descending = true
    @Find
    @OrderBy("category")
    @OrderBy(value = "price", descending = true)
    List<Product> catalog();

    // @First: a static limit of results
    @Find
    @First(10)
    @OrderBy(value = "price", descending = true)
    List<Product> tenMostExpensive();

    // @Select: returns a single attribute instead of the entity
    @Find(Product.class)
    @Select("name")
    List<String> names(@By("category") String category);

    // @Is: compare with a constraint instead of equality
    @Find
    List<Product> inStockAbove(@By("stock") @Is(GreaterThan.class) int minimum);

    @Find
    List<Product> pricedAtMost(@By("price") @Is(AtMost.class) BigDecimal maximum);

    @Find
    List<Product> search(@By("name") @Is(Like.class) String pattern);
}
```

* **`@By`** maps a parameter to an entity attribute. Use `@By(By.ID)` to refer to the identifier regardless of its attribute name.
* **`@OrderBy`** sorts results statically. Repeat it to sort by several attributes; earlier annotations take precedence.
* **`@First`** returns at most the given number of results (default `1`). `tenMostExpensive` combines it with `@OrderBy` to return the ten most expensive products. `@First` cannot be combined with a `Limit` or `PageRequest` parameter, or with the `First` keyword in a method name. Use the dynamic parameters described in [Pagination](#pagination) and [Special Parameters](#special-parameters) when the limit varies per call.
* **`@Select`** returns one entity attribute, or several when the method returns a `@Projection` record. `@Find(Product.class)` names the entity when the return type does not identify it. See [projections with `@Query`](#explicit-queries) for a record example.
* **`@Is`** compares an attribute with a `Constraint` such as `GreaterThan`, `AtMost`, or `Like` instead of equality, and works together with `@By`. See [Constraints](#constraints) for the available constraints.

A projection record looks like this:

```java
import jakarta.nosql.Projection;

@Projection
public record ProductSummary(String name, BigDecimal price) {
}

@Find(Product.class)
@Select("name")
@Select("price")
List<ProductSummary> summaries(@By("category") String category);
```

Not every database can filter by an arbitrary attribute or sort; see [Database Capabilities](#database-capabilities).

## Query Methods {#query-methods}

Query methods retrieve entities by criteria. Jakarta Data offers two approaches: derived queries built from the method name, and explicit queries written with `@Query`. A third option, parameter-based `@Find` methods, is covered in [Repository Annotations](#query-modifier-annotations).

Support for queries beyond lookup by identifier depends on the capabilities of the underlying database model and provider; a Key-Value database, for instance, does not generally support querying by arbitrary attributes. See [Database Capabilities](#database-capabilities).

### Derived queries {#derived-queries}

Jakarta Data derives the query from the method name: a prefix such as `findBy`, the entity attributes, and keywords that describe the comparison. `findByName` and `findByPriceLessThan` are derived queries:

```java
@Repository
public interface ProductRepository extends BasicRepository<Product, String> {

    List<Product> findByName(String name);

    List<Product> findByPriceLessThan(BigDecimal price);

    List<Product> findByCategoryAndStockGreaterThan(String category, int stock);

    List<Product> findByPriceBetween(BigDecimal minimum, BigDecimal maximum);

    List<Product> findByCategoryIn(List<String> categories);

    List<Product> findByNameStartsWith(String prefix);

    List<Product> findByCategoryOrderByPriceDesc(String category);

    List<Product> findFirst10ByCategoryOrderByPriceDesc(String category);

    long countByCategory(String category);

    boolean existsByName(String name);

    void deleteByCategory(String category);
}
```

| Pattern | Keyword | Example |
| --- | --- | --- |
| Equality | none, or `Equals` | `findByName(String name)` |
| Not equal | `NotEquals` | `findByNameNotEquals(String name)` |
| Less than | `LessThan`, `LessThanEqual` | `findByPriceLessThan(BigDecimal price)` |
| Greater than | `GreaterThan`, `GreaterThanEqual` | `findByStockGreaterThan(int stock)` |
| Range | `Between` | `findByPriceBetween(BigDecimal minimum, BigDecimal maximum)` |
| Membership | `In` | `findByCategoryIn(List<String> categories)` |
| Text matching | `Like`, `Contains`, `StartsWith`, `EndsWith` | `findByNameStartsWith(String prefix)` |
| Combine conditions | `And`, `Or` | `findByCategoryAndStockGreaterThan(String category, int stock)` |
| Ordering | `OrderBy`, with `Asc` or `Desc` | `findByCategoryOrderByPriceDesc(String category)` |
| Limit results | `First`, optionally with a number | `findFirst10ByCategoryOrderByPriceDesc(String category)` |
| Count | `countBy` | `countByCategory(String category)` |
| Existence | `existsBy` | `existsByName(String name)` |
| Delete | `deleteBy` | `deleteByCategory(String category)` |

Parameters are passed in the order the attributes appear in the method name, and `Between` takes two. Calling them is ordinary Java:

```java
List<Product> cheap = repository.findByPriceLessThan(new BigDecimal("20.00"));
List<Product> restock = repository.findByCategoryAndStockGreaterThan("peripherals", 10);
List<Product> topTen = repository.findFirst10ByCategoryOrderByPriceDesc("peripherals");
long peripherals = repository.countByCategory("peripherals");
repository.deleteByCategory("discontinued");
```

Method names become hard to read as conditions are added. When a name grows long, switch to [`@Query`](#explicit-queries) or `@Find`, or build the criteria with [Restrictions](#restrictions). A method name cannot be combined with `@First`: use the `First` keyword *or* the annotation.

### Explicit queries with @Query {#explicit-queries}

Annotate a method with `@Query` to write the query yourself. Use named parameters such as `:category`, bound with `@Param`, or ordinal parameters such as `?1`; the two styles cannot be mixed in one query.

```java
import jakarta.data.repository.Param;
import jakarta.data.repository.Query;

@Repository
public interface ProductQueries extends BasicRepository<Product, String> {

    // A simple WHERE query with a named parameter
    @Query("FROM Product WHERE category = :category")
    List<Product> inCategory(@Param("category") String category);

    // Multiple predicates
    @Query("FROM Product WHERE category = :category AND stock < :stock AND price <= :price")
    List<Product> lowStockInCategory(@Param("category") String category,
                                     @Param("stock") int stock,
                                     @Param("price") BigDecimal price);

    // Ordering, with an ordinal parameter
    @Query("FROM Product WHERE category = ?1 ORDER BY price DESC, name")
    List<Product> inCategoryByPrice(String category);

    // A projection of one attribute
    @Query("SELECT name FROM Product WHERE category = :category")
    List<String> names(@Param("category") String category);

    // A projection of several attributes into a record
    @Query("SELECT name, price FROM Product WHERE category = :category")
    List<ProductSummary> summaries(@Param("category") String category);

    // Update and delete statements
    @Query("UPDATE Product SET price = :price WHERE id = :id")
    void updatePrice(@Param("id") String id, @Param("price") BigDecimal price);

    @Query("DELETE FROM Product WHERE stock = 0")
    void removeOutOfStock();
}
```

`ProductSummary` is the `@Projection` record shown in [Repository Annotations](#query-modifier-annotations). A `SELECT` query returns the entity, a single attribute, or a record; update and delete queries return `void`. The `FROM` clause may be omitted when the entity is known from the repository, and `@First` can limit the results of a query; see [Repository Annotations](#query-modifier-annotations).

Jakarta Data 1.0 introduced the Jakarta Data Query Language (JDQL) for these strings. From Jakarta Data 1.1 the query language is the Jakarta Common Query Language (JCQL), defined by the Jakarta Query specification so that Jakarta Data and Jakarta NoSQL share one language. A provider is not required to support the entire language, and the database decides what it can execute. See [Jakarta Query](/docs/jakarta-query.html) for the language and [Database Capabilities](#database-capabilities) for what each database model offers.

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
