---
layout: default
title: Document Databases
sort: 6
nav_title: Document
nav_group: models
nav_icon: file
---

<div class="dm">
{% include model-hero.liquid content=site.data.document %}
{% include model-concept.liquid content=site.data.document %}
{% include model-workloads.liquid content=site.data.document %}
{% include model-integrations.liquid content=site.data.document model="document" %}

<section class="dm-section" aria-labelledby="doc-quickstart-title">
<h2 id="doc-quickstart-title">{{ site.data.document.quickstart.title }}</h2>
<p class="dm-intro">{{ site.data.document.quickstart.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.document.quickstart.steps %}
<p class="dm-intro dm-notice">{{ site.data.document.quickstart.entity_note | markdownify | remove: '<p>' | remove: '</p>' }} {{ site.data.document.quickstart.notice }}</p>
</section>

<section class="dm-section" aria-labelledby="doc-capabilities-title">
<h2 id="doc-capabilities-title">{{ site.data.document.capabilities.title }}</h2>
{% include jakarta-data-features.liquid items=site.data.document.capabilities.items grouped=true %}
</section>

<section class="dm-section" aria-labelledby="embedded-documents">
<h2 id="embedded-documents">{{ site.data.document.embedded.title }}</h2>
<p class="dm-subtitle">{{ site.data.document.embedded.subtitle }}</p>
<p class="dm-intro">{{ site.data.document.embedded.text }}</p>
{% include model-diagram.liquid diagram=site.data.document.embedded.diagram %}
{% include model-documents.liquid documents=site.data.document.embedded.documents %}
<h3 class="dm-subhead" id="flat-versus-grouping">{{ site.data.document.embedded.strategies.title }}</h3>
<p class="dm-intro">{{ site.data.document.embedded.strategies.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-diagram.liquid diagram=site.data.document.embedded.strategies.diagram %}
<ul class="dm-list">
{%- for item in site.data.document.embedded.strategies.considerations %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
<h3 class="dm-subhead" id="address-mapping">{{ site.data.document.embedded.address_title }}</h3>
<p class="dm-intro">{{ site.data.document.embedded.address_text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{%- capture address_code %}
```java
{{ site.data.document.embedded.address_code }}```
{%- endcapture %}
{{ address_code | markdownify }}
<p class="dm-intro">{{ site.data.document.embedded.address_note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="document-modeling">
<h2 id="document-modeling">{{ site.data.document.modeling.title }}</h2>
<p class="dm-subtitle">{{ site.data.document.modeling.subtitle }}</p>
<p class="dm-intro">{{ site.data.document.modeling.text }}</p>
{% include model-diagram.liquid diagram=site.data.document.modeling.diagram %}
<ul class="dm-list">
{%- for item in site.data.document.modeling.considerations %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
</section>

<section class="dm-section" aria-labelledby="schema-flexibility-and-evolution">
<h2 id="schema-flexibility-and-evolution">{{ site.data.document.schema.title }}</h2>
<p class="dm-subtitle">{{ site.data.document.schema.subtitle }}</p>
<p class="dm-intro">{{ site.data.document.schema.text }}</p>
{% include model-cards.liquid items=site.data.document.schema.cards columns=3 %}
<p class="dm-intro">{{ site.data.document.schema.note }}</p>
</section>

<section class="dm-section" aria-labelledby="database-representations">
<h2 id="database-representations">{{ site.data.document.representations.title }}</h2>
<p class="dm-subtitle">{{ site.data.document.representations.subtitle }}</p>
<p class="dm-intro">{{ site.data.document.representations.text }}</p>
{% include model-diagram.liquid diagram=site.data.document.representations.diagram %}
<p class="dm-intro">{{ site.data.document.representations.text_after | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="expressive-document-queries">
<h2 id="expressive-document-queries">{{ site.data.document.queries.title }}</h2>
<p class="dm-subtitle">{{ site.data.document.queries.subtitle }}</p>
<p class="dm-intro">{{ site.data.document.queries.text }}</p>
{% include model-cards.liquid items=site.data.document.queries.cards columns=3 %}
<p class="dm-intro">The complete examples are in the <a href="#fluent-api">Fluent API</a>, <a href="#jakarta-query">Jakarta Query</a> and <a href="#jakarta-data-repositories">Jakarta Data Repositories</a> sections of the Technical Guide.</p>
</section>

<section class="dm-section" aria-labelledby="interactive-query-examples">
<h2 id="interactive-query-examples">{{ site.data.document.query_examples.title }}</h2>
<p class="dm-intro">{{ site.data.document.query_examples.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.document.query_examples.steps choice=true label="Query API" %}
<p class="dm-intro dm-notice">{{ site.data.document.query_examples.notice | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="indexes-and-query-performance">
<h2 id="indexes-and-query-performance">{{ site.data.document.indexes.title }}</h2>
<p class="dm-subtitle">{{ site.data.document.indexes.subtitle }}</p>
<p class="dm-intro">{{ site.data.document.indexes.text }}</p>
{% include model-cards.liquid items=site.data.document.indexes.cards columns=3 %}
<p class="dm-intro">{{ site.data.document.indexes.note }}</p>
</section>

<section class="dm-section" aria-labelledby="query-capabilities-and-limitations">
<h2 id="query-capabilities-and-limitations">{{ site.data.document.limitations.title }}</h2>
<p class="dm-subtitle">{{ site.data.document.limitations.subtitle }}</p>
<p class="dm-intro">{{ site.data.document.limitations.text }}</p>
<p class="dm-intro">{{ site.data.document.limitations.depends_title }}:</p>
<ul class="dm-list">
{%- for item in site.data.document.limitations.depends %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
</section>

{% include databases-reference.liquid ref=site.data.document.limitations.reference id="understand-query-compatibility" cta=false %}

<section class="dm-section" aria-labelledby="strengths">
<span id="why-choose-a-document-database"></span>
<h2 id="strengths">{{ site.data.document.strengths.title }}</h2>
{% include model-cards.liquid items=site.data.document.strengths.items columns=3 %}
</section>

<section class="dm-section" aria-labelledby="trade-offs-what-to-consider">
<span id="trade-offs"></span>
<h2 id="trade-offs-what-to-consider">{{ site.data.document.tradeoffs.title }}</h2>
{% include model-cards.liquid items=site.data.document.tradeoffs.items columns=3 %}
<p class="dm-intro">{{ site.data.document.tradeoffs.note }}</p>
</section>
</div>

## Technical Guide {#technical-guide}

The reference documentation for building with Document databases: dependencies, configuration, mapping, templates, queries, repositories and provider differences. The visual sections above explain the concepts; this guide keeps the detailed examples.

### Requirements & Dependencies {#requirements-and-dependencies}

<span id="1-introduction-to-document-nosql-databases"></span><span id="2-minimum-requirements"></span><span id="3-choosing-a-document-nosql-database"></span><span id="supported-databases"></span><span id="4-adding-the-eclipse-jnosql-dependency"></span>

Before you start, make sure your application meets the common [Minimum Requirements](/docs/minimum.html) of Eclipse JNoSQL™. The Document API follows them, although the database integration you choose may introduce additional dependencies or configuration.

A Document database organizes information into documents with fields, nested objects, arrays and other structures the provider supports. Eclipse JNoSQL integrates with several of them; the [Supported Databases](/docs/supported_dbs.html) catalog and the [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository list them with their artifacts. Choose one according to your query, indexing, aggregation, transaction, scaling, durability and operational requirements: JNoSQL decouples your Java code from specific drivers, but does not guarantee identical behavior across providers.

This guide uses MongoDB as the representative integration. Add the following dependency to your Maven project:

```xml
<dependency>
    <groupId>org.eclipse.jnosql.databases</groupId>
    <artifactId>jnosql-mongodb</artifactId>
    <version>{{ site.jnosql_databases_version }}</version>
</dependency>
```

You can replace it with another supported Document provider. Changing the dependency alone does not guarantee identical behavior; see [Serialization and Database-Specific Capabilities](#10-serialization-and-database-specific-capabilities).

### Database Configuration {#database-configuration}

<span id="5-configuring-the-database"></span>

Eclipse JNoSQL uses [MicroProfile Config](https://microprofile.io/specifications/microprofile-config/), so properties can come from `META-INF/microprofile-config.properties`, environment variables, or system properties.

#### Common JNoSQL Configuration {#common-jnosql-configuration}

These properties select the database and, when needed, the provider:

* `jnosql.document.database`: the database (or schema) name.
* `jnosql.document.provider`: the provider's configuration class. It is only necessary when more than one Document integration is on the classpath, so JNoSQL knows which one to use.

#### Provider-Specific Configuration {#provider-specific-configuration}

Other properties belong to the database implementation, such as host, port, authentication, and connection parameters. The following connection example is specific to MongoDB and is not a universal configuration:

```properties
jnosql.document.database=store
jnosql.mongodb.host=localhost:27017
```

The MongoDB integration also reads properties such as `jnosql.mongodb.user`, `jnosql.mongodb.password`, `jnosql.mongodb.url`, `jnosql.mongodb.authentication.source`, and `jnosql.mongodb.authentication.mechanism`. Do not hardcode credentials: supply them through environment variables or your secrets management. For the full property list of each database, see the [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) documentation.

### Entity Mapping {#entity-mapping}

<span id="6-mapping-java-objects-to-documents"></span>

Jakarta NoSQL maps a Java class to a document through annotations: `@Entity` marks the class, `@Id` the identifier, and `@Column` each persistent field. See [Mapping Annotations](/docs/annotations.html) for the complete reference. Entities need a non-private constructor without parameters. No extra libraries such as Lombok are required.

```java
import jakarta.nosql.Column;
import jakarta.nosql.Entity;
import jakarta.nosql.Id;

import java.math.BigDecimal;
import java.util.List;

@Entity
public class Product {

    @Id
    private String id;

    @Column
    private String name;

    @Column
    private BigDecimal price;

    @Column
    private List<String> tags;

    @Column
    private ProductDetails details;

    Product() {
    }

    public Product(String id, String name, BigDecimal price,
                   List<String> tags, ProductDetails details) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.tags = tags;
        this.details = details;
    }

    public String getId() { return id; }

    public String getName() { return name; }

    public BigDecimal getPrice() { return price; }

    public List<String> getTags() { return tags; }

    public ProductDetails getDetails() { return details; }
}
```

The nested object is a class annotated with `@Embeddable`. Using `@Embeddable(Embeddable.EmbeddableType.GROUPING)` stores it as a sub-document under the field name; the default `FLAT` type instead stores its fields directly in the owning document.

```java
import jakarta.nosql.Column;
import jakarta.nosql.Embeddable;

@Embeddable(Embeddable.EmbeddableType.GROUPING)
public class ProductDetails {

    @Column
    private String manufacturer;

    @Column
    private int warrantyMonths;

    ProductDetails() {
    }

    public ProductDetails(String manufacturer, int warrantyMonths) {
        this.manufacturer = manufacturer;
        this.warrantyMonths = warrantyMonths;
    }

    public String getManufacturer() { return manufacturer; }

    public int getWarrantyMonths() { return warrantyMonths; }
}
```

Collections of simple values (such as `List<String>`) are stored as arrays, and collections of embeddable or entity types are stored as arrays of nested documents. Conceptually, a product is represented as:

```json
{
  "id": "p-1",
  "name": "Mechanical Keyboard",
  "price": 89.90,
  "tags": ["electronics", "accessories"],
  "details": {
    "manufacturer": "ExampleTech",
    "warrantyMonths": 24
  }
}
```

This JSON shows the conceptual structure, not the exact physical representation produced by every provider. For example, the identifier field can be stored under a different name (MongoDB uses `_id`).

### Working with DocumentTemplate {#working-with-documenttemplate}

<span id="7-documenttemplate-and-the-template-api"></span>

Jakarta NoSQL defines `jakarta.nosql.Template` as the common persistence abstraction. `DocumentTemplate` (`org.eclipse.jnosql.mapping.document.DocumentTemplate`) is the specialization for Document persistence and builds on `Template`.

| Interface | Role |
|-----------|------|
| `Template` | Common operations: insert, update, find by identifier, delete, and query. |
| `DocumentTemplate` | The Document-specific entry point to inject; it keeps the familiar `Template` concepts while allowing document-oriented capabilities. |

Inject it with CDI:

```java
import jakarta.inject.Inject;
import jakarta.enterprise.context.ApplicationScoped;
import org.eclipse.jnosql.mapping.document.DocumentTemplate;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@ApplicationScoped
public class ProductService {

    @Inject
    DocumentTemplate template;

    public void crud() {
        Product product = new Product("p-1", "Mechanical Keyboard",
                new BigDecimal("89.90"), List.of("electronics", "accessories"),
                new ProductDetails("ExampleTech", 24));

        template.insert(product);

        Optional<Product> found = template.find(Product.class, "p-1");

        Product updated = new Product("p-1", "Mechanical Keyboard",
                new BigDecimal("79.90"), List.of("electronics", "accessories"),
                new ProductDetails("ExampleTech", 24));
        template.update(updated);

        template.delete(Product.class, "p-1");
    }
}
```

* `insert` stores a new entity.
* `update` replaces the stored state of an existing entity.
* `find` returns an `Optional` by identifier.
* `delete(Class, id)` removes it by identifier.

The exact behavior when inserting an existing identifier or updating a missing one depends on the provider, so do not assume identical semantics across databases.

### Fluent API {#fluent-api}

<span id="8-fluent-api--expressive-document-queries"></span>

Document databases usually expose their own query languages and driver APIs. The Fluent API, defined by Jakarta NoSQL, expresses supported queries as Java method chains over mapped entity attributes, with composable conditions, sorting and limiting and less driver-specific code. It does not make all query engines equivalent: the integration adapts supported operations to the selected database.

#### Fluent Select {#fluent-select}

```java
List<Product> products = template.select(Product.class)
        .where("price").gte(new BigDecimal("50.00"))
        .orderBy("name").asc()
        .limit(10)
        .result();
```

1. `select(Product.class)` starts a query over the `Product` entity.
2. `where("price").gte(...)` adds a condition on the mapped attribute.
3. `orderBy("name").asc()` sorts the results.
4. `limit(10)` caps the number of results.
5. `result()` executes the query and returns a `List<Product>`. Terminal operations also include `stream()`, `singleResult()`, and `count()`.

#### Multiple Conditions {#multiple-conditions}

Combine predicates with `and()` or `or()`:

```java
List<Product> products = template.select(Product.class)
        .where("price").gte(new BigDecimal("50.00"))
        .and("price").lte(new BigDecimal("100.00"))
        .orderBy("price").asc()
        .result();
```

#### Fluent Update {#fluent-update}

```java
template.update(Product.class)
        .set("price").to(new BigDecimal("79.90"))
        .where("id").eq("p-1")
        .execute();
```

`set(...).to(...)` can be repeated to change several attributes. Conditional updates are part of the Jakarta NoSQL API, but whether and how they run depends on the provider and its `DocumentTemplate` implementation; check your provider's documentation before relying on them.

#### Fluent Delete {#fluent-delete}

```java
template.delete(Product.class)
        .where("price").lt(new BigDecimal("10.00"))
        .execute();
```

Conditional and bulk operations can vary by provider.

#### Provider Restrictions {#provider-restrictions}

The Fluent API gives you a common Java programming model. JNoSQL turns the chain into a database-neutral query, and the integration translates what it supports into the native query of the selected database. Not every provider supports every operator, nested-field expression, update operation, or indexing feature.

#### Querying Nested Document Data {#querying-nested-document-data}

<span id="9-querying-nested-document-data"></span>

Nested objects are a major advantage of document modeling. In the `Product` entity, `ProductDetails` is a nested object. Where the provider supports it, a nested attribute is addressed by its path from the entity attribute:

```java
List<Product> products = template.select(Product.class)
        .where("details.manufacturer").eq("ExampleTech")
        .result();
```

This form is exercised by JNoSQL's mapping tests for embedded and sub-entity attributes. It is not a portable guarantee: nested-field support and the path syntax depend on the database integration and on how the nested class is mapped (`FLAT` versus `GROUPING`). Consult the [provider documentation](https://github.com/eclipse-jnosql/jnosql-databases) for nested queries, array queries, aggregation, and indexing.

### Jakarta Query {#jakarta-query}

<span id="12-document-databases-and-jakarta-query"></span>

[Jakarta Query](/docs/jakarta-query.html) defines a common query language, and Eclipse JNoSQL exposes it through `Template.query` and `Template.typedQuery`. Bind values instead of concatenating them into the query text:

```java
List<Product> products = template
        .typedQuery("FROM Product WHERE name = :name", Product.class)
        .bind("name", "Mechanical Keyboard")
        .result();
```

`typedQuery` returns a `TypedQuery<Product>`; `result()` returns a `List`, and `singleResult()` returns an `Optional`. The Query API belongs to Jakarta NoSQL 1.1, which is still published as milestones, so it is available only in Eclipse JNoSQL builds that implement it; see [Jakarta NoSQL](/docs/jakarta-nosql.html#select-queries) for the version details and the [Jakarta Query](/docs/jakarta-query.html) page for the language reference. Which expressions run depends on the integration, as described in [Query Capabilities & Limitations](#query-capabilities-and-limitations).

### Jakarta Data Repositories {#jakarta-data-repositories}

<span id="11-using-jakarta-data-repositories"></span>

Jakarta Data provides a declarative, repository-oriented persistence model. Using the same `Product` entity:

```java
import jakarta.data.repository.BasicRepository;
import jakarta.data.repository.Repository;

import java.util.List;

@Repository
public interface ProductRepository
        extends BasicRepository<Product, String> {

    List<Product> findByName(String name);
}
```

`findByName` is a derived query: the method name defines the query. Inject and use it:

```java
@Inject
ProductRepository repository;

public void usage() {
    repository.save(new Product("p-1", "Mechanical Keyboard",
            new BigDecimal("89.90"), List.of("electronics"),
            new ProductDetails("ExampleTech", 24)));

    Optional<Product> product = repository.findById("p-1");
    List<Product> byName = repository.findByName("Mechanical Keyboard");

    repository.deleteById("p-1");
}
```

Document databases commonly offer richer query capabilities than basic Key-Value databases, but the supported operators remain provider-dependent, and not every derived query or query expression is supported by every integration. See the [Jakarta Data](/docs/jakarta-data.html) page for the full repository reference.

#### Repository Versus Template {#repository-versus-template}

The two APIs are complementary:

* **Jakarta Data repository:** declarative persistence operations and repository-oriented design.
* **`DocumentTemplate`:** explicit persistence operations and flexible query construction.

Neither is universally better; applications can use both.

### Provider Differences & Limitations {#provider-differences-and-limitations}

<span id="10-serialization-and-database-specific-capabilities"></span><span id="portability-considerations"></span><span id="13-explore-document-database-integrations"></span>

The Java programming model (entities, templates and repositories) is portable across integrations that implement the same abstractions. Persistence operations, document representations, native query capabilities, indexing and schema configuration, and transaction capabilities are not, and the same Java entity does not guarantee an identical physical document across databases. JNoSQL maps objects with its mapping APIs, while each integration decides how information is represented. Providers may use:

* JSON, BSON, or another document representation.
* Native driver conversion and custom codecs.
* Provider-specific data types.
* Different mappings for identifiers.
* Different handling of null or missing attributes.

Document integrations also differ in kind: general-purpose document databases, multimodel databases and search-oriented technologies expose document-oriented persistence with different operators, aggregation, indexing and transactions, so verify details in your provider's documentation.

#### Portability {#portability}

Switching Document providers can require changes to:

* Dependencies.
* Connection settings.
* Index definitions and schema validation.
* Query capabilities.
* Serialization.
* Data migration.
* Transaction and consistency behavior.

JNoSQL reduces unnecessary driver coupling while preserving access to provider-specific functionality. For database-specific configuration, indexing, serialization and native capabilities, see the [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository, and for query support see the [query compatibility reference](#understand-query-compatibility).

* [Supported Databases](/docs/supported_dbs.html)
* [Jakarta NoSQL](https://github.com/jakartaee/nosql)
* [Jakarta Data](https://github.com/jakartaee/data)
* JNoSQL examples: [demos-se](https://github.com/JNOSQL/demos-se) and [demos-ee](https://github.com/JNOSQL/demos-ee)

<div class="dm" markdown="0">
{% include mr-cta.liquid cta=site.data.document.cta id="doc-cta-title" %}
</div>
