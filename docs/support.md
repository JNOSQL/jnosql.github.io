---
layout: default
title: Support & Services
sort: 10
nav_title: Support & Services
nav_group: support
nav_icon: support-services
permalink: /docs/support.html
---

<div class="dm" markdown="0">
{%- assign sup = site.data.support %}
<section class="dm-hero dm-hero--logo" aria-labelledby="dm-title">
  <img class="dm-hero-logo" src="{{ sup.hero.logo | relative_url }}" width="{{ sup.hero.logo_width }}" height="{{ sup.hero.logo_height }}" alt="Eclipse JNoSQL">
  <h1 class="dm-brand" id="dm-title">{% include icon.liquid name="support-services" %}<span>{{ sup.hero.label }}</span></h1>
  <p class="dm-headline">{{ sup.hero.headline }}</p>
  <p class="dm-subtitle">{{ sup.hero.subtitle }}</p>
  <p class="dm-lead">{{ sup.hero.text }}</p>
</section>

<section class="dm-section" aria-labelledby="community-support">
{% include mapping-heading.liquid id="community-support" title=sup.community.title headline=sup.community.subtitle text=sup.community.text %}
{% include support-cards.liquid items=sup.community.cards %}
<h3 class="dm-subhead" id="community-support-expectations">{{ sup.community.expectations.title }}</h3>
<p class="dm-intro">{{ sup.community.expectations.text }}</p>
<ul class="dm-list">
{%- for item in sup.community.expectations.items %}
  <li>{{ item }}</li>
{%- endfor %}
</ul>
<p class="dm-notice">{{ sup.community.expectations.note }}</p>
</section>
</div>
