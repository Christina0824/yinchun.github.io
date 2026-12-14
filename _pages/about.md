---
permalink: /
title: Yin-Chun Lin
description: Academic website of Yin-Chun Lin
lang: en
translation_url: /zh-tw/
layout: zh-home
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

  <header class="flow-preview__scene flow-preview__opening">
    <div>
      <div class="flow-preview__name">
        <h1 id="home-title">{{ page.title }}</h1>
        <span class="flow-preview__name-secondary" lang="zh-TW">{{ site.data.site_identity.name_zh | escape }}</span>
      </div>
      <p class="flow-preview__role">Postdoctoral Researcher<br>National Academy for Educational Research, Taiwan</p>
      <p class="flow-preview__intro">I use large-scale data to study higher education and science policy, focusing on academic freedom, research collaboration, and the links between university research and industrial innovation.</p>
      <a class="flow-preview__next" href="#research">Explore my research <span aria-hidden="true">↓</span></a>
    </div>
    {% assign avatar = site.author.avatar %}
    {% if avatar %}
      {% unless avatar contains '://' %}{% assign avatar = avatar | prepend: '/images/' | relative_url %}{% endunless %}
      <img class="flow-preview__portrait" src="{{ avatar | escape }}" alt="Yin-Chun Lin" width="320" height="320" fetchpriority="high">
    {% endif %}
  </header>

  <section id="research" class="flow-preview__scene flow-preview__research" aria-labelledby="flow-research-title">
    <img class="flow-preview__photo" src="{{ '/images/zh-home-research.jpg' | relative_url }}" alt="" width="1440" height="960" loading="lazy">
    <div>
      <h2 id="flow-research-title">Research</h2>
      <p>I examine the relationship between academic freedom and STEM research output across OECD countries. I also study links between university research and industrial innovation in Taiwan’s semiconductor and biomedical sectors. My semiconductor research focuses on the relationship between international collaboration and patenting.</p>
      <p class="flow-preview__links">
        <a href="{{ '/publications/' | relative_url }}">Publications <span aria-hidden="true">↗</span></a>
        <a href="{{ '/projects/' | relative_url }}">Research projects <span aria-hidden="true">↗</span></a>
      </p>
    </div>
  </section>

  <section id="talks" class="flow-preview__scene flow-preview__talks" aria-labelledby="flow-talks-title">
    <div>
      <h2 id="flow-talks-title">Talks</h2>
      <p>My invited talks explore how data science can inform higher education research, policy analysis, and research evaluation.</p>
      <p class="flow-preview__links">
        <a href="{{ '/talks/' | relative_url }}">Talks and presentations <span aria-hidden="true">↗</span></a>
      </p>
    </div>
    <img class="flow-preview__photo flow-preview__photo--talks" src="{{ '/images/zh-home-talks.jpg' | relative_url }}" alt="" width="1440" height="960" loading="lazy" decoding="async">
  </section>

  <section id="teaching" class="flow-preview__scene flow-preview__teaching" aria-labelledby="flow-teaching-title">
    <img class="flow-preview__photo flow-preview__photo--teaching" src="{{ '/images/zh-home-teaching.jpg' | relative_url }}" alt="" width="1440" height="960" loading="lazy" decoding="async">
    <div>
      <h2 id="flow-teaching-title">Teaching</h2>
      <p>In hands-on workshops, participants use practical examples to integrate data analysis methods and research tools into their own workflows.</p>
      <p class="flow-preview__links">
        <a href="{{ '/teaching/' | relative_url }}">Teaching and workshops <span aria-hidden="true">↗</span></a>
      </p>
    </div>
  </section>

  <section id="profile" class="flow-preview__scene flow-preview__profile" aria-labelledby="flow-profile-title">
    <div>
      <h2 id="flow-profile-title">Academic Background</h2>
      <dl class="flow-preview__roles">
        <div>
          <dt>National Academy for Educational Research</dt>
          <dd>Postdoctoral Researcher</dd>
        </div>
        <div>
          <dt>The Pennsylvania State University, Department of Education Policy Studies</dt>
          <dd>Visiting Scholar (2025–2026)</dd>
        </div>
        <div>
          <dt>National Taipei University of Technology</dt>
          <dd>Ph.D. in Technical and Vocational Education</dd>
        </div>
      </dl>
      <p class="flow-preview__links">
        <a href="{{ '/cv/' | relative_url }}">Full CV <span aria-hidden="true">↗</span></a>
        {% if site.author.googlescholar %}<a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>{% endif %}
        {% if site.author.orcid %}<a href="{{ site.author.orcid | escape }}">ORCID</a>{% endif %}
        {% if site.author.email %}<a href="mailto:{{ site.author.email | escape }}">Email</a>{% endif %}
      </p>
    </div>
    <img class="flow-preview__photo flow-preview__photo--profile" src="{{ '/images/zh-home-profile.jpg' | relative_url }}" alt="" width="800" height="1200" loading="lazy" decoding="async">
  </section>
