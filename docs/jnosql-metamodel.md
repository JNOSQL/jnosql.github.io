---
layout: default
title: "Static Metamodel | Generated Entity Attributes for Eclipse JNoSQL"
description: "The Eclipse JNoSQL Static Metamodel generates reusable references to your entity attributes, so Jakarta Data, the Template and the fluent API share one definition."
sort: 14
nav_title: Static Metamodel
nav_group: ecosystem
nav_icon: shield-check
---

{%- assign mm = site.data.jnosql_metamodel -%}
<div class="ext rest metamodel">
{% include metamodel-hero.liquid %}
{% include rest-capabilities.liquid caps=mm.capabilities %}

{%- assign s = mm.compare %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
<h2 class="home-section-title" id="{{ s.id }}-title">{{ s.title }}</h2>
<div class="rest-intro">{{ s.intro | markdownify }}</div>
{% include metamodel-compare.liquid %}
<p class="home-statement">{{ s.statement }}</p>
<p class="ext-note">{{ s.note }}</p>
</section>

{%- assign s = mm.diagram %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
<h2 class="home-section-title" id="{{ s.id }}-title">{{ s.title }}</h2>
<div class="rest-intro">{{ s.intro | markdownify }}</div>
{% include metamodel-diagram.liquid %}
</section>

{%- assign s = mm.api %}
<section class="home-section ext-showcase rest-section jd-layout" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{% include jakarta-data-steps.liquid items=s.tabs label=s.label choice=true %}
</section>

{%- assign s = mm.upcoming %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
<h2 class="home-section-title" id="{{ s.id }}-title">{{ s.title }} <span class="mm-tag mm-tag--soon">{% include icon.liquid name="info" %}{{ s.badge }}</span></h2>
<div class="rest-intro">{{ s.intro | markdownify }}</div>
{% include metamodel-upcoming.liquid %}
{% include rest-panel.liquid title=s.example.title lang=s.example.lang code=s.example.code %}
<p class="ext-note">{{ s.note | replace: '@VERSION@', site.jnosql_databases_version }} <a href="{{ s.link.href }}" target="_blank" rel="noopener noreferrer">{{ s.link.label }}<span class="sr-only"> (opens in a new tab)</span></a></p>
</section>

{%- assign s = mm.get_started %}
<section class="home-section ext-showcase rest-section jd-layout" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{% include jakarta-data-steps.liquid items=s.steps label=s.label %}
</section>

{% include extensions-cta.liquid content=mm.cta %}
</div>
