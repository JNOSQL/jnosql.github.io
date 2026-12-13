---
layout: default
title: Mapping Annotations Reference
sort: 10
nav_title: Mapping Annotations
nav_group: reference
nav_icon: at-sign
---

<div class="dm">
{%- assign map = site.data.mapping_annotations %}
<section class="dm-hero" aria-labelledby="dm-title">
  <h1 class="dm-brand" id="dm-title">{% include icon.liquid name="at-sign" %}<span>{{ map.hero.label }}</span></h1>
  <p class="dm-headline">{{ map.hero.headline }}</p>
  <p class="dm-subtitle">{{ map.hero.subtitle }}</p>
  <p class="dm-lead">{{ map.hero.text }}</p>
</section>

<section class="dm-section" aria-labelledby="map-architecture">
<h2 id="map-architecture">{{ map.architecture.title }}</h2>
<p class="dm-subtitle">{{ map.architecture.subtitle }}</p>
<p class="dm-intro">{{ map.architecture.text }}</p>
{% include mapping-architecture.liquid content=map.architecture %}
</section>

<section class="dm-section" aria-labelledby="map-benefits">
<h2 id="map-benefits">{{ map.benefits.title }}</h2>
{% include model-cards.liquid items=map.benefits.items columns=4 %}
</section>

<section class="dm-section" aria-labelledby="map-explore">
<h2 id="map-explore">{{ map.explore.title }}</h2>
<p class="dm-intro">{{ map.explore.text }}</p>
{% include jakarta-data-features.liquid items=map.categories grouped=true %}
</section>

<section class="dm-section" aria-labelledby="1-quick-annotation-reference">
<h2 id="1-quick-annotation-reference">1. {{ map.reference.title }}</h2>
<p class="dm-intro">{{ map.reference.text }} All annotations below are in the <code>{{ map.reference.package }}</code> package.</p>
{% include mapping-reference.liquid content=map.reference annotations=map.annotations categories=map.categories %}
</section>
</div>

## Detailed Mapping Documentation {#detailed-mapping-documentation}

Jakarta NoSQL defines annotations that map Java classes and attributes to NoSQL persistence structures. Eclipse JNoSQL implements these mapping concepts across its database integrations, so the same entity model can be reused across the supported database models, subject to what each model and provider can express.

The annotations cover:

* Entity identification.
* Persistent attributes.
* Entity inheritance.
* Embedded values.
* Attribute conversion.
* Query projections.

