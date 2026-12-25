<template>
  <div class="cc-check"><slot /></div>
</template>

<script>
// 可以逐项打勾的检查清单，全部勾上后最后一段变绿
export default { name: 'CcCheck' }
</script>

<style lang="less">
.cc-check {
  box-sizing: border-box;
  max-width: 760px;
  margin: 22px 0;
  padding: 8px 24px 20px;
  border-radius: 22px;
  background: #F5F5F7;
  color: #1D1D1F;

  ul { list-style: none; margin: 0; padding: 0; }
  li { display: flex; align-items: center; justify-content: space-between; gap: 10px 20px; margin: 0; padding: 13px 0; border-bottom: 1px solid #E3E3E8; }
  li > div { display: flex; flex: none; gap: 8px; }
  label { display: inline-flex; align-items: center; gap: 7px; min-height: 44px; padding: 0 14px 0 12px; border-radius: 22px; background: #fff; box-shadow: inset 0 0 0 1px #D5D5DA; font-size: 15px; cursor: pointer; white-space: nowrap; }
  input { width: 18px; height: 18px; margin: 0; accent-color: #1E8E3E; }
  > p { margin: 16px 0 0; }
}

.cc-check label:has(:checked) { background: #E6F5EA; box-shadow: inset 0 0 0 1px #9CD3AC; }
.cc-check label:has(:focus-visible) { outline: 3px solid #0A66E0; outline-offset: 2px; }
.cc-check:not(:has(input:not(:checked))) > p { font-weight: 600; color: #166B2F; }

@media (max-width: 640px) {
  .cc-check { padding: 6px 18px 18px; }
  .cc-check li { display: block; }
  .cc-check li > div { margin-top: 8px; }
}
</style>
