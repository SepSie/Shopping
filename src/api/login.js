// 此处用于存放所有关于登录的接口请求
import request from '@/utils/request'
// 1. 图形验证码接口
export const getPicCode = () => {
  return request.get('/captcha/image')
}

// 2. 短信验证码接口
export const getMsgCode = (cpatchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', {
    form: {
      cpatchaCode,
      captchaKey,
      mobile
    }
  }, {
    headers: {
      platform: 'H5'
    }
  })
}

// 3. 登录接口
export const CodeLogin = (smsCode, mobile) => {
  return request.post('/passport/login', {
    form: {
      smsCode,
      mobile,
      isParty: false,
      partyData: {}
    }
  }, {
    headers: {
      platform: 'H5'
    }
  })
}
