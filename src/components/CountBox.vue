<template>
  <div class="count-box">
    <button @click="minusFn" class="minus">-</button>
    <input @change="changeFn" class="inp" type="text" :value="value" />
    <button @click="plusFn" class="plus">+</button>
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: Number,
      default: 1
    }
  },
  methods: {
    minusFn () {
      if (this.value > 1) {
        this.$emit('input', this.value - 1)
      }
    },
    plusFn () {
      this.$emit('input', this.value + 1)
    },
    changeFn (e) {
      const num = +e.target.value
      // 转成数字 (1)数字 (2)字符串
      if (isNaN(num) || num < 1) {
        e.target.value = this.value
        return
      }
      this.$emit('input', num)
    }
  }
}
</script>

<style lang="less" scoped>
  .count-box {
    width: 110px;
    display: flex;
    gap: 5px;
    .minus, .plus {
      width: 30px;
      height: 30px;
      outline: none;
      border: none;
      background-color: #efefef;
    }
    .inp {
      width: 40px;
      height: 30px;
      outline: none;
      border: none;
      background-color: #efefef;
      text-align: center;
    }
  }
</style>
