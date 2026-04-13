<script setup>
import { reactive, ref } from 'vue'
import { useUserStore, useTagStore } from '@/store'
import { useRouter, useRoute } from 'vue-router'
import SaCaptcha from '@cps/sa-captcha.vue'
import packageJson from '../../package.json'
import { useAppStore } from '@/store'
import commonApi from '@/api/common'
import { Message } from '@arco-design/web-vue'
import tool from '@/utils/tool'
import { throttle } from 'lodash';
const appStore = useAppStore()
const router = useRouter()
const route = useRoute()
const captcha = ref(null)
const loading = ref(false)
const formRef = ref()
const rule = ref({
  name: [{ required: true, message: "請輸入" }],
  password: [{ required: true, message: "請輸入" }],
  google_code: [{ required: true, message: "請輸入" }],
});
const form = reactive({
  name: '',
  password: '',
  google_code: '',
})

const captchaConfig = reactive({
  config: {
    captchaId: "5d44bac5633ffbfca514dff283154d82",
    language: "zho-tw",
    product: "bind",
  },
  handler: captchaHandler,
}

)

const userStore = useUserStore()
function captchaHandler(captchaObj) {
  (window).captchaObj = captchaObj;
  captchaObj
    .appendTo("#captcha")
    .onReady(function () {

    })
    .onNextReady(function () {

    })
    .onBoxShow(function () {

    })
    .onError(function (e) {

    })
    .onSuccess(function (e) {

      if (captchaConfig.config.product === "bind") {
        var result = (window).captchaObj.getValidate();
        if (!result) {
          alert("请先完成验证！");
          return false
        }
        handleSubmit();
      }
    });
}
const login = throttle(
  async () => {
    const validate = await formRef.value?.validate();
    if (!validate) {
      const { data } = await commonApi.IS_SHOW_JY()
      if (data.res == 0) {
        handleSubmit();
      } else {
        if (captchaConfig.config.product === "bind") {
          if (window.captchaObj) {
            (window).captchaObj.showCaptcha();
          } else {
            alert("请等待验证初始化完成");
            return false;
          }
        } else {
          var result = (window).captchaObj.getValidate();
          if (!result) {
            alert("请先完成验证！");
            return false
          }
          handleSubmit(result);
        }
      }
    }
  }, 2000)
const redirect = route.query.redirect ? route.query.redirect : '/'
const handleSubmit = async (result = {}) => {
  try {
    loading.value = true
    let data = { ...form, ...result }
    const resp = await userStore.login(data)
    if (!resp) {
      loading.value = false
      return
    }
    const tagStore = useTagStore()
    tool.local.remove('tags')
    tagStore.clearTags()
    Message.success('登錄成功,即將跳轉...')
    setTimeout(() => {
      if (resp?.data?.is_bind_google_code != 1) {
        router.push('/googleBind')
      } else {
        router.push(redirect)
      }

    }, 1000);
    loading.value = false
  } finally {
    loading.value = false
  }


}
</script>
<template>
  <div class="login-container" :style="{ background: appStore.mode === 'dark' ? '#2e2e30e3' : '' }">
    <h3 class="login-logo">
      <!-- <img src="/logo.png" alt="logo" />
      <span>{{ $title }}</span> -->
    </h3>

    <div class="login-width md:w-10/12 w-11/12 mx-auto flex justify-between h-full items-center">
      <div class="w-6/12 mx-auto left-panel rounded-l pr-5 hidden md:block">
        <div class="logo">
          <!-- <span>{{ packageJson.admin_name }} v{{ packageJson.version }}</span> -->
          <span>{{ packageJson.title }}</span>
        </div>
        <a-divider :margin="8"></a-divider>
        <div style="text-align: right;font-size: 16px;margin-top: 8px;">
          <!-- <span>{{packageJson.title}}</span> -->
        </div>
      </div>

      <div class="md:w-6/12 w-11/12 md:rounded-r mx-auto pl-5 pr-5 pb-10" style="margin-top:30px;">
        <h2 class="mt-10 text-3xl pb-0  login-title">{{ '登錄' }}</h2>
        <a-form :model="form" ref="formRef" :rules="rule">
          <a-form-item style="margin-top :40px;" field="name" :hide-label="true"
            :rules="[{ required: true, message: '請輸入帳戶' }]">
            <a-input v-model="form.name" class="w-full" size="large" placeholder="帳戶" allow-clear autocomplete="off">
              <template #prefix><icon-user /></template>
            </a-input>
          </a-form-item>

          <a-form-item style="margin-top :0px;" field="password" :hide-label="true"
            :rules="[{ required: true, message: '請輸入密碼' }]">
            <a-input-password v-model="form.password" placeholder="密碼" size="large" allow-clear autocomplete="off">
              <template #prefix><icon-lock /></template>
            </a-input-password>
          </a-form-item>
          <a-form-item field="google_code" style="margin-top :0px;" :hide-label="true" :rules="[
            {
              required: true,
              // match: /^[a-zA-Z0-9]{2}$/,
              message: '請輸入',
            },
          ]">
            <a-input v-model="form.google_code" placeholder="谷歌驗證碼" size="large" allow-clear>
              <template #prefix><icon-safe /></template>
            </a-input>
          </a-form-item>
          <div id="captcha" :class="captchaConfig.config.product === 'bind' ? 'hideHeight' : ''">
            <sa-captcha :captcha-config="captchaConfig" />
          </div>


          <a-form-item :hide-label="true" class="mt-5" style="margin-top :40px;">
            <a-button html-type="submit" type="primary" long size="large" :loading="loading" @click="login">
              {{ '登錄' }}
            </a-button>
          </a-form-item>
          <div style="height: 7vh;"></div>
        </a-form>
      </div>
    </div>

    <div class="login-bg">
      <div class="fly bg-fly-circle1"></div>
      <div class="fly bg-fly-circle2"></div>
      <div class="fly bg-fly-circle3"></div>
      <div class="fly bg-fly-circle4"></div>
    </div>
  </div>
