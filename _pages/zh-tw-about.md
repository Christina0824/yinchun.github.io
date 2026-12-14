---
permalink: /zh-tw/
title: 林胤均
description: 林胤均的學術網站
lang: zh-TW
translation_url: /
layout: zh-home
author_profile: false
---

  <header class="flow-preview__scene flow-preview__opening">
    <div>
      <div class="flow-preview__name">
        <h1 id="home-title">{{ page.title }}</h1>
        <span class="flow-preview__name-secondary" lang="en">{{ site.data.site_identity.name_en | escape }}</span>
      </div>
      <p class="flow-preview__role">國家教育研究院博士後研究員</p>
      <p class="flow-preview__intro">我運用大規模資料研究高等教育與科學政策，聚焦學術自由、研究合作，以及大學研究與產業創新之間的關聯。</p>
      <a class="flow-preview__next" href="#research">向下看研究 <span aria-hidden="true">↓</span></a>
    </div>
    {% assign avatar = site.author.avatar %}
    {% if avatar %}
      {% unless avatar contains '://' %}{% assign avatar = avatar | prepend: '/images/' | relative_url %}{% endunless %}
      <img class="flow-preview__portrait" src="{{ avatar | escape }}" alt="林胤均" width="320" height="320" fetchpriority="high">
    {% endif %}
  </header>

  <section id="research" class="flow-preview__scene flow-preview__research" aria-labelledby="flow-research-title">
    <img class="flow-preview__photo" src="{{ '/images/zh-home-research.jpg' | relative_url }}" alt="" width="1440" height="960" loading="lazy">
    <div>
      <h2 id="flow-research-title">研究</h2>
      <p>我研究 OECD 國家的學術自由與 STEM 研究產出之間的關聯，也探討臺灣半導體與生醫領域中，大學研究如何連結產業創新。半導體研究特別關注國際合作與專利活動的關係。</p>
      <p class="flow-preview__links">
        <a href="{{ '/zh-tw/publications/' | relative_url }}">研究成果 <span aria-hidden="true">↗</span></a>
        <a href="{{ '/zh-tw/projects/' | relative_url }}">研究計畫 <span aria-hidden="true">↗</span></a>
      </p>
    </div>
  </section>

  <section id="talks" class="flow-preview__scene flow-preview__talks" aria-labelledby="flow-talks-title">
    <div>
      <h2 id="flow-talks-title">演講</h2>
      <p>受邀演講與學術交流，涵蓋資料科學在高等教育研究、政策分析與學術評估中的應用。</p>
      <p class="flow-preview__links">
        <a href="{{ '/zh-tw/talks/' | relative_url }}">演講紀錄 <span aria-hidden="true">↗</span></a>
      </p>
    </div>
    <img class="flow-preview__photo flow-preview__photo--talks" src="{{ '/images/zh-home-talks.jpg' | relative_url }}" alt="" width="1440" height="960" loading="lazy" decoding="async">
  </section>

  <section id="teaching" class="flow-preview__scene flow-preview__teaching" aria-labelledby="flow-teaching-title">
    <img class="flow-preview__photo flow-preview__photo--teaching" src="{{ '/images/zh-home-teaching.jpg' | relative_url }}" alt="" width="1440" height="960" loading="lazy" decoding="async">
    <div>
      <h2 id="flow-teaching-title">教學</h2>
      <p>從實務案例出發，帶參與者把資料分析方法與研究工具用到自己的工作流程中。</p>
      <p class="flow-preview__links">
        <a href="{{ '/zh-tw/teaching/' | relative_url }}">教學與工作坊紀錄 <span aria-hidden="true">↗</span></a>
      </p>
    </div>
  </section>

  <section id="profile" class="flow-preview__scene flow-preview__profile" aria-labelledby="flow-profile-title">
    <div>
      <h2 id="flow-profile-title">學經歷</h2>
      <dl class="flow-preview__roles">
        <div>
          <dt>國家教育研究院</dt>
          <dd>博士後研究員</dd>
        </div>
        <div>
          <dt>賓夕法尼亞州立大學教育政策研究系</dt>
          <dd>訪問學者（2025–2026）</dd>
        </div>
        <div>
          <dt>國立臺北科技大學</dt>
          <dd>技術及職業教育博士</dd>
        </div>
      </dl>
      <p class="flow-preview__links">
        <a href="{{ '/zh-tw/cv/' | relative_url }}">完整履歷 <span aria-hidden="true">↗</span></a>
        {% if site.author.googlescholar %}<a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>{% endif %}
        {% if site.author.orcid %}<a href="{{ site.author.orcid | escape }}">ORCID</a>{% endif %}
        {% if site.author.email %}<a href="mailto:{{ site.author.email | escape }}">電子郵件</a>{% endif %}
      </p>
    </div>
    <img class="flow-preview__photo flow-preview__photo--profile" src="{{ '/images/zh-home-profile.jpg' | relative_url }}" alt="" width="800" height="1200" loading="lazy" decoding="async">
  </section>
