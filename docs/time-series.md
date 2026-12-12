---
layout: default
title: Time Series Databases
sort: 8
nav_title: Time Series
nav_group: models
nav_icon: chart
---

<div class="dm">
{% include model-hero.liquid content=site.data.time_series %}
{% include model-concept.liquid content=site.data.time_series %}
{% include model-workloads.liquid content=site.data.time_series %}
{% include model-integrations.liquid content=site.data.time_series model="time-series" %}

<section class="dm-section" aria-labelledby="ts-quickstart-title">
<h2 id="ts-quickstart-title">{{ site.data.time_series.quickstart.title }}</h2>
<p class="dm-intro">{{ site.data.time_series.quickstart.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.time_series.quickstart.steps %}
<p class="dm-intro dm-notice">{{ site.data.time_series.quickstart.notice | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="ts-capabilities-title">
<h2 id="ts-capabilities-title">{{ site.data.time_series.capabilities.title }}</h2>
{% include jakarta-data-features.liquid items=site.data.time_series.capabilities.items grouped=true %}
</section>

<section class="dm-section" aria-labelledby="timestamp-semantics">
<h2 id="timestamp-semantics">{{ site.data.time_series.semantics.title }}</h2>
<p class="dm-subtitle">{{ site.data.time_series.semantics.subtitle }}</p>
<p class="dm-intro">{{ site.data.time_series.semantics.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-diagram.liquid diagram=site.data.time_series.semantics.diagram %}

<h3 class="dm-subhead" id="event-time-versus-ingestion-time">{{ site.data.time_series.semantics.time.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.semantics.time.text }}</p>
{% include model-event-timeline.liquid timeline=site.data.time_series.semantics.time.timeline %}
{% include model-cards.liquid items=site.data.time_series.semantics.time.cards columns=3 %}
<p class="dm-intro">{{ site.data.time_series.semantics.time.note }}</p>

<h3 class="dm-subhead" id="timestamp-identity-and-collisions">{{ site.data.time_series.semantics.collisions.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.semantics.collisions.text }}</p>
{% include model-table.liquid table=site.data.time_series.semantics.collisions.table plain=true %}
<p class="dm-intro">{{ site.data.time_series.semantics.collisions.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>

<h3 class="dm-subhead" id="java-temporal-types">{{ site.data.time_series.semantics.types.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.semantics.types.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-table.liquid table=site.data.time_series.semantics.types.table plain=true %}
<p class="dm-intro">{{ site.data.time_series.semantics.types.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="temporal-fluent-api">
<h2 id="temporal-fluent-api">{{ site.data.time_series.temporal.title }}</h2>
<p class="dm-subtitle">{{ site.data.time_series.temporal.subtitle }}</p>
<p class="dm-intro">{{ site.data.time_series.temporal.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<p class="dm-badges">{% for badge in site.data.time_series.temporal.badges %}<span class="jd-badge">{{ badge }}</span> {% endfor %}</p>
<p class="dm-intro dm-notice">{{ site.data.time_series.temporal.notice | markdownify | remove: '<p>' | remove: '</p>' }}</p>

<h3 class="dm-subhead" id="interactive-temporal-visualization">{{ site.data.time_series.temporal.visual.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.temporal.visual.text }}</p>
{% capture ts_chart %}{% include model-temporal-chart.liquid chart=site.data.time_series.temporal.visual.chart %}{% endcapture %}
{% include jakarta-data-steps.liquid items=site.data.time_series.temporal.visual.steps choice=true label="Temporal operation" between=ts_chart %}

<h3 class="dm-subhead" id="intermediate-versus-terminal-operations">{{ site.data.time_series.temporal.kinds.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.temporal.kinds.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-table.liquid table=site.data.time_series.temporal.kinds.table plain=true %}
<ul class="dm-list">
{%- for item in site.data.time_series.temporal.kinds.points %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
</section>

<section class="dm-section" aria-labelledby="combine-time-and-business-conditions">
<h2 id="combine-time-and-business-conditions">{{ site.data.time_series.combine.title }}</h2>
<p class="dm-intro">{{ site.data.time_series.combine.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-stages.liquid diagram=site.data.time_series.combine.diagram %}
{% include model-code.liquid code=site.data.time_series.combine.code label="Combined temporal and attribute query" %}
<p class="dm-intro">{{ site.data.time_series.combine.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="series-modeling">
<h2 id="series-modeling">{{ site.data.time_series.modeling.title }}</h2>
<p class="dm-subtitle">{{ site.data.time_series.modeling.subtitle }}</p>
<p class="dm-intro">{{ site.data.time_series.modeling.text }}</p>
{% include model-stages.liquid diagram=site.data.time_series.modeling.diagram %}
<p class="dm-intro">{{ site.data.time_series.modeling.note }}</p>

<h3 class="dm-subhead" id="understand-cardinality">{{ site.data.time_series.modeling.cardinality.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.modeling.cardinality.text }}</p>
{% include model-cardinality.liquid compare=site.data.time_series.modeling.cardinality %}
<p class="dm-intro">{{ site.data.time_series.modeling.cardinality.impacts_text }}</p>
{% include model-cards.liquid items=site.data.time_series.modeling.cardinality.impacts columns=3 %}
<p class="dm-intro">{{ site.data.time_series.modeling.cardinality.note }}</p>
</section>

<section class="dm-section" aria-labelledby="aggregation-downsampling">
<h2 id="aggregation-downsampling">{{ site.data.time_series.downsampling.title }}</h2>
<p class="dm-subtitle">{{ site.data.time_series.downsampling.subtitle }}</p>
<p class="dm-intro">{{ site.data.time_series.downsampling.text }}</p>
{% include model-downsample.liquid ds=site.data.time_series.downsampling.ds %}
{% include model-cards.liquid items=site.data.time_series.downsampling.benefits columns=3 %}
<p class="dm-intro dm-notice">{{ site.data.time_series.downsampling.lossy }}</p>
<h3 class="dm-subhead" id="aggregation-is-provider-specific">{{ site.data.time_series.downsampling.kinds.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.downsampling.kinds.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-table.liquid table=site.data.time_series.downsampling.kinds.table plain=true %}
</section>

<section class="dm-section" aria-labelledby="retention-data-lifecycle">
<h2 id="retention-data-lifecycle">{{ site.data.time_series.lifecycle.title }}</h2>
<p class="dm-subtitle">{{ site.data.time_series.lifecycle.subtitle }}</p>
<p class="dm-intro">{{ site.data.time_series.lifecycle.text }}</p>
{% include model-lifecycle.liquid lifecycle=site.data.time_series.lifecycle.timeline %}
{% include model-cards.liquid items=site.data.time_series.lifecycle.cards columns=3 %}
<p class="dm-intro">{{ site.data.time_series.lifecycle.ttl | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<h3 class="dm-subhead" id="separation-of-responsibilities">{{ site.data.time_series.lifecycle.responsibilities.title }}</h3>
<p class="dm-intro">{{ site.data.time_series.lifecycle.responsibilities.text }}</p>
{% include model-table.liquid table=site.data.time_series.lifecycle.responsibilities.table plain=true %}
</section>

<section class="dm-section" aria-labelledby="append-oriented-persistence">
<h2 id="append-oriented-persistence">{{ site.data.time_series.append.title }}</h2>
<p class="dm-subtitle">{{ site.data.time_series.append.subtitle }}</p>
<p class="dm-intro">{{ site.data.time_series.append.text }}</p>
{% include model-event-timeline.liquid timeline=site.data.time_series.append.timeline %}
{% include model-cards.liquid items=site.data.time_series.append.cards columns=3 %}
<p class="dm-intro">{{ site.data.time_series.append.contract | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-table.liquid table=site.data.time_series.append.table plain=true %}
</section>

<section class="dm-section" aria-labelledby="query-capabilities-and-limitations">
<h2 id="query-capabilities-and-limitations">{{ site.data.time_series.limitations.title }}</h2>
<p class="dm-subtitle">{{ site.data.time_series.limitations.subtitle }}</p>
<p class="dm-intro">{{ site.data.time_series.limitations.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-diagram.liquid diagram=site.data.time_series.limitations.diagram %}
</section>

{% include databases-reference.liquid ref=site.data.time_series.limitations.reference id="understand-query-compatibility" cta=false %}
</div>

## 1. Introduction to Time Series NoSQL Databases

A Time Series database stores and queries information organized around time. Every observation carries a timestamp, so time is a fundamental part of the data model, not just another attribute.

### Why Choose a Time Series Database?

* Efficient access to time-indexed information.
* Retrieval within temporal ranges.
* Analysis of recent or historical observations.
* Handling high-volume, append-oriented workloads.
* Retention policies, where the database supports them.
* Aggregations and time-based analytics.
* Potential storage optimizations for time-ordered data.

It is particularly useful when applications repeatedly ask:

* What happened during the last hour?
* What are the latest measurements?
* How has a metric changed over time?
* Which events occurred between two timestamps?
* What was the earliest recorded observation?

### Representative Use Cases

* Application monitoring.
* IoT sensors.
* Financial market data.
* Banking transaction events.
* Infrastructure telemetry.
* Industrial equipment measurements.
* Observability and audit-oriented workloads.

### Trade-offs

* High-cardinality identifiers and tags.
* Write ingestion rates.
* Retention and storage costs.
* Late-arriving events.
* Timestamp precision.
* Duplicate timestamps.
* Timezone handling.
* Aggregation capabilities.
* Historical data correction.
* Provider-specific consistency and query semantics.

Not every Time Series database supports identical retention, aggregation, or compression capabilities.

## 2. Modeling Data Around Time

A time series record generally combines a timestamp, an observed value, attributes that identify the measured entity, and optional metadata or tags. This guide uses `SensorReading`:

```java
import jakarta.nosql.Column;
import jakarta.nosql.Entity;
import jakarta.nosql.Id;

import java.time.Instant;

@Entity
public class SensorReading {

    @Id
    private Instant timestamp;

    @Column
    private String sensor;

    @Column
    private double value;

    SensorReading() {
    }

    public SensorReading(Instant timestamp, String sensor, double value) {
        this.timestamp = timestamp;
        this.sensor = sensor;
        this.value = value;
    }

    public Instant getTimestamp() { return timestamp; }

    public String getSensor() { return sensor; }

    public double getValue() { return value; }
}
```

* `@Entity` identifies the mapped entity.
* `@Id` identifies the temporal key used by the Time Series API.
* `@Column` maps persisted attributes.

### Important: Timestamp as the Identifier

The five temporal query operations use the field annotated with `@Id`. The implementation supports these identifier types: `Instant`, `LocalDateTime`, `LocalDate`, `OffsetDateTime`, and `ZonedDateTime`. Using another type makes a temporal operation fail with an `IllegalStateException`.

Time-oriented identity is not necessarily a database's physical partition key, series key, or primary key. Real applications can produce several measurements at the same timestamp, for example from different sensors. Timestamp uniqueness across sensors is **not** guaranteed automatically, so consider collisions, identity constraints, and your provider's series modeling. The tutorial dataset uses unique timestamps for simplicity.

## 3. Minimum Requirements

The Time Series mapping module follows the common platform requirements described in [Minimum Requirements](/docs/minimum.html). Additional dependencies and supported capabilities depend on the database provider.

## 4. Choosing a Time Series Database

Eclipse JNoSQL connects applications to Time Series databases through provider integrations. Consider:

* Query performance over time ranges.
* Ingestion rate.
* Data retention.
* Aggregations.
* Timestamp precision.
* Cardinality.
* Compression and storage costs.
* Distribution and availability.
* Authentication and operations.

The [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository is the authoritative list. At the time of writing, it contains Time Series drivers for **InfluxDB** (`jnosql-influxdb`), **Apache IoTDB** (`jnosql-iotdb`), and **QuestDB** (`jnosql-questdb`). Not every Time Series database can use the JNoSQL mapping API; only databases with an integration can. JNoSQL provides familiar Java persistence abstractions while each provider keeps its specialized capabilities.

## 5. Adding the Time Series Dependency

The mapping module is `jnosql-mapping-timeseries`:

```xml
<dependency>
    <groupId>org.eclipse.jnosql.mapping</groupId>
    <artifactId>jnosql-mapping-timeseries</artifactId>
    <version>${jnosql.version}</version>
</dependency>
```

Use Eclipse JNoSQL `{{ site.jnosql_databases_version }}` or later to get the temporal Fluent API, and set `jnosql.version` accordingly in your build.

Distinguish two layers:

* **The mapping module** provides `TimeSeriesTemplate`, entity mapping, and repository support.
* **A database integration** connects to a concrete database. Each driver already includes the Time Series mapping module. For example, with InfluxDB:

```xml
<dependency>
    <groupId>org.eclipse.jnosql.databases</groupId>
    <artifactId>jnosql-influxdb</artifactId>
    <version>{{ site.jnosql_databases_version }}</version>
</dependency>
```

Drivers released alongside `{{ site.jnosql_databases_version }}` use the mapping module from that release, so the temporal operations are available with them. The operations a database can execute still depend on the driver.

## 6. Configuring a Time Series Database

JNoSQL reads settings through [MicroProfile Config](https://microprofile.io/specifications/microprofile-config/). The generic properties are:

```properties
jnosql.timeseries.database=<DATABASE>
jnosql.timeseries.provider=<CLASS-DRIVER>
```

* `jnosql.timeseries.database` is the database name.
* `jnosql.timeseries.provider` is the fully qualified class of the provider configuration. It is required when more than one Time Series provider is on the classpath.

Provider-specific settings, such as host, port, credentials, or connection options, are defined by each driver. A verified example for InfluxDB 3:

```properties
jnosql.timeseries.provider=org.eclipse.jnosql.databases.influxdb.communication.InfluxDBTimeSeriesConfiguration
jnosql.timeseries.database=metrics
jnosql.influxdb.url=http://localhost:8181
jnosql.influxdb.token=${INFLUXDB_TOKEN}
```

Provide the token through an environment variable or secrets management. For other providers, see the [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) documentation.

## 7. TimeSeriesTemplate — Time-Oriented Persistence

`TimeSeriesTemplate` (`org.eclipse.jnosql.mapping.timeseries.TimeSeriesTemplate`) specializes the common Jakarta NoSQL `Template` abstraction. It keeps the common persistence concepts and overrides `select(Class)` to return a time-aware query that adds the temporal operations.

### Common Persistence Operations

```java
import jakarta.inject.Inject;
import org.eclipse.jnosql.mapping.timeseries.TimeSeriesTemplate;

@Inject
TimeSeriesTemplate template;

SensorReading reading = new SensorReading(
        Instant.now(),
        "sensor-1",
        21.5);

template.insert(reading);

Optional<SensorReading> result =
        template.find(SensorReading.class, reading.getTimestamp());
```

Entities are mapped through the Jakarta NoSQL annotations and the template is obtained through CDI. `update` and `delete(Class, id)` are inherited from `Template` as well, but how a provider treats them is database-specific: many time-series stores are append-oriented, so check your driver before relying on corrections or deletions.

### Why a Specialized Template?

CRUD alone does not express common temporal questions naturally: records within a range, the most recent measurements, or a relative time window. `TimeSeriesTemplate` provides these query semantics without forcing applications to build database-specific native queries.

## 8. Temporal Fluent API: Expressive Time-Based Queries

Time Series databases have their own query languages, range operators, and time-window functions. Without a common Java abstraction, applications become coupled to database-specific query construction. JNoSQL extends the familiar fluent query API with five temporal operations, all applied to the `@Id` attribute.

| Operation | Kind | Semantics |
|-----------|------|-----------|
| `since(start)` | Intermediate | Identifier `>= start` (inclusive) |
| `until(end)` | Intermediate | Identifier `<= end` (inclusive) |
| `last(Duration)` | Intermediate | Identifier within `[now - duration, now]` |
| `latest(n)` | Terminal | Newest `n` observations, newest first |
| `earliest(n)` | Terminal | Oldest `n` observations, oldest first |

The variables used below:

```java
Instant end = Instant.now();
Instant start = end.minus(Duration.ofHours(1));
```

### 8.1 since(start)

`since` keeps observations whose identifier is greater than or equal to `start`. It is inclusive and intermediate, so it can be combined with other conditions. The argument must match the identifier type.

```java
List<SensorReading> readings =
        template.select(SensorReading.class)
                .since(start)
                .result();
```

### 8.2 until(end)

`until` keeps observations whose identifier is less than or equal to `end`. It is inclusive.

```java
List<SensorReading> readings =
        template.select(SensorReading.class)
                .until(end)
                .result();
```

### 8.3 since and until Together

```java
List<SensorReading> readings =
        template.select(SensorReading.class)
                .since(start)
                .until(end)
                .result();
```

Both boundaries are inclusive. A bounded interval is a very common Time Series access pattern. Defining `until` before `since` is accepted, but an `end` earlier than the `start` raises an `IllegalArgumentException`.

### 8.4 last(Duration)

`last` selects observations within a relative window ending at the current time:

```java
List<SensorReading> readings =
        template.select(SensorReading.class)
                .last(Duration.ofHours(24))
                .result();
```

Per the implementation:

* It requires a **positive** duration.
* It supports only identifiers of type `Instant`, `OffsetDateTime`, and `ZonedDateTime`. Local types (`LocalDateTime`, `LocalDate`) are rejected with an `IllegalStateException`, because they would require guessing a time zone. So `last` does not support the same identifier types as `since` and `until`.
* The reference time `now` is read once each time the query is executed and used for both boundaries, `[now - duration, now]`. For `OffsetDateTime` and `ZonedDateTime` the boundaries are expressed in UTC.
* It cannot be combined with `since` or `until`.

### 8.5 latest(n)

`latest(n)` returns the newest `n` observations, ordered by the identifier descending:

```java
List<SensorReading> readings =
        template.select(SensorReading.class)
                .where("sensor").eq("sensor-1")
                .latest(5);
```

It is **terminal**: it returns the results directly, so do not append `.result()`. `n` must be positive.

### 8.6 earliest(n)

`earliest(n)` returns the oldest `n` observations, ordered by the identifier ascending. It is also terminal:

```java
List<SensorReading> readings =
        template.select(SensorReading.class)
                .earliest(5);
```

### 8.7 Combining Temporal and Ordinary Conditions

Temporal conditions are combined with existing conditions using `AND`, so they complement the regular query model:

```java
List<SensorReading> readings =
        template.select(SensorReading.class)
                .where("sensor").eq("sensor-1")
                .since(start)
                .until(end)
                .result();

List<SensorReading> recent =
        template.select(SensorReading.class)
                .where("sensor").eq("sensor-1")
                .last(Duration.ofHours(24))
                .latest(10);
```

Each of `since`, `until`, and `last` can be used once per query.

## 9. Intermediate Versus Terminal Operations

### Intermediate Operations

`since`, `until`, and `last` add temporal constraints and return a stage that can continue to be composed (further conditions, `orderBy`, `result()`, and so on).

### Terminal Operations

`latest(n)` and `earliest(n)` execute the query and return a `List` directly.

```mermaid
graph LR
    A[select] --> B[where]
    B --> C[since / until / last]
    C --> D[result]
    C --> E[latest / earliest]
```

This split makes the fluent interface expressive and models query progression through method chaining.

Temporal filtering always uses the `@Id` attribute. `latest(n)` and `earliest(n)` are not the same as limiting an unordered result set: they order chronologically by the identifier first, and any explicit `orderBy` becomes secondary. Because they define the limit themselves, a limit cannot be configured before them (an `IllegalStateException` is raised).

## 10. Using Jakarta Data Repositories

Jakarta Data provides a declarative programming model for common persistence operations. The same `SensorReading` entity works with a repository:

```java
import jakarta.data.repository.BasicRepository;
import jakarta.data.repository.Repository;

@Repository
public interface SensorReadingRepository
        extends BasicRepository<SensorReading, Instant> {

    List<SensorReading> findBySensor(String sensor);
}
```

```java
import org.eclipse.jnosql.mapping.Database;
import org.eclipse.jnosql.mapping.DatabaseType;

@Inject
@Database(DatabaseType.TIME_SERIES)
SensorReadingRepository repository;
```

You can then save an observation with `repository.save(reading)`, find one with `repository.findById(timestamp)`, and use supported derived queries such as `findBySensor`.

### Repository Versus TimeSeriesTemplate

* **Jakarta Data repository:** declarative persistence and reusable repository operations.
* **`TimeSeriesTemplate`:** explicit time-oriented queries, including relative windows, bounded ranges, and chronological selection.

Repository query derivation does not automatically support the five specialized temporal operations.

## 11. Multiple Time Series Providers

To work with several Time Series databases, qualify the injection point with a provider name:

```java
@Inject
@Database(value = DatabaseType.TIME_SERIES, provider = "metrics")
TimeSeriesTemplate metrics;

@Inject
@Database(value = DatabaseType.TIME_SERIES, provider = "audit")
TimeSeriesTemplate audit;
```

This separates persistence contexts, such as metrics and audit data. Applications that create the database manager programmatically can expose it through CDI with a producer annotated with `@Database(DatabaseType.TIME_SERIES)` that returns a `DatabaseManager`.

## 12. Database-Specific Time Series Capabilities

Different Time Series databases may provide retention policies, compression, downsampling, continuous queries, aggregations, tag-based filtering, timestamp precision settings, specialized indexing, and ingestion optimizations. These are database-specific; `TimeSeriesTemplate` does not standardize them.

### Timestamp Semantics in Practice {#provider-timestamp-semantics}

Consider event time versus ingestion time, timestamp precision, duplicate timestamps, timezones, and out-of-order events. These are modeling concerns, not framework guarantees.

### Portability

Changing providers can require changes to physical data organization, dependencies, configuration, retention settings, aggregations, serialization, query capabilities, and data migration. JNoSQL reduces coupling at the Java API level without eliminating operational and data-model differences.

## 13. Jakarta EE Data Ecosystem

* **Jakarta NoSQL:** the mapping annotations (`@Entity`, `@Id`, `@Column`) and the `Template` model that Time Series builds on.
* **Jakarta Data:** the repository model, as in Section 10.
* **[Jakarta Query](/docs/jakarta-query.html):** a common query language for Jakarta persistence technologies, implemented by Eclipse JNoSQL.

Jakarta NoSQL does not currently define Time Series APIs. `TimeSeriesTemplate` and the temporal operations are Eclipse JNoSQL-specific extensions, not Jakarta Query operations.

## 14. Explore Time Series Database Integrations

This guide introduces the JNoSQL Time Series programming model. For concrete implementations, configuration, and provider-specific behavior, see [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases).

* [Eclipse JNoSQL](https://github.com/eclipse-jnosql/jnosql)
* [Jakarta NoSQL](https://github.com/jakartaee/nosql)
* [Jakarta Data](https://github.com/jakartaee/data)
* [Supported Databases](/docs/supported_dbs.html)
* [Eclipse JNoSQL releases page](https://github.com/eclipse-jnosql/jnosql/releases) for release notes.
