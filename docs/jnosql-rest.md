---
layout: default
title: "REST Repository | Generate Java REST APIs with Eclipse JNoSQL"
description: "Generate REST APIs from Jakarta Data repositories with Eclipse JNoSQL, automatic DTO mapping, dynamic HTTP QUERY searches, pagination, security, and OpenAPI integration."
sort: 12
nav_title: REST Repository
nav_group: ecosystem
nav_icon: globe
---

{%- assign rest = site.data.jnosql_rest -%}
<div class="ext rest">
{% include rest-hero.liquid %}
{% include rest-capabilities.liquid %}

{%- assign s = rest.get_started %}
<section class="home-section ext-showcase rest-section jd-layout" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{% include jakarta-data-steps.liquid items=s.steps label=s.label %}
</section>

{%- assign s = rest.operations %}
<section class="home-section ext-showcase rest-section jd-layout" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{% include jakarta-data-steps.liquid items=s.items label=s.label choice=true %}
<div class="rest-intro">{{ s.note | markdownify }}</div>
<div class="rest-subsection" id="{{ s.routes.id }}">
<h3 class="ext-block-title">{{ s.routes.title }}</h3>
<p class="rest-lead">{{ s.routes.text | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
<div class="rest-panels rest-panels--2">
{% include rest-panel.liquid title="Java" lang="java" code=s.routes.code %}
{% include rest-panel.liquid title="HTTP" lang="http" code=s.routes.http %}
</div>
{% include rest-cards.liquid items=s.routes.items compact=true %}
</div>
</section>

{%- assign s = rest.contract %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{% include rest-contract.liquid items=s.compare %}
<p class="ext-note">{{ s.entity_note | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
<div class="rest-panels rest-panels--3">
{%- for p in s.panels %}
{% include rest-panel.liquid title=p.title lang=p.lang code=p.code %}
{%- endfor %}
</div>
{% include rest-cards.liquid items=s.items %}
<div class="rest-subsection">
<h3 class="ext-block-title">{{ s.dependencies.title }}</h3>
<div class="rest-intro">{{ s.dependencies.text | markdownify }}</div>
{%- assign dependencies_code = s.dependencies.code | replace: '@VERSION@', site.jnosql_databases_version -%}
{% include rest-panel.liquid title="pom.xml" lang=s.dependencies.lang code=dependencies_code %}
</div>
<div class="rest-callout">{{ s.caution | markdownify }}</div>
</section>

{%- assign s = rest.search %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{%- assign availability = s.availability | replace: '@VERSION@', site.jnosql_databases_version %}
<p class="ext-note rest-availability">{{ availability | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
<div class="rest-panels">
{%- for p in s.panels %}
{% include rest-panel.liquid title=p.title lang=p.lang code=p.code %}
{%- endfor %}
</div>
<h3 class="ext-block-title">{{ s.operators_title }}</h3>
{% include rest-cards.liquid items=s.operators %}
<div class="rest-subsection">
<p class="rest-lead">{{ s.or_example.text | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
{% include rest-panel.liquid title="Combined filters" lang=s.or_example.lang code=s.or_example.code %}
</div>
<ul class="rest-notes">
{%- for n in s.notes %}
  <li>{{ n | markdownify | remove: '<p>' | remove: '</p>' | strip }}</li>
{%- endfor %}
</ul>
<p class="rest-more"><a class="btn home-btn home-btn-secondary" href="{{ s.link.href | relative_url }}"><span>{{ s.link.label }}</span>{% include icon.liquid name="arrow-right" %}</a></p>
</section>

{%- assign s = rest.pagination %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
<div class="rest-panels rest-panels--3">
{%- for p in s.panels %}
{% include rest-panel.liquid title=p.title lang=p.lang code=p.code %}
{%- endfor %}
</div>
<h3 class="ext-block-title">{{ s.modes_title }}</h3>
{% include rest-cards.liquid items=s.modes %}
<div class="rest-subsection">
<h3 class="ext-block-title">{{ s.cursor.title }}</h3>
<div class="rest-panels rest-panels--2">
{% include rest-panel.liquid title="Java" lang="java" code=s.cursor.java %}
{% include rest-panel.liquid title="HTTP" lang="http" code=s.cursor.http %}
</div>
</div>
<p class="rest-lead">{{ s.root | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
<ul class="rest-notes">
{%- for n in s.notes %}
  <li>{{ n | markdownify | remove: '<p>' | remove: '</p>' | strip }}</li>
{%- endfor %}
</ul>
<p class="rest-more"><a class="btn home-btn home-btn-secondary" href="{{ s.link.href | relative_url }}"><span>{{ s.link.label }}</span>{% include icon.liquid name="arrow-right" %}</a></p>
</section>

{%- assign s = rest.security %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
<div class="rest-panels rest-panels--2">
{% include rest-panel.liquid title="Java" lang="java" code=s.code %}
<div class="rest-rules">
<h3 class="rest-panel-title">{{ s.rules_title }}</h3>
{% include rest-endpoints.liquid items=s.rules %}
</div>
</div>
<ul class="rest-notes">
{%- for n in s.notes %}
  <li>{{ n | markdownify | remove: '<p>' | remove: '</p>' | strip }}</li>
{%- endfor %}
</ul>
</section>

{%- assign s = rest.openapi %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
<p class="rest-optional"><span class="jd-badge">{{ s.badge }}</span> Requires the MicroProfile OpenAPI API on the compile classpath.</p>
<div class="rest-panels rest-panels--2">
{% include rest-panel.liquid title="Java" lang="java" code=s.code %}
<div class="rest-rules">
<h3 class="rest-panel-title">{{ s.preview_title }}</h3>
{% include rest-endpoints.liquid items=s.preview %}
<p class="ext-note">{{ s.preview_note | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
</div>
</div>
<ul class="rest-notes">
{%- for n in s.notes %}
  <li>{{ n | markdownify | remove: '<p>' | remove: '</p>' | strip }}</li>
{%- endfor %}
</ul>
</section>

{% include extensions-cta.liquid content=rest.cta %}
</div>
