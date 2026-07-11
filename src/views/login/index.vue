<template>
  <div class="login">
    <!-- 头部 -->
    <van-nav-bar title="登录" left-arrow @click-left="$router.back()"/>
    <!-- 主体部分 -->
    <div class="container">
      <div class="title">
        <h3>手机号登录</h3>
        <p>未注册的手机号登录后将自动注册</p>
      </div>

      <form action="">
        <div class="form-item">
          <input v-model="mobile" class="inp" type="text" name="phone" placeholder="请输入手机号">
        </div>
        <div class="form-item">
          <input v-model="picCode" class="inp" type="text" name="code" placeholder="请输入图形验证码">
          <img v-if="picUrl" :src="picUrl" @click="getPicCode" alt="">
        </div>
        <div class="form-item">
          <input v-model="msgCode" class="inp" type="text" name="mailcode" placeholder="请输入短信验证码">
          <button type="button" @click="getCode">
            {{ this.second === this.totalSecond ? '获取验证码' : this.second + '秒后重新获取' }}
          </button>
        </div>

        <div @click="login" class="login-btn">登录</div>
      </form>
    </div>

  </div>
</template>

<script>
import { getPicCode, getMsgCode, CodeLogin } from '@/api/login'
export default {
  name: 'LoginComponent',
  data () {
    return {
      picKey: '', // 每个图形验证码的唯一标识
      picUrl: '', // 用于渲染的图形验证码的图片地址
      totalSecond: 60, // 总倒计时时间
      second: 60, // 倒计时时间
      timer: null, // 倒计时定时器对象
      mobile: '', // 用户输入的手机号
      picCode: '', // 用户输入的图形验证码
      msgCode: '' // 用户输入的短信验证码

    }
  },
  async created () {
    this.getPicCode()
  },
  methods: {
    // 获取图形验证码
    async getPicCode () {
      const res = await getPicCode()
      const { data: { base64, key } } = res
      this.picUrl = base64
      this.picKey = key
    },
    // 获取短信验证码
    async getCode () {
      // 验证手机号和图形验证码是否正确
      if (!this.isValid()) {
        return
      }

      if (!this.timer && this.second === this.totalSecond) {
        await getMsgCode(this.picCode, this.picKey, this.mobile)
        this.$toast('短信验证码发送成功')

        // 添加倒计时定时器
        this.timer = setInterval(() => {
          this.second--

          if (this.second <= 0) {
            clearInterval(this.timer)
            this.timer = null // 重置定时器 id
            this.second = this.totalSecond // 归零
          }
        }, 1000)
      }
    },
    // 验证 手机号 和 图形验证码
    isValid () {
      if (!/^1[3-9]\d{9}$/.test(this.mobile)) {
        this.$toast('请输入正确的手机号')
        return false
      }
      if (!/^\w{4}$/.test(this.picCode)) {
        this.$toast('请输入正确的图形验证码')
        return false
      }
      return true
    },
    // 登录
    async login () {
      // 验证手机号和图形验证码是否正确
      if (!this.isValid()) {
        return
      }
      // 验证短信验证码是否正确
      if (!/^\d{6}$/.test(this.msgCode)) {
        this.$toast('请输入正确的短信验证码')
        return
      }
      // 登录
      const res = await CodeLogin(this.msgCode, this.mobile)
      console.log(res)
      // 登录成功后，将用户信息存储到 store 中
      this.$store.commit('user/setUserInfo', res.data)
      this.$toast.success('登录成功')

      // 进行判断，看有无回跳地址
      // 如果有 => 说明是其他页面，拦截到登录来的，需要回跳
      // 如果没有 => 正常去首页
      const url = this.$route.query.backUrl || '/'
      this.$router.replace(url)
    }
  },
  destroyed () {
    // 离开页面时，关闭定时器节省内存
    clearInterval(this.timer)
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
