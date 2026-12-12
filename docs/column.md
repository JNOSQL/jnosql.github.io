---
layout: default
title: Wide-Column Databases
sort: 5
nav_title: Wide-Column
nav_group: models
nav_icon: columns
---

<div class="dm">
{% include model-hero.liquid content=site.data.wide_column %}
{% include model-concept.liquid content=site.data.wide_column %}
{% include model-workloads.liquid content=site.data.wide_column %}
{% include model-integrations.liquid content=site.data.wide_column model="wide-column" %}

<section class="dm-section" aria-labelledby="col-quickstart-title">
<h2 id="col-quickstart-title">{{ site.data.wide_column.quickstart.title }}</h2>
<p class="dm-intro">{{ site.data.wide_column.quickstart.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.wide_column.quickstart.steps %}
<p class="dm-intro dm-notice">{{ site.data.wide_column.quickstart.notice }} See <a href="#schema-management">Schema Management</a> and <a href="#rich-data-types-and-udts">Rich Data Types &amp; UDTs</a>.</p>
</section>

<section class="dm-section" aria-labelledby="col-capabilities-title">
<h2 id="col-capabilities-title">{{ site.data.wide_column.capabilities.title }}</h2>
{% include jakarta-data-features.liquid items=site.data.wide_column.capabilities.items grouped=true %}
</section>

<section class="dm-section" aria-labelledby="schema-management">
<h2 id="schema-management">{{ site.data.wide_column.schema.title }}</h2>
<p class="dm-subtitle">{{ site.data.wide_column.schema.subtitle }}</p>
<p class="dm-intro">{{ site.data.wide_column.schema.text }}</p>
{% include model-cards.liquid items=site.data.wide_column.schema.cards columns=4 %}
<h3 class="dm-subhead" id="schema-management-tools">{{ site.data.wide_column.schema.tools_title }}</h3>
<ul class="dm-list">
{%- for tool in site.data.wide_column.schema.tools %}
  <li>{{ tool }}</li>
{%- endfor %}
</ul>
{{ site.data.wide_column.schema.note | markdownify }}
</section>

<section class="dm-section" aria-labelledby="data-organization-and-partitioning">
<span id="2-partitioning-and-query-oriented-data-modeling"></span>
<h2 id="data-organization-and-partitioning">{{ site.data.wide_column.partitioning.title }}</h2>
<p class="dm-subtitle">{{ site.data.wide_column.partitioning.subtitle }}</p>
<p class="dm-intro">{{ site.data.wide_column.partitioning.text }}</p>
{% include model-diagram.liquid diagram=site.data.wide_column.partitioning.diagram %}
<h3 class="dm-subhead" id="partitioning-example">{{ site.data.wide_column.partitioning.example_title }}</h3>
<p class="dm-intro">{{ site.data.wide_column.partitioning.example_text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-nodes.liquid cluster=site.data.wide_column.partitioning.cluster %}
{%- capture part_cql %}
```sql
{{ site.data.wide_column.partitioning.cql }}```
{%- endcapture %}
{{ part_cql | markdownify }}
<p class="dm-intro">{{ site.data.wide_column.partitioning.distinction | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="query-driven-modeling">
<h2 id="query-driven-modeling">{{ site.data.wide_column.query_modeling.title }}</h2>
<p class="dm-subtitle">{{ site.data.wide_column.query_modeling.subtitle }}</p>
<p class="dm-intro">{{ site.data.wide_column.query_modeling.text }}</p>
{% include model-diagram.liquid diagram=site.data.wide_column.query_modeling.diagram %}
{% include model-cards.liquid items=site.data.wide_column.query_modeling.considerations columns=4 %}
<p class="dm-intro">{{ site.data.wide_column.query_modeling.note }}</p>
</section>

<section class="dm-section" aria-labelledby="rich-data-types-and-udts">
<h2 id="rich-data-types-and-udts">{{ site.data.wide_column.types.title }}</h2>
<p class="dm-subtitle">{{ site.data.wide_column.types.subtitle }}</p>
<p class="dm-intro">{{ site.data.wide_column.types.text }}</p>
{% include model-diagram.liquid diagram=site.data.wide_column.types.diagram %}
{% include model-table.liquid table=site.data.wide_column.types.table plain=true %}
<h3 class="dm-subhead" id="cassandra-style-types">{{ site.data.wide_column.types.cassandra_title }}</h3>
{{ site.data.wide_column.types.cassandra_text | markdownify }}
{%- capture types_cql %}
```sql
{{ site.data.wide_column.types.cql }}```
{%- endcapture %}
{{ types_cql | markdownify }}
<h3 class="dm-subhead" id="native-udt-mapping">{{ site.data.wide_column.types.udt_title }}</h3>
{{ site.data.wide_column.types.udt_text | markdownify }}
{%- capture udt_code %}
```java
{{ site.data.wide_column.types.udt_entity }}```

```java
{{ site.data.wide_column.types.udt_address }}```
{%- endcapture %}
{{ udt_code | markdownify }}
{{ site.data.wide_column.types.udt_note | markdownify }}
</section>

<section class="dm-section" aria-labelledby="query-capabilities-and-limitations">
<h2 id="query-capabilities-and-limitations">{{ site.data.wide_column.queries.title }}</h2>
<p class="dm-subtitle">{{ site.data.wide_column.queries.subtitle }}</p>
<p class="dm-intro">{{ site.data.wide_column.queries.text }}</p>
<p class="dm-intro">{{ site.data.wide_column.queries.depends_title }}:</p>
<ul class="dm-list">
{%- for item in site.data.wide_column.queries.depends %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
{% include model-diagram.liquid diagram=site.data.wide_column.queries.diagram %}
<h3 class="dm-subhead" id="secondary-indexes-and-performance">{{ site.data.wide_column.queries.index_title }}</h3>
<p class="dm-intro">{{ site.data.wide_column.queries.index_text }}</p>
<ul class="dm-list">
{%- for item in site.data.wide_column.queries.index_costs %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
<p class="dm-intro">{{ site.data.wide_column.queries.index_note }}</p>
<h3 class="dm-subhead" id="practical-access-patterns">{{ site.data.wide_column.queries.patterns_title }}</h3>
{% include model-table.liquid table=site.data.wide_column.queries.patterns plain=true %}
</section>

{% include databases-reference.liquid ref=site.data.wide_column.queries.reference id="understand-query-compatibility" cta=false %}

<section class="dm-section" aria-labelledby="strengths">
<span id="why-choose-a-wide-column-database"></span>
<h2 id="strengths">{{ site.data.wide_column.strengths.title }}</h2>
{% include model-cards.liquid items=site.data.wide_column.strengths.items columns=3 %}
</section>

<section class="dm-section" aria-labelledby="trade-offs-what-to-consider">
<span id="trade-offs"></span>
<h2 id="trade-offs-what-to-consider">{{ site.data.wide_column.tradeoffs.title }}</h2>
{% include model-cards.liquid items=site.data.wide_column.tradeoffs.items columns=4 %}
<p class="dm-intro">{{ site.data.wide_column.tradeoffs.note }}</p>
</section>
</div>

## Technical Guide {#technical-guide}

The reference documentation for building with Wide-Column databases: dependencies, configuration, mapping, templates, queries, repositories and provider differences. The visual sections above explain the concepts; this guide keeps the detailed examples.



### Requirements & Dependencies {#requirements-and-dependencies}

<span id="1-introduction-to-wide-column-nosql-databases"></span><span id="3-minimum-requirements"></span><span id="4-choosing-a-wide-column-nosql-database"></span><span id="supported-databases"></span><span id="5-adding-the-eclipse-jnosql-dependency"></span>

Before you start, make sure your application meets the common [Minimum Requirements](/docs/minimum.html) of Eclipse JNoSQL™. They apply to the Wide-Column mapping integration. The database provider you choose may add client dependencies, configuration, and runtime requirements.

Eclipse JNoSQL supports Wide-Column databases through integration modules, and the [Supported Databases](/docs/supported_dbs.html) catalog lists them with their artifacts. The [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository contains the dependencies, configuration options and provider-specific capabilities of each integration. Evaluate partitioning, throughput, consistency, replication, transaction support, query capabilities, TTL behavior and operational complexity for your workload.

This guide uses Apache Cassandra as the concrete example:

```xml
<dependency>
    <groupId>org.eclipse.jnosql.databases</groupId>
    <artifactId>jnosql-cassandra</artifactId>
    <version>{{ site.jnosql_databases_version }}</version>
</dependency>
```

Other Wide-Column integrations require their own dependency. Changing the dependency alone does not guarantee identical query behavior or physical data modeling.

### Database Configuration {#database-configuration}

<span id="6-configuring-the-database"></span>

Eclipse JNoSQL uses [MicroProfile Config](https://microprofile.io/specifications/microprofile-config/), so properties can come from `META-INF/microprofile-config.properties`, environment variables, or system properties.

#### Common JNoSQL Configuration {#common-jnosql-configuration}

```properties
jnosql.column.database=shop
```

`jnosql.column.database` selects the database (for Cassandra, the keyspace). When more than one Wide-Column integration is on the classpath, also set `jnosql.column.provider` to the provider's configuration class.

#### Provider-Specific Configuration {#provider-specific-configuration}

The Cassandra integration reads these properties:

| Property | Description |
|----------|-------------|
| `jnosql.cassandra.host` | Contact points; a prefix, e.g. `jnosql.cassandra.host.1=localhost` |
| `jnosql.cassandra.port` | Port |
| `jnosql.cassandra.user` / `jnosql.cassandra.password` | Credentials |
| `jnosql.cassandra.data.center` | Local datacenter used by load balancing |
| `jnosql.cassandra.name` | Application name of the session |
| `jnosql.cassandra.query` | CQL executed at startup; a prefix, e.g. `jnosql.cassandra.query.1` |

Do not hardcode credentials; use environment variables or your secrets management.

#### Schema Initialization {#schema-initialization}

These statements are explicit, user-written native statements executed by the provider when it starts. They are not schema generated from Java entities; see [Schema Management](#schema-management) for the responsibilities involved.

The `jnosql.cassandra.query.N` properties are still supported. Each one is executed when the configuration starts, which is convenient for development:

```properties
jnosql.column.database=shop
jnosql.cassandra.host.1=localhost
jnosql.cassandra.query.1=CREATE KEYSPACE IF NOT EXISTS shop WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
jnosql.cassandra.query.2=CREATE TYPE IF NOT EXISTS shop.address (street text, city text, country text);
jnosql.cassandra.query.3=CREATE TABLE IF NOT EXISTS shop.customer_order (id text PRIMARY KEY, customer_id text, amount decimal, order_date timestamp, shipping_address frozen<address>);
jnosql.cassandra.query.4=CREATE INDEX IF NOT EXISTS ON shop.customer_order (customer_id);
```

`SimpleStrategy` with one replica is only suitable for local development. In production, manage schemas and replication with the database's own tooling. See the [Cassandra integration documentation](https://github.com/eclipse-jnosql/jnosql-databases#cassandra) for all options.

### Entity Mapping {#entity-mapping}

<span id="7-mapping-java-entities-to-wide-column-data"></span>

The following entity matches the `customer_order` table above; the `address` field is explained in the next subsection. Cassandra folds unquoted identifiers to lowercase, so the mapping uses explicit lowercase names:

```java
import jakarta.nosql.Column;
import jakarta.nosql.Entity;
import jakarta.nosql.Id;

import java.math.BigDecimal;
import java.time.Instant;

@Entity("customer_order")
public class CustomerOrder {

    @Id
    private String id;

    @Column("customer_id")
    private String customerId;

    @Column
    private BigDecimal amount;

    @Column("order_date")
    private Instant orderDate;

    @Column(value = "shipping_address", udt = "address")
    private Address shippingAddress;

    CustomerOrder() {
    }

    public CustomerOrder(String id, String customerId, BigDecimal amount,
                           Instant orderDate, Address shippingAddress) {
        this.id = id;
        this.customerId = customerId;
        this.amount = amount;
        this.orderDate = orderDate;
        this.shippingAddress = shippingAddress;
    }

    public String getId() { return id; }

    public String getCustomerId() { return customerId; }

    public BigDecimal getAmount() { return amount; }

    public Instant getOrderDate() { return orderDate; }

    public Address getShippingAddress() { return shippingAddress; }
}
```

* `@Entity` marks the class and names the table.
* `@Id` marks the identifier.
* `@Column` maps a field to a column; the optional value sets the column name.
* Entities need a non-private constructor without parameters.

#### Important Architectural Distinction {#important-architectural-distinction}

Mapping an identifier does not define the database's partition key, clustering key, or indexes. The physical schema must be compatible with the mapping. Here `id` is the whole primary key, so the table differs from the [partitioning example](#partitioning-example), and queries by `customer_id` rely on a secondary index.

#### Mapping Structured Data with User-Defined Types {#mapping-structured-data-with-user-defined-types}

Cassandra and ScyllaDB support User-Defined Types (UDTs): named, reusable structures that group related attributes into a single column value. UDTs are useful to:

* Represent structured values within a table.
* Avoid spreading related attributes across unrelated columns.
* Make the data model clearer and reuse one type definition in several tables.
* Model nested domain information and composite values without additional tables.

A UDT does not provide joins and does not establish relationships between entities. UDTs are a provider-specific database capability, not a requirement of Jakarta NoSQL.

The Cassandra and ScyllaDB integrations map a nested Java class through the `udt` attribute of `@Column`, which names the database type. The nested class is an ordinary class whose fields are annotated with `@Column`; it needs no `@Entity` or other class-level annotation, but should have a non-private no-argument constructor like entities do:

```java
import jakarta.nosql.Column;

public class Address {

    @Column
    private String street;

    @Column
    private String city;

    @Column
    private String country;

    Address() {
    }

    public Address(String street, String city, String country) {
        this.street = street;
        this.city = city;
        this.country = country;
    }

    public String getStreet() { return street; }

    public String getCity() { return city; }

    public String getCountry() { return country; }
}
```

The type must exist in the keyspace before a table can reference it, and the column and field names must match. This CQL is provider-specific, not portable Jakarta NoSQL schema syntax (the startup queries in [Schema Initialization](#schema-initialization) create it):

```sql
CREATE TYPE address (
    street text,
    city text,
    country text
);

CREATE TABLE customer_order (
    id text PRIMARY KEY,
    customer_id text,
    amount decimal,
    order_date timestamp,
    shipping_address frozen<address>
);
```

The `ColumnTemplate` code in [ColumnTemplate](#working-with-columntemplate) persists and reads this structure: `template.insert(order)` writes `shippingAddress` as an `address` value, and `template.find(CustomerOrder.class, "ORD-001")` returns an entity whose `getShippingAddress()` is a populated `Address`. A `List<Address>` field mapped with the same `udt` attribute is also supported by the integration, and the database column would be a collection of frozen UDTs.

**Frozen and non-frozen.** A `frozen` UDT is serialized and stored as a single value: it is read and written as a whole, and individual nested attributes cannot be updated in place. JNoSQL writes the complete `Address` on every save, which fits this model. Non-frozen UDTs, where available in your database version, allow updating individual attributes, but support and restrictions depend on the database version and driver; check your provider's documentation. This guide has not been validated against a running Cassandra or ScyllaDB instance.

**UDTs compared with other approaches:**

* *Scalar columns:* simpler, but related values are scattered and cannot be reused as a type.
* *Collections (list, set, map):* suit homogeneous values; a UDT suits a few named fields of different types.
* *Separate tables:* needed when the data is queried or changed independently or shared between entities; Wide-Column databases have no joins, so this means a second query or duplication.
* *Application-side composition:* keeps the database simple but forces you to encode and decode the value yourself.

Use a UDT when several fields form a cohesive value object; it is not automatically the best choice for every nested structure.

**Portability.** UDT behavior is not guaranteed to be identical across Wide-Column providers. A migration can require changes to physical schemas and UDT definitions, driver codecs, serialization, data migration, and query and update behavior. See the [Cassandra](https://github.com/eclipse-jnosql/jnosql-databases#cassandra) and [ScyllaDB](https://github.com/eclipse-jnosql/jnosql-databases#scylladb) integration documentation. ScyllaDB uses the `jnosql-scylladb` dependency and the `jnosql.scylladb.*` properties, and supports the same `@Column(udt = ...)` mapping.

See [Mapping Annotations](/docs/annotations.html) for the shared Jakarta NoSQL annotations.

### Working with ColumnTemplate {#working-with-columntemplate}

<span id="8-columntemplate-and-the-template-api"></span>

Jakarta NoSQL defines `jakarta.nosql.Template` as the common persistence abstraction. `ColumnTemplate` (`org.eclipse.jnosql.mapping.column.ColumnTemplate`) specializes it for Wide-Column persistence.

| Interface | Role |
|-----------|------|
| `Template` | Common operations: insert, update, find, delete, and supported queries. |
| `ColumnTemplate` | The Wide-Column entry point to inject, with the same familiar operations for column-oriented data. |

Providers can offer further specializations. For example, the Cassandra integration provides `CassandraTemplate`, which adds CQL execution and consistency levels (see [Database-Native Queries](#database-native-queries-and-advanced-operations)).

```java
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.eclipse.jnosql.mapping.column.ColumnTemplate;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Optional;

@ApplicationScoped
public class OrderService {

    @Inject
    ColumnTemplate template;

    public void crud() {
        CustomerOrder order = new CustomerOrder("ORD-001", "customer-123",
                new BigDecimal("150.00"), Instant.now(),
                new Address("Main Street 1", "Lisbon", "Portugal"));

        template.insert(order);

        Optional<CustomerOrder> found = template.find(CustomerOrder.class, "ORD-001");

        CustomerOrder updated = new CustomerOrder("ORD-001", "customer-123",
                new BigDecimal("175.00"), order.getOrderDate(), order.getShippingAddress());
        template.update(updated);

        template.delete(CustomerOrder.class, "ORD-001");
    }
}
```

`ColumnTemplate` converts entities to and from the database representation, so you do not map each field to a driver type manually. Mutation semantics depend on the provider: Cassandra writes are upserts, so do not assume relational-style behavior where inserting an existing key fails or updating a missing row fails.

### Query Operations {#query-operations}

<span id="9-fluent-api-expressive-queries-with-java"></span>

Identifier-based access (`find`) is the most portable operation. Filtering, ordering and secondary-index requirements depend on the physical schema and the integration; see [Query Capabilities & Limitations](#query-capabilities-and-limitations) and the [query compatibility reference](#understand-query-compatibility).

Wide-Column databases typically have their own query language and driver API; Cassandra, for instance, uses CQL with specific query constraints and modeling conventions. Without an abstraction, application code depends heavily on driver-specific query builders and result conversion.

The Fluent API from Jakarta NoSQL expresses supported operations as Java method chains. It offers:

* Readable query construction and less boilerplate.
* Consistent patterns across database models.
* Composition of supported predicates.
* Integration with entity mapping: you use Java attribute names.
* Less coupling to driver-specific query objects.

#### Fluent Select Example {#fluent-select-example}

```java
List<CustomerOrder> orders = template.select(CustomerOrder.class)
        .where("customerId").eq("customer-123")
        .result();
```

`where("customerId")` is translated to the mapped column `customer_id`. This works in our example only because the schema in [Schema Initialization](#schema-initialization) has an index on that column. JNoSQL does not create partition keys or indexes for queried properties.

#### Conditions and Ordering {#conditions-and-ordering}

With the [partitioning example](#partitioning-example) (partition key `customer_id`, clustering columns `order_date` and `id`), a time-range query with ordering is natural:

```java
List<CustomerOrder> orders = template.select(CustomerOrder.class)
        .where("customerId").eq("customer-123")
        .and("orderDate").gte(Instant.parse("2025-01-01T00:00:00Z"))
        .orderBy("orderDate").desc()
        .limit(50)
        .result();
```

This requires a table whose primary key is built that way and an entity mapped to it, which would not support `find` by `id` alone. Filtering and ordering are constrained by the physical data model: Cassandra, for example, restricts range predicates and sorting to clustering columns. The `id`-keyed table from [Schema Initialization](#schema-initialization) cannot run this query efficiently.

#### Fluent Delete {#fluent-delete}

```java
template.delete(CustomerOrder.class)
        .where("id").eq("ORD-001")
        .execute();
```

Predicate-based deletion depends on the integration and the schema; in Cassandra, a delete normally must identify the full primary key.

#### Critical Explanation {#critical-explanation}

**The Fluent API simplifies query construction, but it does not eliminate database-specific query restrictions.** A database may require partition-key information in queries or limit range predicates and sorting. JNoSQL does not turn every Java predicate into an efficient database operation.

#### When to Use the Fluent API {#when-to-use-the-fluent-api}

Use it when you need explicit or dynamically constructed queries beyond straightforward repository operations.

#### Database-Native Queries and Advanced Operations {#database-native-queries-and-advanced-operations}

<span id="10-database-native-queries-and-advanced-operations"></span>

Some applications need functionality that common Jakarta NoSQL abstractions do not cover, such as provider-specific consistency options, batch operations, conditional mutations, specialized indexing, or native functions. JNoSQL accommodates provider-specific extensions.

In the Cassandra integration, `CassandraTemplate` extends `ColumnTemplate` and can run CQL and use consistency levels:

```java
import com.datastax.oss.driver.api.core.ConsistencyLevel;
import org.eclipse.jnosql.databases.cassandra.mapping.CassandraTemplate;

@Inject
CassandraTemplate template;

Stream<CustomerOrder> orders = template.cql(
        "SELECT * FROM shop.customer_order WHERE customer_id = :customerId",
        Map.of("customerId", "customer-123"));

template.save(order, ConsistencyLevel.QUORUM);
```

CQL is a native query language for Cassandra; it is not portable across providers, and it is distinct from the Jakarta Common Query Language (JCQL). See the [Cassandra integration documentation](https://github.com/eclipse-jnosql/jnosql-databases#cassandra) for the full list of operations.

#### Consistency, Replication, and TTL {#consistency-replication-and-ttl}

<span id="11-consistency-replication-and-ttl"></span>

**Consistency.** Distributed Wide-Column databases can offer configurable consistency guarantees, but they do not share a single model. In Cassandra, `CassandraTemplate` accepts a `ConsistencyLevel` per operation, as shown above.

**Replication.** Replication and partition distribution influence availability and latency. They are configured in the database, not in the Java mapping.

**Time-to-Live.** Some Wide-Column databases support record or column expiration. The `Template` API accepts a `Duration`:

```java
template.insert(order, Duration.ofDays(30));
```

TTL behavior depends on the integration and the database. A provider that does not support it, or does not support the requested duration or granularity, may throw `UnsupportedOperationException`. Do not assume TTL is available for every provider; check yours.

### Jakarta Data Repositories {#jakarta-data-repositories}

<span id="13-jakarta-data-repositories"></span><span id="14-jakarta-ee-data-specifications"></span>

Jakarta Data provides a declarative, repository-oriented programming model. Using the same `CustomerOrder` entity:

```java
import jakarta.data.repository.BasicRepository;
import jakarta.data.repository.Repository;

@Repository
public interface CustomerOrderRepository
        extends BasicRepository<CustomerOrder, String> {
}
```

```java
@Inject
CustomerOrderRepository repository;

public void usage() {
    repository.save(new CustomerOrder("ORD-001", "customer-123",
            new BigDecimal("150.00"), Instant.now(),
            new Address("Main Street 1", "Lisbon", "Portugal")));

    Optional<CustomerOrder> order = repository.findById("ORD-001");

    repository.deleteById("ORD-001");
}
```

Derived queries such as `findByCustomerId` are only appropriate when the selected integration and physical schema support that query efficiently; in our example it would rely on the secondary index.

#### Repository Versus ColumnTemplate {#repository-versus-columntemplate}

* **Jakarta Data repository:** declarative persistence and application-level repository abstractions.
* **`ColumnTemplate`:** explicit persistence operations, fluent queries, and more direct control over supported Wide-Column behavior.

They are complementary, and neither removes the database's partitioning or query restrictions.

See the [Jakarta Data](/docs/jakarta-data.html), [Jakarta NoSQL](/docs/jakarta-nosql.html) and [Jakarta Query](/docs/jakarta-query.html) pages for the specifications. Jakarta Query capabilities also depend on the integration and the physical schema.

### Provider Differences & Limitations {#provider-differences-and-limitations}

<span id="12-serialization-and-database-specific-behavior"></span><span id="15-explore-wide-column-database-integrations"></span>

The Java programming model (entities, templates and repositories) is portable across integrations that implement the same abstractions; physical capabilities are not.

JNoSQL maps Java entities to the data structures of the model, while each integration handles communication and value conversion. Differences between providers can include:

* Native column data types.
* Java-to-database value conversion.
* Collection representation.
* Identifier mapping.
* Null handling.
* TTL support.
* Query operators.
* Schema definitions.
* Consistency and order semantics.

Verify these details in your provider's documentation.

#### Portability {#portability}

Replacing one Wide-Column database with another can require changes to:

* Dependencies.
* Configuration.
* Physical schemas.
* Data serialization.
* Query patterns.
* Consistency settings.
* Data migration.

JNoSQL aims to reduce unnecessary coupling while allowing access to database-specific behavior. It does not promise complete interchangeability.

For database-specific configuration, partitioning, schema design, and advanced capabilities, see the [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository.

* [Supported Databases](/docs/supported_dbs.html)
* [Cassandra integration documentation](https://github.com/eclipse-jnosql/jnosql-databases#cassandra)
* [Jakarta NoSQL](https://github.com/jakartaee/nosql)
* [Jakarta Data](https://github.com/jakartaee/data)
* JNoSQL examples: [demos-se](https://github.com/JNOSQL/demos-se) and [demos-ee](https://github.com/JNOSQL/demos-ee)

<div class="dm" markdown="0">
{% include mr-cta.liquid cta=site.data.wide_column.cta id="col-cta-title" %}
</div>
