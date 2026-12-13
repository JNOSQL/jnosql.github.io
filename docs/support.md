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

<section class="dm-section" aria-labelledby="independent-professional-services">
{% include mapping-heading.liquid id="independent-professional-services" title=sup.services.title headline=sup.services.subtitle text=sup.services.text %}
{% include model-cards.liquid items=sup.services.cards columns=4 stack=true %}
<p class="dm-notice" role="note"><strong>Independence notice.</strong> {{ sup.services.notice }}</p>
<p class="dm-intro">{{ sup.services.scope }}</p>
</section>

<section class="dm-section" aria-labelledby="service-provider-directory">
{% include mapping-heading.liquid id="service-provider-directory" title=sup.directory.title text=sup.directory.text %}
{%- assign provider_data = site.data.service_providers -%}
{%- assign sorted = provider_data.providers | sort_natural: "name" -%}
{%- assign valid_count = 0 -%}
{%- capture provider_cards -%}
{%- for p in sorted %}
  {%- assign has_site = false -%}
  {%- if p.website and p.website contains "https://" %}{% assign has_site = true %}{% endif -%}
  {%- assign has_mail = false -%}
  {%- if p.email and p.email contains "@" %}{% assign has_mail = true %}{% endif -%}
  {%- assign has_contact = has_site -%}
  {%- if has_mail %}{% assign has_contact = true %}{% endif -%}
  {%- assign complete = false -%}
  {%- if p.name and p.description and p.type %}{% assign complete = has_contact %}{% endif -%}
  {%- if complete %}
    {%- assign valid_count = valid_count | plus: 1 -%}
    {% include service-provider.liquid provider=p categories=provider_data.categories %}
  {%- endif %}
{%- endfor %}
{%- endcapture %}
{%- if valid_count == 0 %}
<p class="dm-notice sp-empty">{{ sup.directory.empty }} <a href="{{ sup.listing.criteria.url }}">{{ sup.listing.criteria.label }}</a></p>
{%- else %}
<ul class="sp-list">{{ provider_cards }}</ul>
<p class="dm-intro">{{ sup.directory.leaving }}</p>
{%- endif %}
</section>

<section class="dm-section" aria-labelledby="become-a-listed-service-provider">
{% include mapping-heading.liquid id="become-a-listed-service-provider" title=sup.listing.title text=sup.listing.text %}
<div class="sp-actions">
  <a class="btn home-btn home-btn-secondary" href="{{ sup.listing.criteria.url }}">{% include icon.liquid name=sup.listing.criteria.icon %}<span>{{ sup.listing.criteria.label }}</span></a>
  <a class="btn home-btn home-btn-secondary" href="{{ sup.listing.request.url }}" target="_blank" rel="noopener noreferrer">{% include icon.liquid name=sup.listing.request.icon %}<span>{{ sup.listing.request.label }}</span>{% include icon.liquid name="external-link" %}<span class="sr-only"> (opens in a new tab)</span></a>
</div>
<p class="dm-intro">{{ sup.listing.privacy }}</p>
</section>
</div>
