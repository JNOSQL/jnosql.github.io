---
layout: default
title: Vector Databases
sort: 9
nav_title: Vector
nav_group: models
nav_icon: vector
---

<div class="dm">
{% include model-hero.liquid content=site.data.vector %}

{% include model-concept.liquid content=site.data.vector %}
{% include model-workloads.liquid content=site.data.vector %}
{% include model-integrations.liquid content=site.data.vector model="vector" %}

<section class="dm-section" aria-labelledby="vector-quickstart-title">
<h2 id="vector-quickstart-title">{{ site.data.vector.quickstart.title }}</h2>
<p class="dm-intro">{{ site.data.vector.quickstart.text }}</p>
{% include jakarta-data-steps.liquid items=site.data.vector.quickstart.steps %}
</section>

<section class="dm-section" aria-labelledby="vector-capabilities-title">
<h2 id="vector-capabilities-title">{{ site.data.vector.capabilities.title }}</h2>
{% include jakarta-data-features.liquid items=site.data.vector.capabilities.items grouped=true %}
</section>

<section class="dm-section" aria-labelledby="anatomy-of-a-vector-entity">
<h2 id="anatomy-of-a-vector-entity">{{ site.data.vector.anatomy.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.anatomy.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.anatomy.text }}</p>
{% include model-diagram.liquid diagram=site.data.vector.anatomy.diagram %}