</template>

<style scoped lang="less">
.login-container {
  width: 100%;
  height: 100%;
  position: absolute;
  background: rgb(145 185 233 / 50%);
  background-size: cover;
  z-index: 3;

  .login-logo {
    width: 100%;
    height: 80px;
    font-weight: 700;
    font-size: 20px;
    line-height: 32px;
    display: flex;
    padding: 0 20px;
    align-items: center;
    color: var(--color-text-1);

    img {
      width: 45px;
      height: 45px;
      margin-right: 10px;
    }
  }

  .login-width {
    max-width: 950px;
    background-color: var(--color-bg-3);
    padding: 10px;
    height: 500px;
    position: relative;
    top: 40%;
    margin-top: -255px;
    border-radius: 10px;
    z-index: 999;
    box-shadow: 0 2px 4px 2px #00000014;
  }

  .left-panel {
    height: 491px;
    background-image: url(@/assets/login_picture.svg);
    background-repeat: no-repeat;
    background-position: center 60px;
    background-size: contain;
  }

  .logo {
    display: flex;
    margin-top: 20px;
    color: #333;

    span {
      font-size: 28px;
      margin-left: 15px;
      color: rgb(var(--primary-6));
    }
  }

  .slogan {
    font-size: 16px;
    line-height: 50px;
    color: var(--color-text-1);
  }

  .login-title {
    color: var(--color-text-1);
  }

  :deep(.arco-input-append) {
    padding: 0 !important;
  }

  .other-login {
    cursor: pointer;
  }

  .qq:hover,
  .alipay:hover {
    background: #165dff;
  }

  .wechat:hover {
    background: #0f9c02;
  }

  .weibo:hover {
    background: #f3ce2b;
  }
}

.login-bg {
  width: 100%;
  overflow: hidden;
  z-index: 1;
}

.fly {
  pointer-events: none;
  position: fixed;
  z-index: 9999;
}

.bg-fly-circle1 {
  left: 40px;
  top: 100px;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(to right, rgba(var(--primary-6), 0.07), rgba(var(--primary-6), 0.04));
  animation: move-ce64e0ea 2.5s linear infinite;
}

.bg-fly-circle2 {
  left: 15%;
  bottom: 5%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: linear-gradient(to right, rgba(var(--primary-6), 0.08), rgba(var(--primary-6), 0.04));
  animation: move-ce64e0ea 3s linear infinite;
}

.bg-fly-circle3 {
  right: 12%;
  top: 90px;
  width: 145px;
  height: 145px;
  border-radius: 50%;
  background: linear-gradient(to right, rgba(var(--primary-6), 0.1), rgba(var(--primary-6), 0.04));
  animation: move-ce64e0ea 2.5s linear infinite;
}

.bg-fly-circle4 {
  right: 5%;
  top: 60%;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: linear-gradient(to right, rgba(var(--primary-6), 0.02), rgba(var(--primary-6), 0.04));
  animation: move-ce64e0ea 3.5s linear infinite;
}

@keyframes move-ce64e0ea {
  0% {
    transform: translateY(0) scale(1);
  }

  50% {
    transform: translateY(25px) scale(1.1);
  }

  to {
    transform: translateY(0) scale(1);
  }
}

#captcha {
  height: 50px;

  &.hideHeight {
    height: 0;
  }
}
</style>
