<template>
  <figure class="cc-demo">
    <div ref="host" class="cc-demo-host"><img :src="`/demo/shots/${name}.${lang}.webp`" :alt="alt" width="965" height="684" loading="lazy" decoding="async"></div>
    <figcaption v-if="note">{{ note }}</figcaption>
  </figure>
</template>

<script>
// 文章里能操作的演示。先显示一张真图片，快滚到时再换成演示；演示放进 shadow root，和网站的样式互不影响。
// 脚本、样式、图片由新官网仓库的 tools/old_articles.py 放进 public/demo，不要在这里改。
import { asset, load } from '../util/load-demo'

export default {
  name: 'CcDemo',
  props: { name: String, lang: String, alt: String, note: String },
  mounted () {
    const host = this.$refs.host
    if (!host.attachShadow || !window.IntersectionObserver || !window.ResizeObserver) return
    this.io = new IntersectionObserver(list => {
      if (!list.some(x => x.isIntersecting)) return
      this.io.disconnect()
      load(`demo.${this.lang}.js`, () => window.ccDemo).then(start => {
        if (!host.isConnected || host.shadowRoot) return
        const root = host.attachShadow({ mode: 'open' })
        const css = document.createElement('link')
        css.rel = 'stylesheet'
        css.href = asset('demo.css')
        const lang = document.createElement('div')
        lang.className = (this.lang === 'zh' ? '' : 'l-en ') + 'l-' + this.lang
        const demo = document.createElement('div')
        demo.className = 'demo'
        demo.dataset.demoName = this.name
        demo.setAttribute('role', 'group')
        demo.setAttribute('aria-label', this.alt)
        demo.appendChild(document.createElement('slot'))
        lang.appendChild(demo)
        css.onload = () => {
          if (!host.isConnected) return
          host.querySelector('img').setAttribute('aria-hidden', 'true')
          start(demo)
        }
        root.append(css, lang)
      }).catch(() => {}) // 装不上就留着图片
    }, { rootMargin: '600px 0px' })
    this.io.observe(host)
  },
  beforeDestroy () {
    if (this.io) this.io.disconnect()
  }
}
</script>

<style lang="less">
.cc-demo {
  max-width: 760px;
  margin: 28px 0;

  .cc-demo-host {
    position: relative;
    width: 100%;
    aspect-ratio: ~'480 / 340';
    max-height: 455.6px;
    border-radius: 22px;
    overflow: hidden;
    background: #C8DCFB;
  }

  .cc-demo-host > img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    margin: 0;
    object-fit: cover;
  }

  figcaption {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.5;
    text-align: center;
    color: #6E6E73;
  }
}

@media (max-width: 599px) {
  .cc-demo .cc-demo-host {
    aspect-ratio: 1.103;
  }
}
</style>
