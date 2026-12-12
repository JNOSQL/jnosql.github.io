---
layout: default
title: Graph Databases
sort: 7
nav_title: Graph
nav_group: models
nav_icon: graph
---

<div class="dm">
{% include model-hero.liquid content=site.data.graph %}
{% include model-concept.liquid content=site.data.graph %}
{% include model-workloads.liquid content=site.data.graph %}
{% include model-integrations.liquid content=site.data.graph model="graph" %}

<section class="dm-section" aria-labelledby="graph-quickstart-title">
<h2 id="graph-quickstart-title">{{ site.data.graph.quickstart.title }}</h2>
<p class="dm-intro">{{ site.data.graph.quickstart.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.graph.quickstart.steps %}
<p class="dm-intro dm-notice">{{ site.data.graph.quickstart.notice | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="graph-capabilities-title">
<h2 id="graph-capabilities-title">{{ site.data.graph.capabilities.title }}</h2>
{% include jakarta-data-features.liquid items=site.data.graph.capabilities.items grouped=true %}
</section>

<section class="dm-section" aria-labelledby="relationship-modeling-and-edge-api">
<h2 id="relationship-modeling-and-edge-api">{{ site.data.graph.relationships.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.relationships.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.relationships.text }}</p>
{% include model-diagram.liquid diagram=site.data.graph.relationships.diagram %}
{% include model-cards.liquid items=site.data.graph.relationships.cards columns=4 %}
<h3 class="dm-subhead" id="edge-api-example">{{ site.data.graph.relationships.example_title }}</h3>
<p class="dm-intro">{{ site.data.graph.relationships.example_text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{%- capture edge_code %}
```java
{{ site.data.graph.relationships.example_code }}```
{%- endcapture %}
{{ edge_code | markdownify }}
<p class="dm-intro">{{ site.data.graph.relationships.example_note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="graph-modeling">
<h2 id="graph-modeling">{{ site.data.graph.modeling.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.modeling.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.modeling.text }}</p>
{% include model-diagram.liquid diagram=site.data.graph.modeling.diagram %}
<ul class="dm-list">
{%- for item in site.data.graph.modeling.considerations %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
</section>

<section class="dm-section" aria-labelledby="graph-traversal">
<h2 id="graph-traversal">{{ site.data.graph.traversal.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.traversal.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.traversal.text }}</p>
{% include model-graph.liquid graph=site.data.graph.traversal.graph %}
{% include model-cards.liquid items=site.data.graph.traversal.cards columns=3 %}
<h3 class="dm-subhead" id="graph-oriented-operations">{{ site.data.graph.traversal.operations_title }}</h3>
{% include model-table.liquid table=site.data.graph.traversal.table plain=true %}
</section>

<section class="dm-section" aria-labelledby="one-graph-api-multiple-integrations">
<h2 id="one-graph-api-multiple-integrations">{{ site.data.graph.architecture.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.architecture.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.architecture.text }}</p>
{% include model-stages.liquid diagram=site.data.graph.architecture.diagram %}
{% include model-cards.liquid items=site.data.graph.architecture.cards columns=3 %}
<p class="dm-intro">{{ site.data.graph.architecture.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="apache-tinkerpop-ecosystem">
<h2 id="apache-tinkerpop-ecosystem">{{ site.data.graph.tinkerpop.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.tinkerpop.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.tinkerpop.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-stages.liquid diagram=site.data.graph.tinkerpop.diagram %}
<p class="dm-intro">{{ site.data.graph.tinkerpop.considerations_title }}:</p>
<ul class="dm-list">
{%- for item in site.data.graph.tinkerpop.considerations %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
<p class="dm-intro">{{ site.data.graph.tinkerpop.text_after | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<p class="dm-intro">Official references:
{%- for link in site.data.graph.tinkerpop.links %}
<a href="{{ link.url }}" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>{% unless forloop.last %} ·{% endunless %}
{%- endfor %}</p>
</section>

<section class="dm-section" aria-labelledby="querying-graph-data">
<h2 id="querying-graph-data">{{ site.data.graph.queries.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.queries.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.queries.text }}</p>
{% include model-compare.liquid compare=site.data.graph.queries.compare %}
<p class="dm-intro">{{ site.data.graph.queries.note }}</p>
</section>

<section class="dm-section" aria-labelledby="interactive-query-examples">
<h2 id="interactive-query-examples">{{ site.data.graph.query_examples.title }}</h2>
<p class="dm-intro">{{ site.data.graph.query_examples.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.graph.query_examples.steps choice=true label="Query API" %}
<p class="dm-intro dm-notice">{{ site.data.graph.query_examples.notice | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-table.liquid table=site.data.graph.query_examples.execution plain=true %}
</section>

<section class="dm-section" aria-labelledby="native-relationship-traversal">
<h2 id="native-relationship-traversal">{{ site.data.graph.native_traversal.title }}</h2>
<p class="dm-intro">{{ site.data.graph.native_traversal.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.graph.native_traversal.steps choice=true label="Native language" %}
<ul class="dm-list">
{%- for item in site.data.graph.native_traversal.points %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
<p class="dm-intro">{{ site.data.graph.native_traversal.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="graph-performance-and-indexing">
<h2 id="graph-performance-and-indexing">{{ site.data.graph.performance.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.performance.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.performance.text }}</p>
{% include model-compare.liquid compare=site.data.graph.performance.compare %}
<p class="dm-table-note">{{ site.data.graph.performance.diagram_note }}</p>
{% include model-cards.liquid items=site.data.graph.performance.cards columns=3 %}
<p class="dm-intro">{{ site.data.graph.performance.index_text }}</p>
<ul class="dm-list">
{%- for item in site.data.graph.performance.index_costs %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
<p class="dm-intro">{{ site.data.graph.performance.note }}</p>
</section>

<section class="dm-section" aria-labelledby="query-capabilities-and-limitations">
<h2 id="query-capabilities-and-limitations">{{ site.data.graph.limitations.title }}</h2>
<p class="dm-subtitle">{{ site.data.graph.limitations.subtitle }}</p>
<p class="dm-intro">{{ site.data.graph.limitations.text }}</p>
{% include model-diagram.liquid diagram=site.data.graph.limitations.diagram %}
</section>

{% include databases-reference.liquid ref=site.data.graph.limitations.reference id="understand-query-compatibility" cta=false %}

<section class="dm-section" aria-labelledby="strengths">
  <h2 id="strengths">{{ site.data.graph.strengths.title }}</h2>
  {% include model-cards.liquid items=site.data.graph.strengths.items columns=3 %}
</section>

<section class="dm-section" aria-labelledby="trade-offs-what-to-consider">
  <span id="graph-specific-capabilities-and-trade-offs"></span>
  <h2 id="trade-offs-what-to-consider">{{ site.data.graph.tradeoffs.title }}</h2>
  <p class="dm-intro">{{ site.data.graph.tradeoffs.note }}</p>
  {% include model-cards.liquid items=site.data.graph.tradeoffs.items columns=3 %}
  <h3 id="when-to-consider-another-model">{{ site.data.graph.tradeoffs.other.title }}</h3>
  <p class="dm-intro">{{ site.data.graph.tradeoffs.other.text }}</p>
  {% include model-cards.liquid items=site.data.graph.tradeoffs.other.items columns=4 %}
  <p class="dm-intro">{{ site.data.graph.tradeoffs.other.note }}</p>
</section>
</div>

## Technical Guide {#technical-guide}

The detailed reference for building with Graph databases. The sections above explain the concepts; this guide keeps the dependencies, configuration, mapping, `GraphTemplate`, native integrations, queries and repositories. `GraphTemplate`, `Edge` and the provider templates are JNoSQL Specializations; Jakarta NoSQL does not define a Graph API.

### The Property Graph Model {#property-graph-model}
<span id="1-introduction-to-graph-databases"></span><span id="why-graph-databases"></span><span id="2-understanding-vertices-edges-and-properties"></span>

The integrations use the **property graph** model:

* **Vertices (nodes)** represent entities.
* **Edges (relationships)** connect a source vertex to a target vertex and are directed.
* **Labels** classify vertices and edges, such as `Person` or `KNOWS`.
* **Properties** are key-value pairs on vertices and on edges.
* **Traversal** follows edges from one vertex to the next.

An edge has its own identity, label, direction and properties. In `Person --KNOWS--> Person` the edge can hold a `since` property. A relationship is therefore not merely a Java object reference: it is stored and traversed by the database instead of being rebuilt by application code. The entities in the later examples, `Customer` and `Product`, use relationships such as `PURCHASED` and `VIEWED`.

### Requirements & Dependencies {#requirements-and-dependencies}
<span id="3-minimum-requirements"></span><span id="7-adding-the-graph-dependencies"></span><span id="4-one-graph-api-multiple-integrations"></span>

The shared Java, CDI and Jakarta prerequisites are described in [Minimum Requirements](/docs/minimum.html). Apache TinkerPop is not required for every Graph integration: the native Neo4j integration uses the Neo4j Java driver, while the TinkerPop integration depends on Apache TinkerPop. Choose one integration path.

#### Native Neo4j Integration {#neo4j-dependency}

```xml
<dependency>
    <groupId>org.eclipse.jnosql.databases</groupId>
    <artifactId>jnosql-neo4j</artifactId>
    <version>{{ site.jnosql_databases_version }}</version>
</dependency>
```

No TinkerPop or Gremlin dependency is required.

#### Apache TinkerPop Integration {#tinkerpop-dependency}

```xml
<dependency>
    <groupId>org.eclipse.jnosql.databases</groupId>
    <artifactId>jnosql-tinkerpop</artifactId>
    <version>{{ site.jnosql_databases_version }}</version>
</dependency>
```

This integration does not bundle Apache TinkerPop (`gremlin-core` is a provided dependency). Add the TinkerPop dependency required by your graph provider, if the provider does not already bring it, with the version your provider supports:

```xml
<dependency>
    <groupId>org.apache.tinkerpop</groupId>
    <artifactId>gremlin-core</artifactId>
    <version>${tinkerpop.version}</version>
</dependency>
```

The provider itself (for example, a TinkerPop-enabled database) needs its own dependency; see its documentation.

### Database Configuration {#database-configuration}
<span id="8-configuring-a-graph-database"></span>

Eclipse JNoSQL uses [MicroProfile Config](https://microprofile.io/specifications/microprofile-config/). The common properties are:

```properties
jnosql.graph.database=<DATABASE>
jnosql.graph.provider=<PROVIDER>
```

`jnosql.graph.database` selects the database name and `jnosql.graph.provider` selects the provider configuration class; the latter is needed when more than one integration is available. All other properties belong to the chosen provider and are not interchangeable.

#### Native Neo4j {#neo4j-configuration}

```properties
jnosql.neo4j.uri=bolt://localhost:7687
jnosql.neo4j.username=neo4j
jnosql.neo4j.password=${NEO4J_PASSWORD}
jnosql.neo4j.database=neo4j
```

These properties come from the Neo4j integration. Provide the password through an environment variable or your secrets management; do not commit real credentials. The Neo4j integration also reads `jnosql.graph.database`, defaulting to `neo4j`.

#### Apache TinkerPop {#tinkerpop-configuration}

TinkerPop configuration follows the requirements of the chosen provider, including whether it runs embedded or connects to a remote server. The integration selects the provider class with `jnosql.graph.tinkerpop.provider`, and it can also be configured programmatically by producing a TinkerPop `Graph`. See the [TinkerPop integration documentation](https://github.com/eclipse-jnosql/jnosql-databases#tinkerpop-integration) for the details.

Labels, constraints, indexes and the graph schema are prepared in the database itself, using its own tools, before or alongside the application. JNoSQL does not create them from mapping annotations.

### Entity Mapping {#entity-mapping}
<span id="9-mapping-graph-entities"></span>

Graph entities use the common Jakarta NoSQL annotations described in [Mapping Annotations](/docs/annotations.html); there is no graph-specific mapping annotation. A class marked with `@Entity` is stored as a vertex, `@Id` is its identifier, and `@Column` marks each persistent property. Entities need a non-private constructor without parameters.

```java
import jakarta.nosql.Column;
import jakarta.nosql.Entity;
import jakarta.nosql.Id;

@Entity
public class Person {

    @Id
    private String id;

    @Column
    private String name;

    Person() {
    }

    public Person(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public String getId() { return id; }

    public String getName() { return name; }
}
```

The same mapping applies to any other vertex type, such as the `Customer` and `Product` entities used in the examples below:

```java
@Entity
public class Customer {

    @Id
    private String id;

    @Column
    private String name;

    Customer() {
    }

    public Customer(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public String getId() { return id; }

    public String getName() { return name; }
}
```

`Product` has the same structure. The entity name is used as the vertex label, and the `@Column` fields become vertex properties. JNoSQL converts between these objects and the graph representation, so you do not build driver-level nodes or vertices by hand. Edges represent relationships, not fields of the entity. How identifiers are generated and which Java types are supported can vary between integrations.

### Working with GraphTemplate {#working-with-graphtemplate}
<span id="10-graphtemplate--working-with-graph-data"></span><span id="11-creating-relationships-with-the-edge-api"></span>

`GraphTemplate` (`org.eclipse.jnosql.mapping.graph.GraphTemplate`) is the central abstraction for Graph persistence and a JNoSQL Specialization. It extends `SemiStructuredTemplate`, so the familiar `Template` operations (insert, update, find, delete and the fluent API) apply to vertices, and it adds the edge operations.

```java
import jakarta.inject.Inject;
import org.eclipse.jnosql.mapping.graph.GraphTemplate;

@Inject
GraphTemplate template;

public void crud() {
    Customer customer = template.insert(new Customer("c-1", "Ada"));
    Product product = template.insert(new Product("p-1", "Mechanical Keyboard"));

    Optional<Customer> found = template.find(Customer.class, "c-1");

    template.update(new Customer("c-1", "Ada Lovelace"));

    template.delete(Product.class, "p-1");
}
```

Persistence semantics, identifier generation, and what happens to the edges of a deleted vertex depend on the integration and the database. Check your provider's documentation rather than assuming identical behavior.

#### Creating and Managing Edges {#creating-and-managing-edges}

The Edge API is introduced in [Relationship Modeling & Edge API](#relationship-modeling-and-edge-api). The `Edge<S, T>` links a source vertex to a target vertex, directed from source to target, with a label and optional properties:

```java
import org.eclipse.jnosql.mapping.graph.Edge;

Edge<Customer, Product> edge = Edge.source(customer)
        .label("PURCHASED")
        .target(product)
        .property("quantity", 2)
        .property("channel", "online")
        .build();

template.edge(edge);
```

* `source(customer)` is the vertex where the relationship starts.
* `label("PURCHASED")` names the relationship.
* `target(product)` is the vertex where it ends.
* `property(key, value)` adds data to the edge and can be repeated.
* `build()` creates the immutable `Edge`, and `template.edge(edge)` persists it.

The same entities can have a second relationship by changing the label and properties, and `GraphTemplate` also persists an edge directly from its parts:

```java
template.edge(Edge.source(customer)
        .label("VIEWED")
        .target(product)
        .property("channel", "mobile")
        .build());

Edge<Customer, Product> saved = template.edge(
        customer, "PURCHASED", product, Map.of("quantity", 1));
```

Edges are retrieved and removed by identifier or by instance:

```java
Optional<Edge<Customer, Product>> found = template.findEdgeById(saved.id());

template.delete(saved);
template.deleteEdge(saved.id());
```

The database understands the relationship, its direction and its properties. Edge identifiers, and the behavior of deleting a vertex that still has edges, depend on the provider.

### Fluent API {#fluent-api}
<span id="13-fluent-graph-operations"></span>

The Edge builder expresses the source, the label, the target and the properties in reading order. For vertices, the Jakarta NoSQL fluent query API is available because `GraphTemplate` is a `Template`. It supports conditions, sorting and pagination:

```java
List<Customer> customers = template.select(Customer.class)
        .where("name").eq("Ada")
        .orderBy("name").asc()
        .skip(0)
        .limit(10)
        .result();

template.delete(Customer.class)
        .where("name").eq("Ada")
        .execute();
```

These fluent operations are JNoSQL APIs and are not the Gremlin traversal DSL. They filter vertices by property; they do not traverse edges. Support for particular operators depends on the integration.

### Native Graph Integrations {#native-graph-integrations}
<span id="5-apache-tinkerpop-integration"></span><span id="6-native-neo4j-integration"></span><span id="12-querying-graph-data"></span>

`GraphTemplate` does not define a portable traversal API, such as "customers who purchased this product". Traversals beyond property filters, and queries on edge properties, use the provider-specific templates, which are also JNoSQL Specializations. Gremlin and Cypher are different languages with different semantics: JNoSQL does not translate between them, and native queries are not portable across providers.

#### Neo4j and Cypher {#native-neo4j-integration}

`Neo4JTemplate` extends `GraphTemplate` and adds `cypher(String, Map<String, Object>)` and `traverse(startNodeId, relationship, depth)`. This integration uses the Neo4j Java driver and does not expose Gremlin.

```java
@Inject
Neo4JTemplate template;

Stream<Customer> customers = template.cypher(
        "MATCH (c:Customer) WHERE c.name = $name RETURN c",
        Map.of("name", "Ada"));
```

The Cypher text is the native query language, and `cypher(...)` is the Java API that executes it.

#### TinkerPop and Gremlin {#tinkerpop-gremlin-integration}

Apache TinkerPop is a graph computing framework, and the databases that support it are separate providers. JNoSQL does not claim that every TinkerPop-supported database is tested or certified; see the [providers page](https://tinkerpop.apache.org/providers.html) and the [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository for the integrations that JNoSQL verifies. `TinkerpopTemplate` extends `GraphTemplate` and adds Gremlin operations, including `gremlin(String)` and `gremlin(String, Map)`, plus traversal access and `transaction()`.

### Native Queries {#native-queries}

Native queries in repositories are declared with a provider-specific annotation. Neo4j uses `@Cypher` with `Neo4JRepository`, and TinkerPop uses `@Gremlin` with `TinkerPopRepository`. Parameters are bound with `@Param`.

```java
import jakarta.data.repository.Param;
import jakarta.data.repository.Repository;
import org.eclipse.jnosql.databases.neo4j.mapping.Cypher;
import org.eclipse.jnosql.databases.neo4j.mapping.Neo4JRepository;

@Repository
public interface PersonRepository extends Neo4JRepository<Person, String> {

    @Cypher("MATCH (p:Person) WHERE p.name = $name RETURN p")
    List<Person> findByName(@Param("name") String name);
}
```

```java
import org.eclipse.jnosql.databases.tinkerpop.mapping.Gremlin;
import org.eclipse.jnosql.databases.tinkerpop.mapping.TinkerPopRepository;

@Repository
public interface PersonTraversals extends TinkerPopRepository<Person, String> {

    @Gremlin("g.V().hasLabel('Person').has('name', @name)")
    List<Person> findByName(@Param("name") String name);
}
```

Cypher uses `$name` placeholders and Gremlin strings use `@name` placeholders. Each repository interface applies only to its own integration.

### Jakarta Data Repositories {#jakarta-data-repositories}
<span id="14-using-jakarta-data-repositories-with-graph-databases"></span>

Eclipse JNoSQL can expose [Jakarta Data](/docs/jakarta-data.html) repositories for supported graph persistence operations. `BasicRepository` is supported by the Graph mapping module:

```java
import jakarta.data.repository.BasicRepository;
import jakarta.data.repository.Repository;

@Repository
public interface PersonCrudRepository
        extends BasicRepository<Person, String> {
}
```

```java
@Inject
PersonCrudRepository repository;

public void usage() {
    repository.save(new Person("p-1", "Ada"));

    Optional<Person> person = repository.findById("p-1");

    repository.deleteById("p-1");
}
```

Repositories provide entity-oriented persistence, while `GraphTemplate` works explicitly with graph entities and relationships. Jakarta Data does not automatically expose graph relationships or arbitrary traversals, and not every repository operation, derived query or [Jakarta Query](/docs/jakarta-query.html) expression is supported by every Graph integration.

### Provider Differences & Limitations {#provider-differences-and-limitations}
<span id="portability"></span><span id="16-jakarta-ee-data-ecosystem"></span><span id="17-explore-graph-database-integrations"></span>

Graph providers differ in ways the common API does not hide:

* **Programming model.** Entity mapping, `GraphTemplate` and `BasicRepository` are portable Java APIs; the capabilities behind them are not identical.
* **Vertex persistence and edge management.** Support and edge identifier semantics vary.
* **Native queries and traversal.** Gremlin and Cypher are provider-specific.
* **Identifiers, indexes and constraints.** Defined by the database, not generated by JNoSQL.
* **Transactions and relationship lifecycle.** Behavior varies by provider.

Moving between graph databases can require new provider dependencies, configuration changes, data migration, query changes, adaptation of native operations and validation of transaction semantics. Transparent database replacement is not promised.

For the supported operations of each integration, see the [query capabilities reference](https://github.com/eclipse-jnosql/jnosql-databases/blob/main/docs/query-capabilities.adoc) and the [Supported Databases](/docs/supported_dbs.html) catalog. Further resources:

* [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) and [jnosql-extensions](https://github.com/eclipse-jnosql/jnosql-extensions)
* [Apache TinkerPop](https://tinkerpop.apache.org/)
* [Jakarta NoSQL](https://github.com/jakartaee/nosql) and [Jakarta Data](https://github.com/jakartaee/data)
* JNoSQL examples: [demos-se](https://github.com/JNOSQL/demos-se) and [demos-ee](https://github.com/JNOSQL/demos-ee)

<div class="dm" markdown="0">
  {% include mr-cta.liquid cta=site.data.graph.cta id="graph-cta-title" %}
</div>
