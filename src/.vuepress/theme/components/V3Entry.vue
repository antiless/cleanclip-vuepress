<template>
  <a class="v3-entry" :href="href">
    <b>{{ $td('v3_entry_title') }}</b>
    <span>{{ $td('v3_entry_action') }} ›</span>
  </a>
</template>

<script>
// 导航上面的 CleanClip 3.0 入口。新官网只有中文和英文，其他语言都去英文版。
export default {
  name: 'V3Entry',

  computed: {
    href() {
      const zh = String(this.$lang || '').startsWith('zh');
      return zh ? 'https://v3.cleanclip.cc/zh/' : 'https://v3.cleanclip.cc/';
    }
  }
};
</script>

<style lang="less">
@import '../styles/palette.less';

.v3-entry {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px 12px;
  flex-wrap: wrap;
  min-height: 44px;
  padding: 6px 16px;
  box-sizing: border-box;
  background: #f5f5f7;
  color: #1d1d1f;
  font-size: 14px;
  line-height: 1.4;
  text-align: center;
  text-decoration: none;

  b {
    font-weight: 600;
  }

  span {
    color: #0a5ccb;
    white-space: nowrap;
  }

  &:hover {
    color: #1d1d1f;
    text-decoration: none;
  }

  &:hover span {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  &:focus-visible {
    outline: 2px solid #0a66e0;
    outline-offset: -2px;
  }
}

// 入口条跟着页面滚走，导航随后照旧贴在顶上。
// 导航和侧栏的外层不占高度，所以各页面原来给导航留的间距不用改。
@media (min-width: (@MQMobile + 1)) {
  .v3-entry + .navbar-holder {
    position: sticky;
    top: 0;
    height: 0;
    z-index: 20;

    .navbar,
    .sidebar {
      position: absolute;
    }

    .sidebar {
      @sidebarTop: @navbarHeight + 2; // 和 styles/index.less 里 .sidebar 的 top 一致
      bottom: auto;
      height: calc(~'100vh - @{sidebarTop}');
    }
  }
}
</style>
