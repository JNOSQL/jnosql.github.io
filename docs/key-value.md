---
layout: default
title: Key-Value Databases
sort: 4
nav_title: Key-Value
nav_group: models
nav_icon: key
---

<div class="dm">
{% include model-hero.liquid content=site.data.key_value %}
{% include model-concept.liquid content=site.data.key_value %}
{% include model-workloads.liquid content=site.data.key_value %}
{% include model-integrations.liquid content=site.data.key_value model="key-value" %}

<section class="dm-section" aria-labelledby="kv-quickstart-title">
<h2 id="kv-quickstart-title">{{ site.data.key_value.quickstart.title }}</h2>
<p class="dm-intro">{{ site.data.key_value.quickstart.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.key_value.quickstart.steps %}
</section>

<section class="dm-section" aria-labelledby="kv-capabilities-title">
<h2 id="kv-capabilities-title">{{ site.data.key_value.capabilities.title }}</h2>
{% include jakarta-data-features.liquid items=site.data.key_value.capabilities.items grouped=true more="Explore more" %}
</section>

<section class="dm-section" aria-labelledby="serialization">
<h2 id="serialization">{{ site.data.key_value.serialization.title }}</h2>
<p class="dm-subtitle">{{ site.data.key_value.serialization.subtitle }}</p>
<p class="dm-intro">{{ site.data.key_value.serialization.text }}</p>
{% include model-diagram.liquid diagram=site.data.key_value.serialization.diagram %}
<h3 class="dm-subhead" id="architectural-considerations">{{ site.data.key_value.serialization.considerations_title }}</h3>
{% include model-cards.liquid items=site.data.key_value.serialization.considerations columns=6 %}
<p class="dm-intro">{{ site.data.key_value.serialization.portability }}</p>
<span id="6-serialization-and-provider-differences"></span>
<h3 class="dm-subhead" id="mapping-and-provider-serialization">Mapping and Provider Serialization</h3>
<p class="dm-intro">Storing a Java object requires representing it in a format that the database and its integration can handle. The responsibility is shared between two layers.</p>
<p class="dm-intro"><strong>Java mapping.</strong> JNoSQL maps the Java entity and its identifier according to the Jakarta NoSQL mapping rules. The <code>@Id</code> attribute becomes the key, and the entity is handed to the database integration as the value.</p>
<p class="dm-intro"><strong>Provider serialization.</strong> The integration represents the value in the form required to communicate with and persist data in the selected database. Depending on the provider, this can involve JSON-B, the native client's serialization, or other provider-specific mechanisms. The current integrations are not uniform: for instance, the Redis and Riak integrations store values as JSON produced with JSON-B, while others, such as Infinispan and Hazelcast, pass the value to their native client, which applies its own serialization rules. Do not assume that every provider supports every format; check the <a href="{{ site.data.key_value.serialization.link.url }}">documentation of your integration</a>.</p>
</section>

<section class="dm-section" aria-labelledby="expiration-and-time-to-live">
<h2 id="expiration-and-time-to-live">{{ site.data.key_value.expiration.title }}</h2>
<p class="dm-subtitle">{{ site.data.key_value.expiration.subtitle }}</p>
<p class="dm-intro">{{ site.data.key_value.expiration.text }}</p>
{% include model-timeline.liquid timeline=site.data.key_value.expiration.timeline %}
{% include model-cards.liquid items=site.data.key_value.expiration.stages %}
<p class="dm-intro">{{ site.data.key_value.expiration.note }}</p>
{{ site.data.key_value.expiration.api | markdownify }}
{%- capture ttl_code %}
```java
template.put(session, Duration.ofSeconds(60));
```
{%- endcapture %}
{{ ttl_code | markdownify }}
</section>

<section class="dm-section" aria-labelledby="understand-the-trade-offs">
<h2 id="understand-the-trade-offs">{{ site.data.key_value.tradeoffs.title }}</h2>
<p class="dm-subtitle">{{ site.data.key_value.tradeoffs.subtitle }}</p>
<p class="dm-intro">{{ site.data.key_value.tradeoffs.text }}</p>
{% include model-tradeoffs.liquid groups=site.data.key_value.tradeoffs.groups %}
</section>

{% include databases-reference.liquid ref=site.data.key_value.query_reference id="understand-query-compatibility" cta=false %}
</div>

## Technical Guide {#technical-guide}

The reference documentation for building with Key-Value databases: dependencies, configuration, mapping, templates, repositories and provider differences.

### Requirements & Dependencies {#requirements-and-dependencies}

<span id="2-minimum-requirements"></span><span id="4-adding-the-eclipse-jnosql-dependency"></span>

Make sure your application meets the common [Minimum Requirements](/docs/minimum.html) of Eclipse JNoSQL™. The Key-Value API has no additional platform requirements, although the database integration you choose may declare its own.

To use a specific Key-Value database, add the corresponding integration to your project. Artifact names are listed in the [Supported Databases](/docs/supported_dbs.html) catalog and the driver documentation. For example, to use Redis, add the following Maven dependency to your `pom.xml`:

```xml
<dependency>
  <groupId>org.eclipse.jnosql.databases</groupId>
  <artifactId>jnosql-redis</artifactId>
  <version>{{ site.jnosql_databases_version }}</version>
</dependency>
```

### Database Configuration {#database-configuration}

<span id="5-configuring-database-credentials"></span>

After adding the dependency, configure the connection settings of your database, such as the database name, host, port, and any required authentication. Settings are read through [MicroProfile Config](https://microprofile.io/microprofile-config/), so they can be overridden by the environment.

The available properties are provider-specific; consult the [jnosql-databases repository](https://github.com/eclipse-jnosql/jnosql-databases) for the database you chose. The following properties are for Redis and are not universal:

```properties
jnosql.keyvalue.database=developers
jnosql.redis.port=6379
jnosql.redis.host=localhost
```

When more than one Key-Value driver is on the classpath, also set `jnosql.keyvalue.provider` to select the provider class.

### Entity Mapping {#entity-mapping}

<span id="7-set-up-a-class-with-annotations"></span>

Entities are plain Java classes mapped with the Jakarta NoSQL annotations `@Entity`, `@Id` and `@Column`. The `@Id` attribute is the unique key under which the value is stored, and the `@Column` attributes are the persistable attributes. See the [Mapping Annotations](/docs/annotations.html) reference for every supported annotation.

```java
@Entity
public class UserSession {

  @Id
  private String id;

  @Column
  private String username;

  @Column
  private Instant createdAt;

  // constructors, getters, and setters
}
```

### Working with KeyValueTemplate {#working-with-keyvaluetemplate}

<span id="8-working-with-keyvaluetemplate"></span>

Jakarta NoSQL provides a general persistence abstraction, `jakarta.nosql.Template`. Eclipse JNoSQL provides `org.eclipse.jnosql.mapping.keyvalue.KeyValueTemplate`, which extends `Template` for Key-Value storage.

**Template** provides the persistence operations shared across NoSQL models, such as `insert`, `update`, `delete`, `find`, and queries.

**KeyValueTemplate** extends `Template` with operations suited to Key-Value storage:

* `put` — stores an entity under the key of its `@Id` attribute, replacing any existing value, and returns the saved entity. It also accepts an `Iterable` of entities and a `Duration` time to live (see [Expiration & Time to Live](#expiration-and-time-to-live)).
* `get` — retrieves an `Optional` entity by key and type, or an `Iterable` of entities for several keys.
* `deleteByKey` / `deleteByKeys` — removes entities by identifier.

Inject it with CDI:

```java
@Inject
KeyValueTemplate template;
```

```java
UserSession session = new UserSession("session:101", "alice", Instant.now());

// Store an entity
template.put(session);

// Store an entity that expires, when the provider supports TTL
template.put(session, Duration.ofMinutes(30));

// Retrieve an entity by key
Optional<UserSession> found = template.get("session:101", UserSession.class);

// Delete an entity by key
template.deleteByKey("session:101");
```

Because `KeyValueTemplate` is a `Template`, the common operations (for example `find(UserSession.class, "session:101")`) remain available. Operations the provider cannot execute throw `UnsupportedOperationException`. A pure Key-Value database supports identifier-based access rather than arbitrary attribute filtering, so its fluent query API rejects `and`, `or`, `not`, text predicates, sorting, `skip` and `limit`. See [Jakarta NoSQL](/docs/jakarta-nosql.html) for the template programming model.

### Jakarta Data Repositories {#jakarta-data-repositories}

<span id="9-using-jakarta-data-repositories"></span>

For identifier-based access you can also declare a [Jakarta Data](/docs/jakarta-data.html) repository and let Eclipse JNoSQL provide the implementation:

```java
@Repository
public interface UserSessionRepository extends BasicRepository<UserSession, String> {}
```

```java
@Inject
UserSessionRepository repository;

// Save an entity
repository.save(new UserSession("session:101", "alice", Instant.now()));

// Retrieve an entity by key
Optional<UserSession> found = repository.findById("session:101");

// Delete an entity by key
repository.deleteById("session:101");
```

Not every repository operation, derived query or Jakarta Query expression is available on every Key-Value integration. Querying by fields other than the identifier is limited, and unsupported operations fail with `UnsupportedOperationException`. See the [query compatibility reference](https://github.com/eclipse-jnosql/jnosql-databases/blob/main/docs/query-capabilities.adoc).

### Provider Differences & Limitations {#provider-differences-and-limitations}

<span id="1-introduction-to-key-value-nosql-databases"></span><span id="3-choosing-a-key-value-nosql-database"></span><span id="supported-databases"></span><span id="portability-considerations"></span>

Eclipse JNoSQL supports multiple Key-Value databases through provider integrations. Providers that implement the same JNoSQL abstractions let you preserve much of your Java programming model, including entities, templates, and repositories. This does not make databases interchangeable: capabilities and operational characteristics belong to each provider. A Key-Value database is not automatically faster or more scalable than other models, and transaction guarantees, expiration behavior, performance and scalability depend on the provider, its configuration and the workload.

When choosing a provider, consider:

* Latency and throughput
* Persistence and durability
* Clustering and availability
* Memory consumption
* Expiration and TTL support
* Serialization and storage format
* Operational complexity
* Deployment environment

Switching providers can require changes to:

* Connection configuration
* Provider dependencies
* Serialization settings
* Stored data representations
* Provider-specific capabilities

Even when the Java code stays the same, existing stored data may need migration or transformation. The main benefit is reducing unnecessary coupling, not guaranteeing identical physical storage or behavior. Compare integrations in the [Supported Databases](/docs/supported_dbs.html) catalog, or explore the [supported Key-Value databases](https://github.com/eclipse-jnosql/jnosql-databases) for dependencies, configuration options and provider-specific capabilities.

<div class="dm" markdown="0">
{% include mr-cta.liquid cta=site.data.key_value.cta id="kv-cta-title" %}
</div>