Not every annotation you will meet belongs to Jakarta NoSQL. CDI qualifiers, Jakarta Data repository annotations, and Eclipse JNoSQL Specializations serve different purposes and are defined by different APIs (see [Annotation Ownership](#annotation-ownership) and [Mapping Portability & Limitations](#mapping-portability-limitations)).

This page is a quick reference. The individual guides explain persistence operations for each model: [Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html) and [Vector](/docs/vector.html).

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="2-basic-entity-mapping">
{% include mapping-heading.liquid id="2-basic-entity-mapping" prefix="2. " title=map.basic.title headline=map.basic.headline subtitle=map.basic.subtitle text=map.basic.text %}
{% include model-cards.liquid items=map.basic.cards columns=3 %}
{% include model-code.liquid code=map.basic.code label="Product entity mapped with Entity, Id and Column" %}
{% include model-diagram.liquid diagram=map.basic.representation %}
</section>
</div>

### Mapping Contract {#basic-mapping-contract}

* `@Entity` targets a class, or a record, and names the database structure after the simple class name by default; `@Entity("products")` overrides it. What the structure is depends on the model: a collection, a bucket, a column family, or a vertex or edge label. The `name` attribute defines the name used in `FROM` clauses of queries when it should differ from the class name. Interfaces and enums cannot be entities.
* `@Id` is required: according to the Jakarta NoSQL API, an entity must have an identifier, and `@Column` alone does not establish identity. It targets a field or a constructor parameter. Identifier types are primitives and their wrappers, `String`, `UUID`, `BigDecimal` and `BigInteger`, or a type adapted with `@Convert`; the API adds that supported identifier types depend on the database model and provider, so no type is universally required. Whether a null identifier is rejected or generated depends on the database and provider.
* `@Column` marks an attribute as persistent and targets a field or a constructor parameter. Attributes without it are not persisted by models that map attribute by attribute, and the default mapped name is the Java attribute name. Key-value providers may instead serialize the whole entity as one value, so `@Column` does not necessarily control which fields are serialized there.
* Persistable attributes are basic Java types, collections such as `List<String>`, embeddable types (see [Embedded Objects](#3-embedded-objects)) and types adapted with `@Convert`. Which types a database stores is decided by the provider, so an unsupported type needs a converter or a different model.

Jakarta NoSQL mapping is not the same as Jakarta Persistence mapping; do not assume that JPA behavior applies to these annotations.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="customize-your-mapping">
{% include mapping-heading.liquid level=3 id="customize-your-mapping" title=map.customize.title headline=map.customize.headline text=map.customize.text %}
{% include jakarta-data-steps.liquid items=map.customize.steps choice=true label="Mapping annotation" %}
</section>
</div>

### Annotation Contract {#annotation-contract}

* **Attributes and defaults.** `@Entity` has `value` and `name`, both defaulting to the simple class name. `@Id` has `value`, defaulting to `_id`. `@Column` has `value`, defaulting to the Java attribute name, and `udt`, which names a database type for [GROUPING](#flat-vs-grouping) embeddables. The [Quick Annotation Reference](#1-quick-annotation-reference) lists every annotation and target.
* **Identifier restrictions.** The identifier of an entity is mapped by `@Id` on a field or constructor parameter. The name from `@Id("sku")` and the identifier value are separate concerns: providers decide the physical identifier name, such as `_id` or `_key`, how a missing value is handled, and whether a generation strategy exists. A time-series provider may require a temporal identifier, and a vector provider may impose its own restrictions.
* **Naming.** `@Entity` names the structure, and `name` names the entity in queries. `@Column` and `@Id` name attributes. Queries refer to the Java attribute name, which the implementation maps to the persistence name.
* **Provider-specific behavior.** The mapped names are logical. How they become a collection, bucket, column family, row key, document field or property is provider behavior.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="classes-constructors-records">
{% include mapping-heading.liquid level=3 id="classes-constructors-records" title=map.styles.title headline=map.styles.headline text=map.styles.text %}
{% include jakarta-data-steps.liquid items=map.styles.steps choice=true label="Java modeling style" %}
</section>
</div>

### Constructor and Record Contract {#constructor-contract}

* **Selection.** The provider instantiates an entity through a no-argument constructor, which may be public, protected or package-private, or through a constructor whose parameters are annotated with `@Id` and `@Column`. If both exist, the annotated constructor is preferred. If no constructor has mapping annotations, the no-argument constructor is used.
* **Multiple constructors.** Only one constructor should carry mapping annotations. A constructor that mixes annotated and unannotated parameters is not defined by the specification, and Eclipse JNoSQL throws a `ConstructorException` when a class has neither a no-argument constructor nor an annotated one.
* **Parameter matching.** A parameter is matched through the name in its annotation, `@Id` defaults to `_id`, and a record component falls back to its component name. Keep parameter names equal to the mapped attribute names.
* **Fields and final attributes.** Fields can be `final` when the constructor assigns them. Keep the field annotations as well, because the API requires field annotations for writing in embeddable types.
* **Records.** Records can be entities and embeddables. A record entity needs an `@Id` component.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="3-embedded-objects">
{% include mapping-heading.liquid id="3-embedded-objects" prefix="3. " title=map.embedded.title headline=map.embedded.headline subtitle=map.embedded.subtitle text=map.embedded.text %}
{% include model-stages.liquid diagram=map.embedded.diagram %}
{% include model-code.liquid code=map.embedded.details_code label="ProductDetails embeddable" %}
{% include model-code.liquid code=map.embedded.owner_code label="Product entity with an embedded ProductDetails attribute" %}
</section>
</div>

`@Embeddable` declares a value type stored as part of its owning entity. It has no identity of its own, so `@Id` is not required, but it needs at least one `@Column` attribute. It is a close relative of a domain-driven design value object: owned by an entity and defined by its attributes, with no separate lifecycle. An embeddable does not become an independently persisted entity.

* **Owning attribute.** The entity declares the embedded attribute with `@Column`, as `details` above. One embeddable type can be reused by several entities.
* **Requirements.** The embeddable is a non-abstract, non-final top-level or static inner class, with a no-argument constructor that may be public, protected or package-private, or a constructor whose parameters are annotated with `@Column`. Enums and interfaces cannot be embeddable.
* **Constructors and records.** Constructor annotations build the instance when reading, and field annotations are required for writing. Records can be embeddable too:

```java
@Embeddable
public record ProductDetails(
        @Column String manufacturer,
        @Column String warranty
) {
}
```

* **Nested composition.** An embeddable can hold instances of other embeddable types.
* **Collections.** Entity attributes that hold embeddables inside collection types depend on the provider. Eclipse JNoSQL's own mapping tests, for example, map a record entity with a `Map<String, ProgramRecord>` attribute, where `ProgramRecord` is an embeddable.
* **Naming collisions and restrictions.** Flat attributes share the namespace of the owning type, so names can clash; see the strategies below. The physical representation depends on the selected model and provider.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="flat-vs-grouping">
{% include mapping-heading.liquid level=3 id="flat-vs-grouping" title=map.strategies.title headline=map.strategies.headline text=map.strategies.text %}
{% include model-stages.liquid diagram=map.strategies.diagram %}
{% include model-diagram.liquid diagram=map.strategies.representations %}
<p class="dm-intro"><strong>FLAT</strong> is the default strategy and needs no attribute.</p>
{% include model-code.liquid code=map.strategies.flat_code label="FLAT embeddable configuration" %}
<p class="dm-intro"><strong>GROUPING</strong> is selected with the <code>Embeddable.EmbeddableType</code> enum.</p>
{% include model-code.liquid code=map.strategies.grouping_code label="GROUPING embeddable configuration" %}
{% include model-table.liquid table=map.strategies.table plain=true %}
</section>
</div>

`@Embeddable` accepts an `Embeddable.EmbeddableType` value, `FLAT` (the default) or `GROUPING`. Every implementation is required to support `FLAT`. Support and behavior of `GROUPING` vary by database, and a provider may require extra configuration such as `@Column(udt = "...")`; an unsupported strategy can raise `UnsupportedOperationException` or `MappingException`.

Grouped embedded mapping is not a native user-defined type. `GROUPING` asks the provider to keep the embedded attributes in a structured type, and `@Column(udt = "product_details")` on the owning attribute names a database type where the provider supports native UDTs. An embedded Java object does not automatically become a native Cassandra or ScyllaDB user-defined type. See [Embedded Documents](/docs/document.html#embedded-documents) in the Document guide and [Native UDT Mapping](/docs/column.html#native-udt-mapping) in the Wide-Column guide.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="4-inheritance-mapping">
{% include mapping-heading.liquid id="4-inheritance-mapping" prefix="4. " title=map.inheritance.title headline=map.inheritance.headline text=map.inheritance.text %}
</section>
</div>

* **Inheriting mapped attributes.** `@MappedSuperclass` shares attributes with subclasses. The superclass is not persistent and has no database structure of its own; its mappings are applied to each entity that extends it.
* **Persisting an entity hierarchy.** `@Inheritance` stores the entities of a hierarchy together, using a discriminator to tell them apart.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="mapped-superclass">
{% include mapping-heading.liquid level=3 id="mapped-superclass" title=map.inheritance.superclass.title headline=map.inheritance.superclass.subtitle text=map.inheritance.superclass.text %}
{% include model-stages.liquid diagram=map.inheritance.superclass.diagram %}
{% include model-code.liquid code=map.inheritance.superclass.superclass_code label="CatalogItem mapped superclass" %}
{% include model-code.liquid code=map.inheritance.superclass.product_code label="Product entity extending CatalogItem" %}
{% include model-code.liquid code=map.inheritance.superclass.service_code label="Service entity extending CatalogItem" %}
</section>
</div>

* **Identifier and attributes.** The `@Id` and `@Column` attributes of the mapped superclass are mapped in the context of each entity that extends it, so every `Product` and `Service` has an identifier and a name. An entity still needs an identifier.
* **Annotation placement.** Use the same mapping annotations as in an entity. The superclass carries `@MappedSuperclass` and no `@Entity`.
* **Queries.** A mapped superclass does not provide polymorphic queries; `Product` and `Service` are separate entities.
* **Provider restrictions.** How the inherited mapping is applied is up to the provider.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="entity-hierarchy">
{% include mapping-heading.liquid level=3 id="entity-hierarchy" title=map.inheritance.hierarchy.title headline=map.inheritance.hierarchy.subtitle text=map.inheritance.hierarchy.text %}
{% include model-stages.liquid diagram=map.inheritance.hierarchy.diagram %}
{% include model-code.liquid code=map.inheritance.hierarchy.code label="Notification hierarchy with EmailNotification and SmsNotification" %}
</section>
</div>

* **Root entity.** `@Inheritance` goes on the root of the hierarchy, which may be a regular or an abstract class. It is the `jakarta.nosql.Inheritance` annotation; do not import Jakarta Persistence inheritance annotations or strategies.
* **Strategy.** Jakarta NoSQL defines one hierarchy mapping: the database structure holds the attributes of every class in the hierarchy. It does not define the relational joined or table-per-class strategies.
* **Concrete entities.** Subclasses are annotated with `@Entity` and, as concrete entity classes, can carry `@DiscriminatorValue`. They use the entity name of the class annotated with `@Inheritance`.
* **Identifier.** The `@Id` of the root is shared by the hierarchy.
* **Abstract entity types.** The root may be abstract, as `Notification` is, and `@DiscriminatorValue` is specified on concrete entity classes.
* **Polymorphic retrieval and provider restrictions.** Inheritance support and the way hierarchies are stored differ between databases, so check your provider's documentation before relying on polymorphic queries.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="discriminator-mapping">
{% include mapping-heading.liquid level=3 id="discriminator-mapping" title=map.inheritance.discriminator.title headline=map.inheritance.discriminator.headline text=map.inheritance.discriminator.text %}
<h4 id="discriminator-column">@DiscriminatorColumn</h4>
<p class="dm-intro">Names the discriminator attribute and goes on the root of the hierarchy. The default name is <code>dtype</code>, and the example sets it to <code>type</code>.</p>
{% include model-code.liquid code=map.inheritance.discriminator.column_code label="Notification root with DiscriminatorColumn" %}
<h4 id="discriminator-value">@DiscriminatorValue</h4>
<p class="dm-intro">Sets the value that identifies a concrete entity type. It can only be specified on a concrete entity class, and the default is the simple class name, so <code>EmailNotification</code> would be stored as <code>EmailNotification</code> without it.</p>
{% include model-code.liquid code=map.inheritance.discriminator.value_code label="EmailNotification with DiscriminatorValue" %}
{% include model-diagram.liquid diagram=map.inheritance.discriminator.representations %}
</section>
</div>

The column holds the type information for every entity in the hierarchy, so the provider can map a stored entity to its concrete class, here `EmailNotification` or `SmsNotification`. Both annotations are optional: without them the discriminator attribute is `dtype` and the value is the simple class name.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="inheritance-comparison">
{% include mapping-heading.liquid level=3 id="inheritance-comparison" title="Inheritance Comparison" headline="Mapped Superclass or Entity Inheritance?" %}
{% include model-table.liquid table=map.inheritance.table plain=true %}
</section>
</div>

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="5-attribute-conversion">
{% include mapping-heading.liquid id="5-attribute-conversion" prefix="5. " title=map.conversion.title headline=map.conversion.headline subtitle=map.conversion.subtitle text=map.conversion.text %}
{% include model-stages.liquid diagram=map.conversion.diagram %}
</section>
</div>

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="domain-value-object">
{% include mapping-heading.liquid level=3 id="domain-value-object" title=map.conversion.value_object.title text=map.conversion.value_object.text %}
{% include model-code.liquid code=map.conversion.value_object.code label="Money value object as a Java record" %}
</section>
</div>

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="attribute-converter">
{% include mapping-heading.liquid level=3 id="attribute-converter" title=map.conversion.converter.title text=map.conversion.converter.text %}
{% include model-code.liquid code=map.conversion.converter.code label="MoneyConverter implementing AttributeConverter" %}
</section>
</div>

* **Interface.** `jakarta.nosql.AttributeConverter<X, Y>` declares `convertToDatabaseColumn(X)` and `convertToEntityAttribute(Y)`. `X` is the attribute type and `Y` is the database type, in that order. Jakarta NoSQL has its own interface, so do not assume that it has the signature of the `AttributeConverter` of another specification.
* **Instantiation and lifecycle.** Eclipse JNoSQL looks the converter up as a CDI bean and, if there is none, creates it through its no-argument constructor. It keeps one instance per converter type, so converters should be stateless.
* **Null handling.** When the attribute value is `null`, Eclipse JNoSQL stores `null` without calling the converter on writing, but the interface does not require every provider to do so, so handle `null` as the example does.
* **Exceptions.** The specification does not define the exceptions of a converter. An invalid stored value, such as a malformed amount, fails with whatever exception the converter throws.
* **Result type.** It is the responsibility of the converter to produce a type the database integration can persist.

**A string is an educational choice.** Serializing a monetary value as a string keeps this example short. It is not a universal production recommendation. A string representation can affect:

* Numeric comparison, for example a range query on the amount.
* Sorting, because `"EUR 100.00"` sorts before `"EUR 20.00"` as text.
* Aggregation, such as a sum of amounts.
* Indexing.
* Currency-aware business rules.

The appropriate database representation depends on the access patterns of the application and the capabilities of the database. A different converter can target a numeric type, or the value can be mapped as an embedded object.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="mapping-the-attribute">
{% include mapping-heading.liquid level=3 id="mapping-the-attribute" title=map.conversion.mapping.title text=map.conversion.mapping.text %}
{% include model-code.liquid code=map.conversion.mapping.code label="Product entity with a converted Money price" %}
</section>
</div>

* **Attribute-level conversion.** `@Convert` targets a field or a constructor parameter, and its `value` is the converter class. It is used together with `@Column` or `@Id`.
* **Supported converted types.** The attribute can have any Java type for which a converter exists, and the converter must produce a type the database supports.
* **Identifiers and embedded attributes.** The `@Convert` documentation allows it on `@Id` attributes, and the `@Id` documentation lists converted types as supported identifier types. Conversion of attributes inside `@Embeddable` types and of collection elements has not been verified here, so check your provider before relying on it.
* **Restrictions.** The converter type argument must match the attribute type, and conversion applies to mapped attributes only.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="explicit-vs-automatic-conversion">
{% include mapping-heading.liquid level=3 id="explicit-vs-automatic-conversion" title=map.conversion.modes.title headline=map.conversion.modes.headline text=map.conversion.modes.text %}
{% include model-cards.liquid items=map.conversion.modes.cards columns=2 %}
{% include model-table.liquid table=map.conversion.modes.table plain=true %}
<p class="dm-intro dm-notice">{{ map.conversion.modes.note }}</p>
</section>
</div>

With `@Converter(autoApply = true)`, the converter applies to every mapped attribute of the converted type unless conversion is explicitly overridden. With the default `autoApply = false`, it applies only where `@Convert` selects it. `autoApply` is available since Jakarta NoSQL 1.1.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="6-query-projections">
{% include mapping-heading.liquid id="6-query-projections" prefix="6. " title=map.projection.title headline=map.projection.headline text=map.projection.text %}
<p class="dm-intro"><code>@Projection</code> <span class="jd-badge">Since Jakarta NoSQL 1.1</span></p>
{% include model-stages.liquid diagram=map.projection.diagram %}
{% include model-code.liquid code=map.projection.projection_code label="ProductSummary projection record" %}
{% include model-code.liquid code=map.projection.query_code label="Typed query returning ProductSummary" %}
</section>
</div>

`@Projection` is available since Jakarta NoSQL 1.1, according to its `@since` documentation, so it is not part of 1.0. The example maps `Product` with the `BigDecimal` price of the earlier model. How the pieces relate:

* **Annotation.** `@Projection` targets a type, and its optional `from` attribute names the source entity.
* **Record.** The target must be a record. Components are matched to query result attributes by name. Use `@Column("path")` on a component to map a different or nested attribute, for example `@Column("user.name") String customerName`.
* **Source entity.** `from` names an `@Entity` class and lets the query omit the `FROM` clause. If the query declares a `FROM` clause, the query takes precedence, and the entity must be compatible with the target type; otherwise the provider may throw `IllegalArgumentException`. Without `from`, write the clause: `template.typedQuery("FROM Product WHERE price < 100", ProductSummary.class)`.
* **Query.** `Template.typedQuery(String, Class)` returns a `TypedQuery`. Bind parameters with `bind` and run it with `result()`, `stream()` or `singleResult()`. The query uses Jakarta Common Query Language (JCQL). It also accepts an `@Entity` class as the result type.
* **Read-only.** A projection is not persisted and is not an entity.

A projection helps an application retrieve and represent selected information. It does not guarantee fewer physical database reads, less network transfer or automatic query optimization, and projection support is not identical across integrations. `typedQuery` depends on provider support: for example, key-value databases in Eclipse JNoSQL currently throw `UnsupportedOperationException`. See [Jakarta NoSQL](/docs/jakarta-nosql.html) and [Jakarta Query](/docs/jakarta-query.html).

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="7-selecting-database-providers-with-cdi">
{% include mapping-heading.liquid id="7-selecting-database-providers-with-cdi" prefix="7. " title=map.providers.title headline=map.providers.headline text=map.providers.text %}
{% include model-stages.liquid diagram=map.providers.diagram %}
</section>
</div>

Four things are easy to confuse:

* **Database model.** Key-value, wide-column, document, graph, time series or vector, expressed as a `DatabaseType`.
* **Database integration.** The Eclipse JNoSQL module that implements a model for a specific database.
* **Configured provider instance.** A named configuration or manager registered by that integration.
* **CDI bean selection.** CDI resolving an injection point to a bean through qualifiers. `@Database` only selects a bean; it does not create a database connection.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="selecting-a-database-model">
{% include mapping-heading.liquid level=3 id="selecting-a-database-model" title="Selecting a Database Model" text="Qualify the injection point with the `DatabaseType` of the model you want." %}
{% include model-code.liquid code=map.providers.model_code label="Injecting a document template with the Database qualifier" %}
</section>
</div>

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="selecting-a-named-provider">
{% include mapping-heading.liquid level=3 id="selecting-a-named-provider" title="Selecting a Named Provider" text="Add the `provider` attribute to choose among several providers of the same model." %}
{% include model-code.liquid code=map.providers.provider_code label="Injecting a document template from the reporting provider" %}
</section>
</div>

* **Package.** `@Database` and `DatabaseType` are in `org.eclipse.jnosql.mapping`. `@Database` is a CDI qualifier that can be applied to fields, methods, parameters and types.
* **Values.** `DatabaseType` has `DOCUMENT`, `COLUMN`, `KEY_VALUE`, `GRAPH`, `TIME_SERIES`, `VECTOR` and `SHARED`, covering the six database models. `provider` defaults to an empty string.
* **Matching.** CDI matches the model and the `provider` name. Without `provider`, the default provider for that type is used. The `provider` value must match the provider used when the matching manager or database configuration is registered.
* **Producers.** Applications that create managers programmatically can expose them through CDI producers annotated with the same `@Database` qualifier.
* **Ambiguity.** A qualifier does not configure another database. Unqualified injection is not always unambiguous when several providers are installed, so qualify the injection point.
* **Configuration.** Provider connection settings stay in the model and integration guides. See the [Supported Databases](/docs/supported_dbs.html) and [Minimum Requirements](/docs/minimum.html) pages, and the model guides: [Key-Value](/docs/key-value.html), [Wide-Column](/docs/column.html), [Document](/docs/document.html), [Graph](/docs/graph.html), [Time Series](/docs/time-series.html) and [Vector](/docs/vector.html).

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="8-jakarta-data-repository-annotations">
{% include mapping-heading.liquid id="8-jakarta-data-repository-annotations" prefix="8. " title=map.integration.title headline=map.integration.headline text=map.integration.text %}
{% include model-stages.liquid diagram=map.integration.diagram %}
{% include model-code.liquid code=map.integration.code label="ProductRepository Jakarta Data repository" %}
</section>
</div>

Jakarta Data defines `@Repository` and `BasicRepository` in `jakarta.data.repository`. They are part of Jakarta Data, not Jakarta NoSQL object mapping. The `Product` entity is still mapped with the Jakarta NoSQL annotations above, and a Jakarta Data implementation such as Eclipse JNoSQL can provide the repository for it. For repository examples and the complete repository reference, see [Jakarta Data](/docs/jakarta-data.html) and the model guides.

<div class="dm" markdown="0">
<section class="dm-section" aria-labelledby="annotation-ownership">
{% include mapping-heading.liquid id="annotation-ownership" title=map.ownership.title headline=map.ownership.headline text=map.ownership.text %}
{% include model-cards.liquid items=map.ownership.cards columns=3 %}
{% include model-table.liquid table=map.ownership.table plain=true %}
<p class="dm-intro">{{ map.ownership.note | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
</section>

<section class="dm-section" aria-labelledby="mapping-across-database-models">
{% include mapping-heading.liquid id="mapping-across-database-models" title=map.across.title headline=map.across.headline text=map.across.text %}
{% include mapping-models.liquid content=map.across %}
</section>

<section class="dm-section" aria-labelledby="mapping-portability-limitations">
{% include mapping-heading.liquid id="mapping-portability-limitations" title=map.portability.title headline=map.portability.headline text=map.portability.text %}
{% include model-diagram.liquid diagram=map.portability.diagram %}
{% include model-table.liquid table=map.portability.table plain=true %}
<h3 class="dm-subhead" id="architectural-distinctions">Important Architectural Distinctions</h3>
<ul class="dm-list dm-list--columns">
  <li>Jakarta NoSQL annotations do not imply Jakarta Persistence semantics.</li>
  <li>Entity mapping does not universally create a database schema.</li>
  <li>Object mapping does not guarantee identical query capabilities.</li>
  <li>Embedded mapping does not automatically create native UDTs.</li>
  <li>Provider-specific capabilities may require explicit configuration.</li>
  <li>Unsupported operations are not automatically emulated, and a provider may throw <code>UnsupportedOperationException</code>.</li>
</ul>
<p class="dm-intro">Standardized annotations give a consistent programming model, but the persistence behavior depends on the database model and provider. The same annotation does not have identical semantics across all six models, and some features, such as <code>GROUPING</code> embeddables, inheritance and <code>typedQuery</code>, are available only where a provider supports them. Specializations such as the Graph <code>GraphTemplate</code> and <code>Edge</code>, the Time Series and Vector APIs and provider templates are Eclipse JNoSQL APIs, not Jakarta mapping annotations.</p>
</section>

{% include databases-reference.liquid ref=map.portability.reference id="mapping-compatibility" cta=false %}

<section class="dm-section" aria-labelledby="mapping-best-practices">
{% include mapping-heading.liquid id="mapping-best-practices" title=map.practices.title subtitle=map.practices.subtitle text=map.practices.text %}
{% include model-cards.liquid items=map.practices.cards columns=3 %}
</section>

<section class="dm-section" aria-labelledby="references">
{% include mapping-heading.liquid id="references" title=map.references.title text=map.references.text %}
<ul class="dm-cards dm-cards--3">
{%- for group in map.references.groups %}
  <li class="dm-card">{% include icon.liquid name=group.icon %}<span><strong>{{ group.title }}</strong><span>{{ group.text }}</span>
    <ul class="dm-list">
    {%- for link in group.links %}
      <li>{{ link | markdownify | remove: '<p>' | remove: '</p>' | strip }}</li>
    {%- endfor %}
    </ul></span></li>
{%- endfor %}
</ul>
</section>

{% include mr-cta.liquid cta=map.cta id="mapping-cta-title" %}
</div>
