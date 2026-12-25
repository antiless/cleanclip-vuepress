<template>
  <div class="cc-paste"><slot /></div>
</template>

<script>
// 「粘贴时去掉格式」里能真的粘贴的试玩框，脚本在 public/demo/paste.js
import { load } from '../util/load-demo'

export default {
  name: 'CcPaste',
  mounted () {
    load('paste.js', () => window.ccPaste).then(start => start()).catch(() => {})
  }
}
</script>

<style lang="less">
@line: #E3E3E8;

.cc-paste {
  max-width: 760px;
  margin: 22px 0;

  .tp { display: grid; grid-template-columns: 1fr 1.35fr; border-radius: 22px; background: #F5F5F7; color: #1D1D1F; overflow: hidden; }
  .tp[hidden] { display: none; }
  .tp > div { padding: 22px 24px; min-width: 0; }
  .tp-a { display: flex; flex-direction: column; align-items: flex-start; justify-content: space-between; gap: 18px; border-right: 1px solid @line; }
  .tp-a .tp-s { margin: 0; line-height: 1.3; }
  button { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 16px; border: 0; border-radius: 22px; background: #fff; box-shadow: inset 0 0 0 1px #D5D5DA; font: inherit; font-size: 15px; font-weight: 500; color: #1D1D1F; cursor: pointer; }
  button:hover { background: #FAFAFC; }
  button:focus-visible { outline: 3px solid #7DB4FF; outline-offset: 2px; }
  .tp-c { background: #0A66E0; color: #fff; box-shadow: none; }
  .tp-c:hover { background: #0958C4; }
  .tp-c i { display: none; font-style: normal; }
  .tp-c.ok i { display: inline; }
  .tp-c.ok span { display: none; }
  .tp-e { min-height: 112px; padding: 12px 16px; box-sizing: border-box; border-radius: 14px; background: #fff; box-shadow: inset 0 0 0 1px #D5D5DA; font-size: 17px; line-height: 1.5; overflow-wrap: anywhere; outline: none; }
  .tp-e:focus { box-shadow: inset 0 0 0 2px #0A66E0; }
  .tp-e:empty:before { content: attr(data-ph); color: #6E6E73; }
  .tp-r { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .tp-r button:last-child { margin-left: auto; background: none; box-shadow: none; color: #48484C; }
}

@media (max-width: 640px) {
  .cc-paste .tp { grid-template-columns: 1fr; }
  .cc-paste .tp-a { border-right: 0; border-bottom: 1px solid @line; }
}
</style>