<h3 class="dm-subhead" id="model-a-vector-entity">{{ site.data.vector.entity.title }}</h3>
<p class="dm-intro">{{ site.data.vector.entity.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-code.liquid code=site.data.vector.entity.code label="Vector entity example" %}
<p class="dm-intro">{{ site.data.vector.entity.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="vector-representations">
<h2 id="vector-representations">{{ site.data.vector.representations.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.representations.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.representations.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-diagram.liquid diagram=site.data.vector.representations.diagram %}

{% assign dense = site.data.vector.representations.dense %}
<h3 class="dm-subhead" id="{{ dense.anchor }}">{{ dense.title }}</h3>
<p class="dm-intro">{{ dense.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-vector-cells.liquid cells=dense.cells label=dense.label %}
{% include model-code.liquid code=dense.code label="DenseVector example" %}
<p class="dm-intro">{{ dense.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>

{% assign sparse = site.data.vector.representations.sparse %}
<h3 class="dm-subhead" id="{{ sparse.anchor }}">{{ sparse.title }}</h3>
<p class="dm-intro">{{ sparse.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-vector-cells.liquid cells=sparse.cells label=sparse.label sparse=true %}
{% include model-cards.liquid items=sparse.summary columns=3 %}
{% include model-code.liquid code=sparse.code label="SparseVector example" %}
<p class="dm-intro">{{ sparse.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>

{% assign multi = site.data.vector.representations.multi %}
<h3 class="dm-subhead" id="{{ multi.anchor }}">{{ multi.title }}</h3>
<p class="dm-intro">{{ multi.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-diagram.liquid diagram=multi.diagram %}
{% include model-code.liquid code=multi.code label="MultiVector example" %}
<p class="dm-intro">{{ multi.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="fluent-vector-search">
<h2 id="fluent-vector-search">{{ site.data.vector.search_intro.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.search_intro.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.search_intro.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-stages.liquid diagram=site.data.vector.search_intro.diagram %}
<h3 class="dm-subhead" id="vector-search-api-contract">{{ site.data.vector.search_intro.contract.title }}</h3>
<p class="dm-intro">{{ site.data.vector.search_intro.contract.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-table.liquid table=site.data.vector.search_intro.contract.table plain=true %}
<p class="dm-intro">{{ site.data.vector.search_intro.contract.note }}</p>
</section>

<section class="dm-section" aria-labelledby="build-your-vector-search">
<h2 id="build-your-vector-search">{{ site.data.vector.search_modes.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.search_modes.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.search_modes.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include jakarta-data-steps.liquid items=site.data.vector.search_modes.steps choice=true label="Vector search example" %}
</section>

<section class="dm-section" aria-labelledby="traditional-queries-vs-vector-search">
<h2 id="traditional-queries-vs-vector-search">{{ site.data.vector.query_compare.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.query_compare.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.query_compare.text }}</p>
{% include model-query-compare.liquid cards=site.data.vector.query_compare.cards %}
{% include model-code.liquid code=site.data.vector.query_compare.traditional_code label="Traditional query example" %}
{% include model-code.liquid code=site.data.vector.query_compare.vector_code label="Vector search example" %}
<p class="dm-intro">{{ site.data.vector.query_compare.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="similarity-and-distance">
<h2 id="similarity-and-distance">{{ site.data.vector.similarity.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.similarity.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.similarity.text }}</p>
{% include model-metric-cards.liquid items=site.data.vector.similarity.metrics %}
<p class="dm-intro dm-notice">{{ site.data.vector.similarity.note }}</p>
</section>

<section class="dm-section" aria-labelledby="similarity-in-everyday-life">
<h2 id="similarity-in-everyday-life">{{ site.data.vector.analogy.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.analogy.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.analogy.text }}</p>
{% include model-table.liquid table=site.data.vector.analogy.table plain=true %}
{% include model-movie-graph.liquid graph=site.data.vector.analogy.graph %}
{% include model-metric-cards.liquid items=site.data.vector.analogy.explain %}
</section>

<section class="dm-section" aria-labelledby="compare-the-results">
<h2 id="compare-the-results">{{ site.data.vector.compare.title }}</h2>
<p class="dm-intro">{{ site.data.vector.compare.text }}</p>
{% include model-table.liquid table=site.data.vector.compare.table plain=true %}
</section>

{% include model-similarity-calculator.liquid calculator=site.data.vector.calculator %}

<section class="dm-section" aria-labelledby="lexical-versus-semantic-search">
<h2 id="lexical-versus-semantic-search">{{ site.data.vector.lexical.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.lexical.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.lexical.text }}</p>

<h3 class="dm-subhead" id="lexical-search-example">{{ site.data.vector.lexical.lexical.title }}</h3>
<p class="dm-intro">{{ site.data.vector.lexical.lexical.text }}</p>
{% include model-search-results.liquid results=site.data.vector.lexical.lexical query=site.data.vector.lexical.query %}

<h3 class="dm-subhead" id="semantic-search-example">{{ site.data.vector.lexical.semantic.title }}</h3>
<p class="dm-intro">{{ site.data.vector.lexical.semantic.text }}</p>
{% include model-search-results.liquid results=site.data.vector.lexical.semantic query=site.data.vector.lexical.query %}
<p class="dm-intro">{{ site.data.vector.lexical.note }}</p>

<h3 class="dm-subhead" id="complementary-retrieval-approaches">{{ site.data.vector.lexical.approaches.title }}</h3>
<p class="dm-intro">{{ site.data.vector.lexical.approaches.text }}</p>
{% include model-cards.liquid items=site.data.vector.lexical.approaches.cards columns=3 %}
{% include model-table.liquid table=site.data.vector.lexical.approaches.table plain=true %}
</section>

<section class="dm-section" aria-labelledby="metadata-filtering">
<h2 id="metadata-filtering">{{ site.data.vector.metadata.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.metadata.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.metadata.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-stages.liquid diagram=site.data.vector.metadata.diagram %}
<p class="dm-intro">See the <a href="#vector-search-metadata">Metadata Filtering</a> and <a href="#vector-search-combined">Combined Search</a> examples above.</p>

<h3 class="dm-subhead" id="business-filters-still-matter">{{ site.data.vector.metadata.matters.title }}</h3>
<p class="dm-intro">{{ site.data.vector.metadata.matters.text }}</p>
{% include model-table.liquid table=site.data.vector.metadata.matters.table plain=true %}

<h3 class="dm-subhead" id="how-filters-are-evaluated">{{ site.data.vector.metadata.execution.title }}</h3>
<p class="dm-intro">{{ site.data.vector.metadata.execution.text }}</p>
{% include model-cards.liquid items=site.data.vector.metadata.execution.cards columns=3 %}
<p class="dm-intro">{{ site.data.vector.metadata.execution.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<p class="dm-intro dm-notice">{{ site.data.vector.metadata.execution.security }}</p>

<h3 class="dm-subhead" id="threshold-semantics">{{ site.data.vector.metadata.threshold.title }}</h3>
<p class="dm-intro">{{ site.data.vector.metadata.threshold.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-table.liquid table=site.data.vector.metadata.threshold.table plain=true %}
<p class="dm-intro">{{ site.data.vector.metadata.threshold.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="hybrid-search">
<h2 id="hybrid-search">{{ site.data.vector.hybrid.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.hybrid.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.hybrid.text }}</p>
{% include model-stages.liquid diagram=site.data.vector.hybrid.diagram %}
<p class="dm-intro">{{ site.data.vector.hybrid.fusion }}</p>
{% include model-table.liquid table=site.data.vector.hybrid.table plain=true %}
<p class="dm-intro dm-notice">{{ site.data.vector.hybrid.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="vector-indexing-and-performance">
<h2 id="vector-indexing-and-performance">{{ site.data.vector.indexing.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.indexing.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.indexing.text }}</p>
{% include model-ann-diagram.liquid ann=site.data.vector.indexing.ann %}

<h3 class="dm-subhead" id="indexing-and-optimization-techniques">{{ site.data.vector.indexing.techniques.title }}</h3>
<p class="dm-intro">{{ site.data.vector.indexing.techniques.text }}</p>
{% include model-cards.liquid items=site.data.vector.indexing.techniques.cards columns=3 %}
<p class="dm-intro">{{ site.data.vector.indexing.techniques.note }}</p>

<h3 class="dm-subhead" id="architectural-considerations">{{ site.data.vector.indexing.considerations.title }}</h3>
<p class="dm-intro">{{ site.data.vector.indexing.considerations.text }}</p>
{% include model-table.liquid table=site.data.vector.indexing.considerations.table plain=true %}
</section>

<section class="dm-section" aria-labelledby="prepare-your-vector-database">
<span id="indexing-and-configuration"></span>
<h2 id="prepare-your-vector-database">{{ site.data.vector.configuration.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.configuration.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.configuration.text }}</p>
{% include model-cards.liquid items=site.data.vector.configuration.cards columns=4 %}
{% include model-stages.liquid diagram=site.data.vector.configuration.diagram %}

<h3 class="dm-subhead" id="separation-of-responsibilities">{{ site.data.vector.configuration.responsibilities.title }}</h3>
<p class="dm-intro">{{ site.data.vector.configuration.responsibilities.text }}</p>
{% include model-table.liquid table=site.data.vector.configuration.responsibilities.table plain=true %}

<h3 class="dm-subhead" id="provider-configuration-example">{{ site.data.vector.configuration.provider.title }}</h3>
<p class="dm-intro">{{ site.data.vector.configuration.provider.text }}</p>
{% include model-code.liquid code=site.data.vector.configuration.provider.code lang="properties" label=site.data.vector.configuration.provider.code_label %}
{% include model-table.liquid table=site.data.vector.configuration.provider.table plain=true %}
<p class="dm-intro">{{ site.data.vector.configuration.provider.note }}</p>
</section>

<section class="dm-section" aria-labelledby="ai-and-rag-architecture">
<h2 id="ai-and-rag-architecture">{{ site.data.vector.architecture.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.architecture.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.architecture.text }}</p>
{% include model-stages.liquid diagram=site.data.vector.architecture.diagram %}
</section>
<section class="dm-section" aria-labelledby="strengths">
<h2 id="strengths">{{ site.data.vector.strengths.title }}</h2>
{% include model-cards.liquid items=site.data.vector.strengths.items columns=3 %}
</section>

<section class="dm-section" aria-labelledby="trade-offs-what-to-consider">
<h2 id="trade-offs-what-to-consider">{{ site.data.vector.tradeoffs.title }}</h2>
{% include model-cards.liquid items=site.data.vector.tradeoffs.items columns=3 %}
<p class="dm-intro">{{ site.data.vector.tradeoffs.note }}</p>
</section>

<section class="dm-section" aria-labelledby="developer-references">
<h2 id="developer-references">{{ site.data.vector.references.title }}</h2>
<p class="dm-intro">{{ site.data.vector.references.text }}</p>
<ul class="dm-list">
{%- for item in site.data.vector.references.links %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
</section>

{% include mr-cta.liquid cta=site.data.vector.cta id="vector-cta-title" %}
</div>

## Technical Guide {#technical-guide}

## 1. Introduction to Vector NoSQL Databases

A Vector database stores and searches numerical representations of information. A **vector** is an ordered collection of numerical values that represent features or characteristics of some data. Vectors are frequently produced by machine learning models, but their usefulness is not limited to generative AI.

Traditional retrieval is field-based: you ask for the article whose category or year matches a condition. Similarity-oriented retrieval is different: you ask for the articles whose numerical representations are close to a query vector, according to a configured similarity or distance metric.

### Why Choose a Vector Database?

* Similarity search.
* Semantic retrieval.
* Recommendation systems.
* Image and multimedia similarity.
* Feature-based matching.
* Filtered vector searches that combine vector similarity with metadata conditions.
* Integration with machine learning applications.

### Representative Use Cases

* Semantic document search.
* Product recommendations.
* Fraud pattern similarity.
* Customer behavior analysis.
* Knowledge retrieval.
* Retrieval-Augmented Generation (RAG).
* Image and audio similarity.
* Duplicate or near-duplicate detection.

### Trade-offs

* Storage cost of high-dimensional vectors.
* Approximate nearest-neighbor search.
* Index building and maintenance.
* Recall versus latency.
* Similarity metric selection.
* Embedding model compatibility.
* Dimension restrictions.
* Filtering performance.
* Provider-specific indexing options.
* Data updates and reindexing.

Vector databases do not always return exact nearest neighbors. Search accuracy, performance, and supported features depend on the database and its configuration.

## 2. Understanding Vector Representations

A vector consists of numerical dimensions. For example, this is a three-dimensional vector:

```text
[0.12, 0.45, 0.78]
```

Each dimension is a numerical feature. **Similarity** (or its opposite, **distance**) is computed between two vectors with the same dimensions.

### Embeddings

Embeddings are vectors generated to represent information such as text, images, or audio. Two articles that discuss similar concepts may produce nearby embeddings, but whether they are actually close depends on the embedding model and the selected metric.

### Similarity Metrics

* **Cosine similarity** compares the direction of two vectors.
* **Euclidean distance** measures the straight-line distance between two vectors.
* **Dot product** takes both direction and magnitude into account.

These metrics measure different things; their scores do not have interchangeable meanings or identical ranges. The database provider usually determines which metrics and indexing strategies are supported.

### Embedding Generation

**Eclipse JNoSQL does not generate embeddings.** Applications can obtain vectors from language models, image or audio encoders, recommendation models, feature extraction systems, or other numerical pipelines. JNoSQL focuses on mapping, persisting, and querying vectors through Java APIs.

## 3. Minimum Requirements

Vector Mapping uses the common platform requirements described in [Minimum Requirements](/docs/minimum.html). Database integrations can add runtime dependencies, vector-type restrictions, and configuration requirements.

## 4. Choosing a Vector Database

JNoSQL connects to Vector database technologies through provider integrations. When choosing one, consider:

* Supported vector types.
* Maximum dimensions.
* Similarity metrics.
* Exact versus approximate search.
* Index configuration.
* Filtering capabilities.
* Data consistency and update semantics.
* Availability and scalability.
* Operational costs.
* Authentication and deployment options.

The [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases) repository is the primary reference. At the time of writing, it contains Vector drivers for **Qdrant** (`jnosql-qdrant`), **Milvus** (`jnosql-milvus`), and **Weaviate** (`jnosql-weaviate`). API-level support is not provider-level support: not every database supports all three JNoSQL vector representations, so check the driver documentation.

## 5. Adding the Vector Mapping Dependency

```xml
<dependency>
    <groupId>org.eclipse.jnosql.mapping</groupId>
    <artifactId>jnosql-mapping-vector</artifactId>
    <version>${jnosql.version}</version>
</dependency>
```

Set `jnosql.version` in your build to `{{ site.jnosql_databases_version }}` or later, which contains the Vector Mapping module.

You also need a database integration, which is a separate dependency. For example, for Qdrant:

```xml
<dependency>
    <groupId>org.eclipse.jnosql.databases</groupId>
    <artifactId>jnosql-qdrant</artifactId>
    <version>{{ site.jnosql_databases_version }}</version>
</dependency>
```

## 6. Configuring a Vector Database

JNoSQL reads settings through [MicroProfile Config](https://microprofile.io/specifications/microprofile-config/):

```properties
jnosql.vector.database=<DATABASE>
jnosql.vector.provider=<CLASS-DRIVER>
```

`jnosql.vector.database` is the database name, and `jnosql.vector.provider` is the fully qualified provider configuration class. A concrete Qdrant example from the driver documentation:

```properties
jnosql.vector.database=library
jnosql.vector.provider=org.eclipse.jnosql.databases.qdrant.communication.QdrantConfiguration
jnosql.qdrant.host=localhost
jnosql.qdrant.port=6334
jnosql.qdrant.collection.distance=COSINE
jnosql.qdrant.collection.vector.size=3
```

In this driver, the distance metric belongs to the collection configuration; it is not chosen per `search(...)` query. Other providers define their own properties. See [Prepare Your Vector Database](#prepare-your-vector-database) for the responsibilities and the Qdrant properties.

## 7. Mapping Java Entities to Vector Data

A regular Jakarta NoSQL entity can declare **one** persisted field whose type implements `Vector`. The field must be annotated with `@Column`.

```java
import jakarta.nosql.Column;
import jakarta.nosql.Entity;
import jakarta.nosql.Id;
import org.eclipse.jnosql.mapping.vector.Vector;

@Entity
public class Article {

    @Id
    private String id;

    @Column
    private String content;

    @Column
    private String category;

    @Column
    private int year;

    @Column
    private Vector embedding;
}
```

For a vector database, the entity is interpreted conceptually as:

```text
Article
├── id         → identifier
├── embedding  → vector
└── payload
    ├── content
    ├── category
    └── year
```

* **Identifier:** the `@Id` field identifies the entity.
* **Vector:** the attribute whose type implements `Vector` holds the numerical data used for similarity search.
* **Payload:** the other persisted attributes are metadata associated with the vector.

The vector field does not need a particular name such as `embedding`; it is identified through the `Vector` type hierarchy. The mapping contract describes one vector attribute per entity. How the identifier, vector, and payload are serialized is up to each provider.

## 8. DenseVector, SparseVector, and MultiVector

`Vector` is the abstraction, with three implementations:

```mermaid
graph TD
    V[Vector] --> D[DenseVector]
    V --> S[SparseVector]
    V --> M[MultiVector]
```

| Representation | Characteristics | Typical Use |
|---|---|---|
| `DenseVector` | Value for each dimension | Semantic embeddings |
| `SparseVector` | Explicit indexed values | Sparse or lexical embeddings |
| `MultiVector` | Multiple dense vectors | Multi-part representations |

### 8.1 DenseVector

A `DenseVector` stores one value for each dimension.

```java
DenseVector vector = DenseVector.of(
        0.12F,
        0.45F,
        0.78F
);
```

It is commonly used for text semantics, image similarity, recommendations, audio embeddings, and other machine learning features. Memory grows linearly with the number of dimensions, so dimension count directly affects storage and search cost. A dense vector needs at least one dimension, and every component must be finite.

### 8.2 SparseVector

A `SparseVector` stores only the non-zero values together with their positions.

```text
Original:
[0, 0, 7, 0, 0, 0, 0, 0, 3, 0]

Dimensions: 10
Indices:    [2, 8]
Values:     [7, 3]
```

```java
SparseVector vector = SparseVector.of(
        10,
        SparseVector.element(2, 7.0F),
        SparseVector.element(8, 3.0F)
);
```

This is useful when a vector has many dimensions but few explicit values, as with lexical representations or sparse embedding models. The implementation validates that the dimensions are greater than zero, indices are within range, unique and strictly increasing, and that values are finite and non-zero. Not every provider supports sparse vector indexing.

### 8.3 MultiVector

A `MultiVector` represents one logical value through multiple dense vectors.

```text
[
    [0.2, 0.8, 0.1],
    [0.7, 0.1, 0.4],
    [0.3, 0.6, 0.9]
]
```

```java
MultiVector vector = MultiVector.of(
        DenseVector.of(0.2F, 0.8F, 0.1F),
        DenseVector.of(0.7F, 0.1F, 0.4F),
        DenseVector.of(0.3F, 0.6F, 0.9F)
);
```

Use cases include multiple text segments, regions of an image, document sections, or multiple representations of one logical entity. The vectors must not be empty and must all have the same number of dimensions. Having multiple vectors does not imply a particular ranking or aggregation algorithm; those semantics depend on the provider.

## 9. VectorTemplate and the Jakarta NoSQL Template API

`VectorTemplate` (`org.eclipse.jnosql.mapping.vector.VectorTemplate`) builds on the Jakarta NoSQL `Template` model, so the regular mapping and persistence operations still apply. It adds `search(Class)` for vector search.

```java
import jakarta.inject.Inject;
import org.eclipse.jnosql.mapping.vector.VectorTemplate;

@Inject
VectorTemplate template;

// article is a previously constructed Article
// with a compatible vector in its embedding attribute.
template.insert(article);

Optional<Article> result =
        template.find(Article.class, "article-123");
```

`insert` persists the entity, mapping the `Vector` attribute and the payload attributes; `find` retrieves it by identifier. `VectorTemplate` does not abandon the common persistence model; it extends it with an operation that is meaningful for vector databases.

## 10. Fluent Vector Search API

Vector databases often expose proprietary search APIs and query objects. JNoSQL offers a familiar fluent API that works on mapped entities, with less driver-specific boilerplate, composable metadata conditions, result limiting, and threshold filtering. The stages, their order and the validation rules are summarized in [Fluent Vector Search](#fluent-vector-search), and Java examples are in [Build Your Vector Search](#build-your-vector-search).

### 10.1 Basic Vector Search

A basic search chains `search(Article.class)`, `vector(queryVector)`, `limit(Limit.of(10))` and `result()`, where `Limit` is `jakarta.data.Limit`. The query vector must be compatible with the stored representation and the provider's requirements, such as the number of dimensions. The API does not specify the distance calculation or whether the search is exact; that is up to the provider and its configuration. See the [Similarity Search](#vector-search-similarity) example.

### 10.2 Combining Similarity and Metadata Filters

Vector search combines with ordinary conditions, so applications can express similarity together with domain constraints such as category or year. The condition steps offered are `eq`, `ne`, `gt`, `gte`, `lt`, and `lte`, joined with `and` or `or`. Actual filtering support depends on the provider, and filtering is not necessarily pushed into the vector index or evaluated in the same order everywhere. See the [Metadata Filtering](#vector-search-metadata) example and [Metadata Filtering & Thresholds](#metadata-filtering).

### 10.3 Similarity and Distance Thresholds

A threshold constrains the results using the similarity or distance metric configured in the underlying database. `0.85F` does not universally mean "85% similar": metrics have different ranges and meanings, and a threshold for cosine similarity cannot be read the same way as one for Euclidean distance. The semantics are determined by the provider and the configured metric. See the [Threshold Filtering](#vector-search-threshold) example and [Threshold Semantics](#threshold-semantics).

### 10.4 Combining Filters and Thresholds

The order is fixed by the API: `vector(...)`, then optional conditions, then an optional `threshold(...)`, then `limit(...)`, and finally `result()`. Conditions and `threshold` are optional, but `limit` is required before `result()`. See the [Combined Search](#vector-search-combined) example.

## 11. How Vector Search Extends the Fluent API

Vector search reuses familiar Jakarta NoSQL query concepts and adds two vector-specific ones:

* **Query vector:** the numerical reference used to evaluate similarity.
* **Threshold:** an optional condition that restricts results according to the configured metric.

Conditions such as `where` and `and`, and result limiting, stay part of the familiar experience. Developers keep a common Java style without treating vector search as an ordinary scalar-field query. Jakarta NoSQL does not standardize these vector operations; `VectorTemplate` and the search API are Eclipse JNoSQL extensions.

## 12. Vector Search Versus Traditional Queries

A traditional query filters entities using known field values, while a vector search retrieves entities according to similarity or distance to a vector, optionally combined with field conditions. Traditional queries express exact or predicate-based conditions; vector search provides similarity-oriented retrieval. They solve different problems and complement each other. Examples and a visual comparison are in [Traditional Queries vs. Vector Search](#traditional-queries-vs-vector-search), and the relationship with lexical retrieval is in [Lexical vs. Semantic Search](#lexical-versus-semantic-search).

## 13. Using Jakarta Data Repositories

Jakarta Data provides repository abstractions for persistence. The Vector Mapping module supports them: its tests use a `BasicRepository` for the `Article` entity.

```java
import jakarta.data.repository.BasicRepository;
import jakarta.data.repository.Repository;

@Repository
public interface ArticleRepository
        extends BasicRepository<Article, String> {
}
```

* **Jakarta Data repository:** declarative entity persistence and the supported repository operations (such as `save`, `findById`, and `deleteById`).
* **`VectorTemplate`:** use it when you need vector-specific search.

Repository method-name derivation does not express similarity queries, and there is no such thing as a `findSimilarByEmbedding` method. Use `VectorTemplate.search(...)` for similarity search.

## 14. Using Multiple Vector Database Providers

The `@Database` qualifier with `DatabaseType.VECTOR` selects the Vector persistence context:

```java
import org.eclipse.jnosql.mapping.Database;
import org.eclipse.jnosql.mapping.DatabaseType;

@Inject
@Database(DatabaseType.VECTOR)
ArticleRepository repository;
```

`DatabaseType.VECTOR` exists in the framework. Applications that use several named providers can use the same `provider` attribute shown for the other models (for example `@Database(value = DatabaseType.VECTOR, provider = "...")`), such as separating product embeddings from document embeddings. This combination has not been verified for Vector end to end, so check your provider's documentation before relying on it.

## 15. Vector Database Capabilities and Trade-offs

JNoSQL provides the Java abstraction; the selected database determines how vector search is executed.

* **Indexing:** databases may use exact or approximate nearest-neighbor strategies. Algorithms such as HNSW and IVF are common, but not every provider implements them.
* **Similarity metrics:** supported metrics differ. The Qdrant driver, for example, lists `COSINE`, `EUCLID`, `DOT`, and `MANHATTAN`.
* **Dimensionality:** providers can restrict vector dimensions.
* **Sparse and multi-vector support:** not every database supports all three representations.
* **Filtering:** payload filtering is implemented differently by each provider.
* **Performance:** latency and recall depend on index configuration, dataset size, dimension count, and workload.
* **Data updates:** changes can require index maintenance or rebuilding.

### Portability

Switching providers can require changes to dependencies, configuration, index definitions, vector dimensions and formats, similarity metrics, serialization, data migration, and query behavior. JNoSQL reduces coupling at the Java API level, but it does not remove database differences.

## 16. Integrating Vector Persistence with AI Applications

In applications such as semantic search and RAG, the typical flow is:

1. The application receives a document.
2. An external embedding model generates its numerical representation.
3. JNoSQL persists the document, vector, and payload.
4. A user submits a search query.
5. The application generates a query embedding with a compatible model.
6. `VectorTemplate` searches for similar entities.
7. The application processes the results.

JNoSQL is responsible for persistence and retrieval, not model inference or embedding generation. The embedding model used for stored data and for queries must be the same or compatible.

## 17. Jakarta EE Data Ecosystem

* **Jakarta NoSQL:** the mapping annotations (`@Entity`, `@Id`, `@Column`) and the `Template` model.
* **Jakarta Data:** repositories, as in Section 13.
* **[Jakarta Query](/docs/jakarta-query.html):** a common query language for Jakarta persistence technologies, implemented by Eclipse JNoSQL.

`VectorTemplate`, `Vector`, and the vector search API are Eclipse JNoSQL-specific extensions. Neither Jakarta NoSQL nor Jakarta Query currently defines them. See the [Introduction](/docs/introduction.html) for the overall architecture.

## 18. Explore Vector Database Integrations

This guide introduces the JNoSQL Vector programming model. Provider-specific documentation covers connection configuration, index creation, similarity metrics, supported vector representations, filtering, authentication, and performance settings.

* [jnosql-databases](https://github.com/eclipse-jnosql/jnosql-databases)
* [Eclipse JNoSQL](https://github.com/eclipse-jnosql/jnosql)
* [Jakarta NoSQL](https://github.com/jakartaee/nosql)
* [Jakarta Data](https://github.com/jakartaee/data)
* [Supported Databases](/docs/supported_dbs.html)
* Example applications: [demos-se](https://github.com/JNOSQL/demos-se) and [demos-ee](https://github.com/JNOSQL/demos-ee)
