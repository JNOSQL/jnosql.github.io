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
<span id="6-configuring-a-vector-database"></span>
<h3 class="dm-subhead" id="requirements-and-dependencies">{{ site.data.vector.dependencies.title }}</h3>
<p class="dm-intro">{{ site.data.vector.dependencies.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-code.liquid code=site.data.vector.dependencies.mapping lang="xml" label="Vector mapping dependency" %}
<p class="dm-intro">{{ site.data.vector.dependencies.provider_text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{%- assign qdrant_dependency = site.data.vector.dependencies.provider | replace: '@VERSION@', site.jnosql_databases_version -%}
{% include model-code.liquid code=qdrant_dependency lang="xml" label="Qdrant provider dependency" %}
<p class="dm-intro">{{ site.data.vector.dependencies.note | replace: '@VERSION@', site.jnosql_databases_version | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<h3 class="dm-subhead" id="choosing-a-vector-database">{{ site.data.vector.dependencies.choosing.title }}</h3>
<p class="dm-intro">{{ site.data.vector.dependencies.choosing.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<ul class="dm-list">
{%- for item in site.data.vector.dependencies.choosing.items %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
<p class="dm-intro">{{ site.data.vector.dependencies.choosing.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

<section class="dm-section" aria-labelledby="from-information-to-embeddings">
<span id="ai-and-rag-architecture"></span>
<h2 id="from-information-to-embeddings">{{ site.data.vector.embeddings.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.embeddings.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.embeddings.text }}</p>
{% include model-stages.liquid diagram=site.data.vector.embeddings.diagram %}
<h3 class="dm-subhead" id="embedding-responsibilities">{{ site.data.vector.embeddings.responsibilities.title }}</h3>
<ul class="dm-list">
{%- for item in site.data.vector.embeddings.responsibilities.items %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
<h3 class="dm-subhead" id="embedding-compatibility">{{ site.data.vector.embeddings.compatibility.title }}</h3>
{% include model-cards.liquid items=site.data.vector.embeddings.compatibility.items columns=3 %}
<p class="dm-intro">{{ site.data.vector.embeddings.compatibility.note }}</p>
</section>

<section class="dm-section" aria-labelledby="vector-persistence-in-rag">
<h2 id="vector-persistence-in-rag">{{ site.data.vector.rag.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.rag.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.rag.text }}</p>
{% include model-stages.liquid diagram=site.data.vector.rag.diagram %}
<p class="dm-intro">{{ site.data.vector.rag.note }}</p>
</section>

<section class="dm-section" aria-labelledby="polyglot-persistence-and-two-stage-retrieval">
<h2 id="polyglot-persistence-and-two-stage-retrieval">{{ site.data.vector.polyglot.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.polyglot.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.polyglot.text }}</p>
{% include model-stages.liquid diagram=site.data.vector.polyglot.diagram %}
<p class="dm-intro">{{ site.data.vector.polyglot.identifiers.text }}</p>
<p class="dm-intro">{{ site.data.vector.polyglot.principle }}</p>
</section>

<section class="dm-section" aria-labelledby="two-complementary-programming-models">
<h2 id="two-complementary-programming-models">{{ site.data.vector.models.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.models.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.models.text }}</p>
{% include model-cards.liquid items=site.data.vector.models.cards columns=2 %}

<h3 class="dm-subhead" id="vectortemplate-and-the-jakarta-nosql-template-api">{{ site.data.vector.models.template.title }}</h3>
<p class="dm-intro">{{ site.data.vector.models.template.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-code.liquid code=site.data.vector.models.template.code label="VectorTemplate persistence example" %}
<p class="dm-intro">{{ site.data.vector.models.template.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>

<h3 class="dm-subhead" id="jakarta-data-repository">{{ site.data.vector.models.repository.title }}</h3>
<p class="dm-intro">{{ site.data.vector.models.repository.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-code.liquid code=site.data.vector.models.repository.code label="Jakarta Data repository example" %}
<p class="dm-intro">{{ site.data.vector.models.repository.inject_text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-code.liquid code=site.data.vector.models.repository.inject label="Repository injection example" %}
<p class="dm-intro">{{ site.data.vector.models.repository.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<h3 class="dm-subhead" id="multiple-vector-providers">{{ site.data.vector.models.multiple.title }}</h3>
<p class="dm-intro">{{ site.data.vector.models.multiple.text | markdownify | remove: '<p>' | remove: '</p>' }}</p>
{% include model-code.liquid code=site.data.vector.models.multiple.code label="Qualified injection example" %}
<p class="dm-intro">{{ site.data.vector.models.multiple.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<ul class="dm-list">
{%- for item in site.data.vector.models.links %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
</section>

<section class="dm-section" aria-labelledby="query-capabilities-and-limitations">
<span id="trade-offs-and-portability"></span><span id="portability"></span>
<h2 id="query-capabilities-and-limitations">{{ site.data.vector.limitations.title }}</h2>
<p class="dm-subtitle">{{ site.data.vector.limitations.subtitle }}</p>
<p class="dm-intro">{{ site.data.vector.limitations.text }}</p>
{% include model-diagram.liquid diagram=site.data.vector.limitations.diagram %}
<h3 class="dm-subhead" id="where-integrations-differ">{{ site.data.vector.limitations.differences.title }}</h3>
<ul class="dm-list dm-list--columns">
{%- for item in site.data.vector.limitations.differences.items %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
<p class="dm-intro">{{ site.data.vector.limitations.differences.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
<p class="dm-intro">{{ site.data.vector.limitations.portability }}</p>
</section>

{% include databases-reference.liquid ref=site.data.vector.limitations.reference id="understand-query-compatibility" cta=false %}

<section class="dm-section" aria-labelledby="strengths">
<h2 id="strengths">{{ site.data.vector.strengths.title }}</h2>
{% include model-cards.liquid items=site.data.vector.strengths.items columns=4 %}
</section>

<section class="dm-section" aria-labelledby="trade-offs-what-to-consider">
<h2 id="trade-offs-what-to-consider">{{ site.data.vector.tradeoffs.title }}</h2>
{% include model-cards.liquid items=site.data.vector.tradeoffs.items columns=3 %}
<p class="dm-intro">{{ site.data.vector.tradeoffs.note }}</p>
<h3 class="dm-subhead" id="when-to-consider-another-model">{{ site.data.vector.tradeoffs.other.title }}</h3>
<p class="dm-intro">{{ site.data.vector.tradeoffs.other.text }}</p>
{% include model-cards.liquid items=site.data.vector.tradeoffs.other.items columns=6 %}
<p class="dm-intro">{{ site.data.vector.tradeoffs.other.note }}</p>
</section>

<section class="dm-section" aria-labelledby="developer-references">
<span id="technical-guide"></span><span id="17-jakarta-ee-data-ecosystem"></span><span id="18-explore-vector-database-integrations"></span>
<h2 id="developer-references">{{ site.data.vector.references.title }}</h2>
<p class="dm-intro">{{ site.data.vector.references.text }}</p>
<ul class="dm-list">
{%- for item in site.data.vector.references.links %}
  <li>{{ item | markdownify | remove: '<p>' | remove: '</p>' }}</li>
{%- endfor %}
</ul>
<p class="dm-intro">{{ site.data.vector.references.note | markdownify | remove: '<p>' | remove: '</p>' }}</p>
</section>

{% include mr-cta.liquid cta=site.data.vector.cta id="vector-cta-title" %}
</div>
