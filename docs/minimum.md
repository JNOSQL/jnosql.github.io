---
layout: default
title: Minimum Requirements
description: The Java, Jakarta CDI, MicroProfile Config, Jakarta JSON-B and Jakarta JSON-P foundation that Eclipse JNoSQL applications need.
sort: 3
nav_title: Minimum Requirements
nav_group: core
nav_icon: checklist
---

<div class="mr" markdown="1">

{% include mr-hero.liquid %}

<section class="mr-section" markdown="1">

<span id="requirements"></span>

## Technology Requirements {#technology-requirements}

{% include mr-requirements.liquid %}

Published Eclipse JNoSQL releases ({{ site.data.minimum_requirements.requirements.releases }}) are built for these minimum versions of the Jakarta EE and MicroProfile APIs. They are the common requirements of the mapping-based integrations. Individual database integrations may add their own requirements, such as a driver, a server version, or extra configuration. See the [JNoSQL Databases repository](https://github.com/eclipse-jnosql/jnosql-databases) and the [Supported Databases](supported_dbs.html) page for provider-specific information.

- **Minimum versus build versions.** The release artifacts build against the CDI 4.1.0, JSON-B 3.0.1, JSON-P 2.1.3 and MicroProfile Config 3.1 APIs.
- **Development branch.** The Java version needed to build JNoSQL from source can be newer than the minimum for published releases: the development branch (2.0.0 milestones) already builds with Java 21 and the same API levels.
- **API versus implementation.** These are API requirements. Java SE applications must also provide implementations, and Jakarta EE runtimes supply them according to the platform and profile they support.

### Before You Begin {#before-you-begin}

JNoSQL relies on Jakarta EE and MicroProfile technologies instead of inventing its own mechanisms for dependency injection and configuration. You do not need to be an expert, but this background makes JNoSQL easier to configure and use:

- Java and basic dependency management (for example, Maven).
- CDI concepts: managed beans and dependency injection.
- Externalized application configuration.

### How the Components Fit Together {#how-the-components-fit-together}

| Component | Responsibility |
|---|---|
| CDI | Manages components and dependency injection |
| MicroProfile Config | Provides externalized database configuration |
| Jakarta JSON-B / JSON-P | Support JSON serialization, binding, and processing where applicable |
| Jakarta NoSQL / Jakarta Data | Provide the persistence programming model |
| Eclipse JNoSQL | Implements and integrates these capabilities with supported NoSQL database providers |

JSON-B and JSON-P are not mandatory stages of every database operation; they are used only by integrations that need them.

</section>

<section class="mr-section" markdown="1">

## Explore the Foundation {#explore-the-foundation}

{% include jakarta-data-features.liquid items=site.data.minimum_requirements.foundation more="Explore more" %}

</section>

<section class="mr-section" markdown="1">

<span id="jakarta-cdi--managing-application-components"></span>

## Jakarta CDI {#jakarta-cdi}

<p class="mr-tagline">Declare What You Need.</p>

Applications are made of components that depend on each other. Constructing them by hand, including every template, repository, and connection setting, is repetitive and hard to change. With [Jakarta CDI](https://jakarta.ee/specifications/cdi/), the runtime discovers, creates, configures, injects, and manages these components, and you declare what you need.

{% include mr-cdi-diagram.liquid %}

JNoSQL integrates with CDI so that its persistence components are available as beans. There are two entry points:

- **`Template`**: the common Jakarta NoSQL persistence abstraction (`jakarta.nosql.Template`) for programmatic operations such as insert, update, find, and delete.
- **Jakarta Data repositories**: interfaces annotated with `@Repository` that give a repository-based programming model, with JNoSQL providing the implementation.

Do not instantiate these CDI-managed components manually. Ask the container for them. A repository must be a valid declaration, and a JNoSQL implementation and database integration must be available for it. The container resolves the corresponding persistence implementation according to its discovery and lifecycle rules.

### Specialized Templates {#specialized-templates}

`Template` is common to all models. JNoSQL also provides model-specific templates that add capabilities beyond the common abstraction: `KeyValueTemplate`, `DocumentTemplate`, `ColumnTemplate`, `GraphTemplate`, `TimeSeriesTemplate`, and `VectorTemplate`. They are injected the same way, for example `@Inject DocumentTemplate template;`. See the model guides for detailed usage: [Key-Value](key-value.html), [Wide-Column](column.html), [Document](document.html), [Graph](graph.html), [Time Series](time-series.html), and [Vector](vector.html).

<span id="running-cdi-in-java-se-and-jakarta-ee"></span>

### Same Programming Model. Different Runtimes. {#same-programming-model-different-runtimes}

<div class="mr-runtime" markdown="1">

Access JNoSQL repositories and templates through CDI. The difference is who starts and manages CDI: Java SE applications explicitly start CDI and retrieve JNoSQL components, while Jakarta EE applications typically receive the same components through `@Inject`. Java SE applications can be enterprise-grade too; the distinction concerns runtime integration, not the importance or scalability of the application.

{% include jakarta-data-steps.liquid items=site.data.minimum_requirements.runtimes choice=true label="Runtime" %}

</div>

The Java SE example imports `jakarta.enterprise.inject.se.SeContainer`, `jakarta.enterprise.inject.se.SeContainerInitializer` and `jakarta.nosql.Template`; the Jakarta EE example imports `jakarta.enterprise.context.ApplicationScoped`, `jakarta.inject.Inject`, `jakarta.nosql.Template` and your own `ProductRepository`.

<span id="jakarta-ee"></span><span id="java-se"></span>

| Java SE | Jakarta EE |
|---|---|
| CDI implementation must be provided (for example, Weld SE or Apache OpenWebBeans); the CDI API alone is not a runtime | CDI is supplied by a compatible runtime |
| Explicit CDI bootstrap and container lifecycle | Container-managed initialization |
| Standalone execution | Application deployment |
| Explicit runtime dependencies | Some APIs and services may be runtime-provided |

A compatible CDI environment and the appropriate JNoSQL dependencies must be on the application classpath, unless the selected runtime supplies them.

**Note:** The JNoSQL model templates are registered as default beans, so `Template` resolves without a qualifier when exactly one model module (for example, only the Document module) is on the classpath. If several model modules or persistence implementations are present, `Template` is ambiguous, and you should select the specific type, such as `DocumentTemplate`, instead.

</section>

<section class="mr-section" markdown="1">

## CDI Bean Discovery {#cdi-bean-discovery}

<p class="mr-tagline">Make Your Components Discoverable.</p>

CDI must discover application components before they can be injected. A `beans.xml` file is a bean-archive descriptor that marks a JAR or WAR as a bean archive.

{% include mr-beans-tree.liquid %}

```xml
<beans xmlns="https://jakarta.ee/xml/ns/jakartaee"
       version="4.0"
       bean-discovery-mode="annotated">
</beans>
```

The `annotated` mode discovers classes that have a bean-defining annotation, such as `@ApplicationScoped`. This descriptor version is also accepted by CDI 4.1. Conventional Maven locations depend on the packaging:

| Packaging | Location |
|---|---|
| JAR / Java SE | `src/main/resources/META-INF/beans.xml` |
| WAR / Jakarta EE | `src/main/webapp/WEB-INF/beans.xml` |

`beans.xml` is not universally mandatory:

- CDI supports implicit bean archives under its discovery rules, and classes with bean-defining annotations can take part in annotated discovery.
- Java SE and Jakarta EE differ in archive discovery. In CDI SE, implicit archive scanning without `beans.xml` has additional conditions that depend on the implementation and configuration.
- Including `beans.xml` is a simple and portable choice for examples and applications.
- It does not replace a CDI implementation or valid bean definitions.

Prefer `annotated` discovery. Avoid `bean-discovery-mode="all"` as a general fix, and note that it is not part of the CDI Lite model. For advanced rules, see the [CDI specification](https://jakarta.ee/specifications/cdi/).

</section>

<section class="mr-section" markdown="1">

<span id="microprofile-config--managing-configuration"></span>

## MicroProfile Config {#microprofile-config}

<p class="mr-tagline">Configure Once. Deploy Anywhere.</p>

Connection settings change between development and production, and the application should not need to be recompiled or repackaged for that. [MicroProfile Config](https://microprofile.io/specifications/config/) provides one mechanism to read configuration values from several sources, and JNoSQL uses it to read database integration settings. MicroProfile Config merges the sources, and a higher ordinal overrides a lower one. These are the three default sources:

{% include mr-ordinals.liquid %}

Custom configuration sources and explicit `config_ordinal` values can change this precedence.

### Configuration Example {#configuration-example}

The conventional Maven location of the properties file is `src/main/resources/META-INF/microprofile-config.properties`, which is packaged on the application classpath:

```properties
# src/main/resources/META-INF/microprofile-config.properties
jnosql.document.database=store
jnosql.mongodb.host=localhost:27017
```

Property names are defined by each database integration; see the [Supported Databases](supported_dbs.html) page and the JNoSQL Databases documentation for the ones your driver uses.

### Overriding with a System Property {#overriding-with-a-system-property}

```bash
java -Djnosql.mongodb.host=database.example.com:27017 -jar app.jar
```

This is a generic illustration of overriding with a JVM system property; `app.jar` stands for your own application.

### Overriding with an Environment Variable {#overriding-with-an-environment-variable}

```bash
export JNOSQL_MONGODB_HOST=database.example.com:27017
```

MicroProfile Config maps a property name to an environment variable by replacing non-alphanumeric characters with `_` and, as a further fallback, converting the name to uppercase. So `jnosql.mongodb.host` can be set as `JNOSQL_MONGODB_HOST`.

### Practical Benefits {#practical-benefits}

- Different settings per deployment environment.
- Containerized and cloud deployments.
- No hardcoded connection settings.

Do not commit sensitive credentials to source code. Environment variables are a deployment mechanism, not a complete secrets-management solution.

### API Versus Implementation {#api-versus-implementation}

MicroProfile Config is a specification. Java SE applications must provide a compatible implementation (for example, SmallRye Config). Some Jakarta EE runtimes provide MicroProfile Config, but this depends on the runtime and the MicroProfile features it supports; do not assume every server includes it.

</section>

<section class="mr-section" markdown="1">

## Working with JSON {#working-with-json}

<p class="mr-tagline">Two Specifications. Complementary Responsibilities.</p>

{% include mr-json.liquid %}

JSON-B maps between Java objects and JSON, while JSON-P works with JSON documents and structures. Neither is a mandatory stage of every JNoSQL operation: database integrations may use native driver codecs or their own conversion mechanisms instead.

<span id="json-b--java-object-serialization"></span>

### Jakarta JSON-B {#jakarta-json-b}

[Jakarta JSON Binding](https://jakarta.ee/specifications/jsonb/) converts Java objects to and from JSON. JNoSQL can use it in its mapping and serialization infrastructure, which is most visible in some Key-Value integrations, where an entity is serialized to JSON before being stored as the value:

```text
Java entity
    |
    v
JSON-B serialization
    |
    v
JSON representation
    |
    v
Key-Value database
```

This is one integration strategy, not the storage architecture of every provider. For example, the Redis and Valkey integrations use a JSON-B instance in their bucket managers, while other providers use native driver codecs or their own conversion mechanisms. JNoSQL databases do not all serialize entities as JSON. See [Serialization and Provider Differences](key-value.html#6-serialization-and-provider-differences) in the Key-Value guide.

<span id="json-p--processing-json-data"></span>

### Jakarta JSON-P {#jakarta-json-p}

[Jakarta JSON Processing](https://jakarta.ee/specifications/jsonp/) provides APIs to read, generate, and process JSON structures directly. JNoSQL users normally work with Java entities, templates, and repositories rather than JSON-P objects. JSON-P may still take part in the underlying JSON processing and integration infrastructure, but not every database integration uses it.

</section>

{% include mr-cta.liquid %}

</div>
