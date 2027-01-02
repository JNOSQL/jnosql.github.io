---
layout: default
title: "JNoSQL Lite | Compile-Time Mapping for Eclipse JNoSQL"
description: "JNoSQL Lite moves Eclipse JNoSQL persistence mapping to build time with annotation processing, reducing runtime reflection while keeping the Jakarta Data and Jakarta NoSQL APIs."
sort: 13
nav_title: JNoSQL Lite
nav_group: ecosystem
nav_icon: bolt
---

{%- assign lite = site.data.jnosql_lite -%}
<div class="ext rest lite">
{% include lite-hero.liquid %}
{% include rest-capabilities.liquid caps=lite.capabilities %}

{%- assign s = lite.design %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
<h2 class="home-section-title" id="{{ s.id }}-title">{{ s.title }}</h2>
<div class="rest-intro">{{ s.intro | markdownify }}</div>
{% include lite-diagram.liquid %}
<p class="home-statement">{{ s.statement }}</p>
</section>

{%- assign s = lite.runtimes %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
<h2 class="home-section-title" id="{{ s.id }}-title">{{ s.title }}</h2>
<p class="ext-sub">{{ s.headline }}</p>
<div class="rest-intro">{{ s.intro | markdownify }}</div>
{% include lite-runtimes.liquid %}
</section>

{%- assign s = lite.get_started %}
<section class="home-section ext-showcase rest-section jd-layout" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{% include jakarta-data-steps.liquid items=s.steps label=s.label %}
</section>

{%- assign s = lite.example %}
<section class="home-section ext-showcase rest-section" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
<div class="rest-panels rest-panels--2">
{%- for p in s.panels %}
{% include rest-panel.liquid title=p.title lang=p.lang code=p.code %}
{%- endfor %}
</div>
{% include rest-cards.liquid items=s.items compact=true %}
</section>

{%- assign s = lite.adoption %}
<section class="home-section ext-showcase rest-section lite-adoption" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
<h2 class="home-section-title" id="{{ s.id }}-title">{{ s.title }}</h2>
{% include rest-cards.liquid items=s.items %}
</section>

{%- assign s = lite.mapping %}
<section class="home-section ext-showcase rest-section jd-layout" id="{{ s.id }}" aria-labelledby="{{ s.id }}-title">
{% include rest-section-head.liquid s=s %}
{% include jakarta-data-steps.liquid items=s.tabs label=s.label choice=true %}
<h3 class="ext-block-title">{{ s.rules_title }}</h3>
<ul class="rest-notes">
{%- for n in s.rules %}
  <li>{{ n | markdownify | remove: '<p>' | remove: '</p>' | strip }}</li>
{%- endfor %}
</ul>
</section>

{% include extensions-cta.liquid content=lite.cta %}
</div>
