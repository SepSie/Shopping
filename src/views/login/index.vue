<template>
  <div class="login">
    <!-- 头部 -->
    <van-nav-bar title="登录" left-arrow/>
    <!-- 主体部分 -->
    <div class="container">
      <div class="title">
        <h3>手机号登录</h3>
        <p>未注册的手机号登录后将自动注册</p>
      </div>

      <form action="">
        <div class="form-item">
          <input class="inp" type="text" name="phone" placeholder="请输入手机号">
        </div>
        <div class="form-item">
          <input v-model="picCode" class="inp" type="text" name="code" placeholder="请输入图形验证码">
          <img v-if="picUrl" :src="picUrl" @click="getPicCode" alt="">
        </div>
        <div class="form-item">
          <input class="inp" type="text" name="mailcode" placeholder="请输入短信验证码">
          <button>获取验证码</button>
        </div>

        <div class="login-btn">登录</div>
      </form>
    </div>

  </div>
</template>

<script>
import request from '@/utils/request'
export default {
  name: 'LoginComponent',
  data () {
    return {
      picCode: '', // 用户输入的图形验证码
      picKey: '', // 每个图形验证码的唯一标识
      picUrl: '' // 用于渲染的图形验证码的图片地址
    }
  },
  async created () {
    this.getPicCode()
  },
  methods: {
    async getPicCode () {
      const res = await request.get('/captcha/image')
      const { data: { base64, key } } = res
      this.picUrl = base64
      this.picKey = key
    }
  }
}
</script>

<style lang="less" scoped>
.container {
  padding: 49px 29px;

  .title {
    margin-bottom: 20px;
    h3 {
      font-size: 26px;
      font-weight: normal;
    }
    p {
      line-height: 40px;
      font-size: 14px;
      color: #b8b8b8;
    }
  }

  .form-item {
    border-bottom: 1px solid #f3f1f2;
    padding: 8px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    .inp {
      display: block;
      border: none;
      outline: none;
      height: 32px;
      font-size: 14px;
      flex: 1;
    }
    img {
      width: 94px;
      height: 31px;
    }
    button {
      height: 31px;
      border: none;
      font-size: 13px;
      color: #cea26a;
      background-color: transparent;
      padding-right: 9px;
    }
  }

  .login-btn {
    width: 100%;
    height: 42px;
    margin-top: 39px;
    background: linear-gradient(90deg,#ecb53c,#ff9211);
    color: #fff;
    border-radius: 39px;
    box-shadow: 0 10px 20px 0 rgba(0,0,0,.1);
    letter-spacing: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
