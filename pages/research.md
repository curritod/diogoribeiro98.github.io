---
layout: research
title: Research
# Set to true to link the topics to their pages in pages/research/
topic_pages: false
---

# Research

I study Sagittarius A\*, the supermassive black hole at the centre of our galaxy. My work combines theoretical modelling with high-precision observations of the Galactic Centre. I’m particularly interested in how precise observations of stellar orbits and accretion phenomena around Sagittarius A\* can test the limits of General Relativity and inform our understanding of the central regions of other galaxies.

<div class="interests">
{%- for item in site.data.research_interests %}
<section class="interest">
{%- assign img = site.baseurl | append: "/assets/images/research_interests/" | append: item.image %}
<div class="interest-text">
{%- if item.link and page.topic_pages %}
<h2><a href="{{ site.baseurl }}{{ item.link }}">{{ item.title }}</a></h2>
{%- else %}
<h2>{{ item.title }}</h2>
{%- endif %}
<p>{{ item.text }}</p>
</div>
{%- if item.link and page.topic_pages %}
<a class="interest-image-link" href="{{ site.baseurl }}{{ item.link }}"><img class="interest-image" src="{{ img }}" alt="{{ item.alt }}"></a>
{%- else %}
<img class="interest-image" src="{{ img }}" alt="{{ item.alt }}">
{%- endif %}
</section>
{%- endfor %}
</div>
