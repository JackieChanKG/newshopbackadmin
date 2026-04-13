import axios from 'axios'
import { Message } from '@arco-design/web-vue'
import { h } from 'vue'
import { IconFaceFrownFill } from '@arco-design/web-vue/dist/arco-vue-icon'
import router from '@/router'
import tool from '@/utils/tool'
import { useUserStore } from '@/store'
import qs from 'qs'
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_URL,
  timeout: 50000,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
  },
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    const env = import.meta.env
    const token = tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    if (!config.params) {
      config.params = {};
    }
    config.params['fro_source'] = 1; 
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 如果响应的 code 不等于 200，抛出异常
    console.log('response',response);
    const useStore=useUserStore()
    if (response.data.code !== 200 ) {
      let errorMessage = response?.data?.msg || '請求失敗'
      errorMessage = errorMessage.replace(/\[.*?\]/g, '').trim()
      Message.error({
        content: errorMessage,
        icon: () => h(IconFaceFrownFill),
      })
      if(errorMessage.includes('重新登陆')){
        useStore.clearToken()
        router.push({ name: 'login' })
      } else if ([2001].includes(response.data.code)) {
        useStore.clearToken()
        router.push({ name: 'login' })
       } else{
        return Promise.reject(new Error(errorMessage))
      }
    }else{
      return response.data
    }
  },
  (error) => {
    // 错误处理
    let errorMessage = error.response?.data?.msg || '後端接口異常'
    errorMessage = errorMessage.replace(/\[.*?\]/g, '').trim()
    Message.error({
      content: errorMessage,
      icon: () => h(IconFaceFrownFill),
    })
    return Promise.reject(error)
  }
)

export const request = (config) => {
  if (config.headers && config.headers['Content-Type'] === 'multipart/form-data') {
    return service(config);
  }else if(config.requestType=='special'){//处理对象数组的参数提交请求
    config.data = qs.stringify(config.data, {
      allowDots: false, // 不使用点号分隔符
      indices: false,   // 防止数组变成 `left_area_arr[0].tw` 这种格式
      encode: true,
    });
    return service(config);
  }else{//一般请求参数处理
    if (config.data) {
      const params = new URLSearchParams();
      for (const key in config.data) {
        if (Array.isArray(config.data[key])) {
          config.data[key].forEach((item, index) => {
            params.append(`${key}[${index}]`, item);
          });
        } else {
          params.append(key, config.data[key]);
        }
      }
      config.data = params.toString();
    }
    return service(config);
  }
  }

export default request
