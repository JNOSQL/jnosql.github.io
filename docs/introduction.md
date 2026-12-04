---
layout: default
title: Introduction
sort: 1
nav_title: Introduction
nav_group: intro
nav_icon: home
---

<div class="home-decor" aria-hidden="true"></div>

# Eclipse JNoSQL™ — Modern NoSQL Persistence for Enterprise Java

Eclipse JNoSQL™ is an open-source Java framework that implements the [Jakarta NoSQL](/docs/jakarta-nosql.html), [Jakarta Data](/docs/jakarta-data.html), and [Jakarta Query](/docs/jakarta-query.html) specifications, providing a modern and consistent way to work with NoSQL databases in enterprise Java applications. It supports six NoSQL database models: **Key-Value**, **Wide-Column**, **Document**, **Graph**, **Time Series**, and **Vector**.

Standardized Java APIs let an application use several kinds of NoSQL databases (polyglot persistence) with a consistent programming model: CDI-based injection, entity mapping, repositories, and templates. Not every database supports the same query operations or persistence semantics, so JNoSQL provides a common foundation plus model-specific APIs rather than a single universal interface. Eclipse JNoSQL reduces persistence boilerplate and keeps the specific features of each database within reach, which improves developer productivity without limiting you to the lowest common denominator.

> **Implementation and certification:** that Eclipse JNoSQL implements a specification describes the code base. It is not a statement about formal specification certification, about which released version contains a given capability, or about support for every database. Check the [release notes](https://github.com/eclipse-jnosql/jnosql/releases) and the [Supported Databases](/docs/supported_dbs.html) page for what a given version provides.

New to the requirements? See the [Minimum Requirements](/docs/minimum.html).

## Built on Jakarta EE Standards

Eclipse JNoSQL is aligned with key Jakarta EE specifications for data access and NoSQL persistence. Each covers a different concern, and they are complementary rather than interchangeable.

{% include spec-cards.liquid %}

The specification sources are [jakartaee/data](https://github.com/jakartaee/data), [jakartaee/nosql](https://github.com/jakartaee/nosql), and [jakartaee/query](https://github.com/jakartaee/query).

## Architecture

A layered architecture built on Jakarta EE specifications, with Eclipse JNoSQL as the implementation that connects Java applications to NoSQL databases. The diagram shows database models, not a selection of supported products.

{% include architecture.liquid %}

## One Framework. Six Database Models.

Use the right NoSQL model for your application while keeping a familiar, standards-oriented Java programming experience. Each model has its own guide.

| Model | Description | Typical use cases |
|---|---|---|
| **[Key-Value](/docs/key-value.html)** | Efficient key-based data access. | Caching, session management, fast lookups |
| **[Wide-Column](/docs/column.html)** | Distributed column-family data storage. | Large datasets, high-throughput applications, distributed systems |
| **[Document](/docs/document.html)** | Flexible document-oriented persistence. | Product catalogs, content, user profiles |
| **[Graph](/docs/graph.html)** | Relationship-oriented data access and traversal. | Fraud detection, relationship analysis, recommendations |
| **[Time Series](/docs/time-series.html)** | Time-indexed data storage and retrieval. | Metrics, financial events, monitoring, IoT |
| **[Vector](/docs/vector.html)** | High-dimensional vector persistence and similarity-oriented retrieval. | Semantic search, recommendations, embeddings, AI-assisted applications, RAG |

Each guide includes the entity mapping, the specialized template (`KeyValueTemplate`, `ColumnTemplate`, `DocumentTemplate`, `GraphTemplate`, `TimeSeriesTemplate`, or `VectorTemplate`), and examples for that model. Apache TinkerPop is an important graph technology in this ecosystem, but it is not the whole of the Graph architecture; see the [Graph guide](/docs/graph.html). For the integrations available for each model, see the [Supported Databases](/docs/supported_dbs.html).

## Programming Model

* **Entity mapping:** plain Java classes described with `@Entity`, `@Id`, `@Column`, and related annotations. See [Jakarta NoSQL](/docs/jakarta-nosql.html#object-mapping) and the [Mapping Annotations](/docs/annotations.html) reference.
* **Repositories:** interfaces whose implementation Eclipse JNoSQL provides, with derived queries, `@Query`, sorting, and pagination. See [Jakarta Data](/docs/jakarta-data.html).
* **Templates and the Fluent API:** `Template` and model-specific templates for explicit persistence operations and query construction. See [Jakarta NoSQL](/docs/jakarta-nosql.html#the-template-api).
* **Common queries:** the Jakarta Common Query Language shared across the Jakarta persistence specifications. See [Jakarta Query](/docs/jakarta-query.html).
* **CDI integration:** entities, templates, and repositories are discovered and injected through CDI.
* **NoSQL-specific capabilities:** features such as time to live remain available through specialized templates. See [Jakarta NoSQL](/docs/jakarta-nosql.html#nosql-specific-capabilities).

## Why Eclipse JNoSQL

* Increase productivity performing common NoSQL operations
* Rich object mapping integrated with Contexts and Dependency Injection (CDI)
* Repository abstractions, Java-based queries, and fluent APIs
* Persistence lifecycle events
* A specific template API for each NoSQL model
* Annotation-oriented, using JPA-like naming where it makes sense
* Extensible to explore the particular behavior of each NoSQL database
* Apache TinkerPop integration for graph databases

## Database Flexibility Without Hiding Differences

Eclipse JNoSQL reduces unnecessary coupling between your application and specific database drivers. Providers can still differ in:

* Serialization
* Query capabilities
* Consistency
* Transactions
* TTL support
* Indexing
* Performance characteristics
* Database-native operations

Changing providers may therefore require configuration changes, data migration, and application adjustments. JNoSQL lets applications use standardized abstractions where appropriate while retaining access to provider-specific features through specialized templates and extensions.

The [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository is the reference for the supported database integrations, their dependencies, and configuration.

## Community and Further Reading

Eclipse JNoSQL™ is an [Eclipse Foundation](https://www.eclipse.org/) project. For governance, releases, and contributors, visit the [Eclipse JNoSQL project page](https://projects.eclipse.org/projects/technology.jnosql).

- [Eclipse JNoSQL source](https://github.com/eclipse-jnosql/jnosql)
- [Database integrations](https://github.com/eclipse-jnosql/jnosql-databases)
- [Time Series section](https://github.com/eclipse-jnosql/jnosql/blob/main/README.adoc#time-series) and [Vector Database section](https://github.com/eclipse-jnosql/jnosql/blob/main/README.adoc#vector-database) of the Eclipse JNoSQL README
- [Example applications](https://github.com/JNOSQL/demos-se) ([Jakarta EE demos](https://github.com/JNOSQL/demos-ee))
- [Contributing guide](https://github.com/eclipse-jnosql/jnosql/blob/main/CONTRIBUTING.adoc)
- [Mailing list](https://accounts.eclipse.org/mailing-list/jnosql-dev)
- [Website](https://www.jnosql.org/)
