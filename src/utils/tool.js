import CryptoJS from 'crypto-js'
import axios from 'axios'
import commonApi from '@/api/common'
import UPNG from 'upng-js'
import html2canvas from 'html2canvas'
import { Message } from '@arco-design/web-vue'
const typeColor = (type = 'default') => {
  let color = ''
  switch (type) {
    case 'default':
      color = '#35495E'
      break
    case 'primary':
      color = '#3488ff'
      break
    case 'success':
      color = '#43B883'
      break
    case 'warning':
      color = '#e6a23c'
      break
    case 'danger':
      color = '#f56c6c'
      break
    default:
      break
  }
  return color
}

const tool = {}

/**
 * LocalStorage
 */
tool.local = {
  set(table, settings) {
    let _set = JSON.stringify(settings)
    return localStorage.setItem(table, _set)
  },
  get(table) {
    let data = localStorage.getItem(table)
    try {
      data = JSON.parse(data)
    } catch (err) {
      return null
    }
    return data
  },
  remove(table) {
    return localStorage.removeItem(table)
  },
  clear() {
    return localStorage.clear()
  }
}

/**
 * SessionStorage
 */
tool.session = {
  set(table, settings) {
    let _set = JSON.stringify(settings)
    return sessionStorage.setItem(table, _set)
  },
  get(table) {
    let data = sessionStorage.getItem(table)
    try {
      data = JSON.parse(data)
    } catch (err) {
      return null
    }
    return data
  },
  remove(table) {
    return sessionStorage.removeItem(table)
  },
  clear() {
    return sessionStorage.clear()
  }
}

/**
 * CookieStorage
 */
tool.cookie = {
  set(name, value, config = {}) {
    var cfg = {
      expires: null,
      path: null,
      domain: null,
      secure: false,
      httpOnly: false,
      ...config
    }
    var cookieStr = `${name}=${escape(value)}`
    if (cfg.expires) {
      var exp = new Date()
      exp.setTime(exp.getTime() + parseInt(cfg.expires) * 1000)
      cookieStr += `;expires=${exp.toGMTString()}`
    }
    if (cfg.path) {
      cookieStr += `;path=${cfg.path}`
    }
    if (cfg.domain) {
      cookieStr += `;domain=${cfg.domain}`
    }
    document.cookie = cookieStr
  },
  get(name) {
    var arr = document.cookie.match(
      new RegExp('(^| )' + name + '=([^;]*)(;|$)')
    )
    if (arr != null) {
      return unescape(arr[2])
    } else {
      return null
    }
  },
  remove(name) {
    var exp = new Date()
    exp.setTime(exp.getTime() - 1)
    document.cookie = `${name}=;expires=${exp.toGMTString()}`
  }
}

/* Fullscreen */
tool.screen = (element) => {
  let isFull = !!(
    document.webkitIsFullScreen ||
    document.mozFullScreen ||
    document.msFullscreenElement ||
    document.fullscreenElement
  )
  if (isFull) {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen()
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen()
    }
  } else {
    if (element.requestFullscreen) {
      element.requestFullscreen()
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen()
    } else if (element.mozRequestFullScreen) {
      element.mozRequestFullScreen()
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen()
    }
  }
}

// 城市代码翻译成名称
tool.cityToCode = function (
  province,
  city = undefined,
  area = undefined,
  split = ' / '
) {
  try {
    let provinceData = CityLinkageJson.filter(
      (item) => province == item.code
    )[0]
    if (!city) {
      return provinceData.name
    }
    let cityData = provinceData.children.filter((item) => city == item.code)[0]

    if (!area) {
      return [provinceData.name, cityData.name].join(split)
    }
    let areaData = cityData.children.filter((item) => area == item.code)[0]

    return [provinceData.name, cityData.name, areaData.name].join(split)
  } catch (e) {
    return ''
  }
}

/* 复制对象 */
tool.objCopy = (obj) => {
  if (obj === undefined) {
    return undefined
  }
  return JSON.parse(JSON.stringify(obj))
}

tool.generateId = function () {
  return Math.floor(
    Math.random() * 100000 + Math.random() * 20000 + Math.random() * 5000
  )
}

/* 日期格式化 */
tool.dateFormat = (date, fmt = 'yyyy-MM-dd hh:mm:ss', isDefault = '-') => {
  if (date.toString().length == 10) {
    date = date * 1000
  }
  date = new Date(date)

  if (date.valueOf() < 1) {
    return isDefault
  }
  let o = {
    'M+': date.getMonth() + 1, //月份
    'd+': date.getDate(), //日
    'h+': date.getHours(), //小时
    'm+': date.getMinutes(), //分
    's+': date.getSeconds(), //秒
    'q+': Math.floor((date.getMonth() + 3) / 3), //季度
    S: date.getMilliseconds() //毫秒
  }
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(
      RegExp.$1,
      (date.getFullYear() + '').substr(4 - RegExp.$1.length)
    )
  }
  for (let k in o) {
    if (new RegExp('(' + k + ')').test(fmt)) {
      fmt = fmt.replace(
        RegExp.$1,
        RegExp.$1.length == 1 ? o[k] : ('00' + o[k]).substr(('' + o[k]).length)
      )
    }
  }
  return fmt
}

/* 千分符 */
tool.groupSeparator = (num) => {
  num = num + ''
  if (!num.includes('.')) {
    num += '.'
  }
  return num
    .replace(/(\d)(?=(\d{3})+\.)/g, function ($0, $1) {
      return $1 + ','
    })
    .replace(/\.$/, '')
}

tool.md5 = (str) => {
  return CryptoJS.MD5(str).toString()
}

tool.base64 = {
  encode(data) {
    return CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(data))
  },
  decode(cipher) {
    return CryptoJS.enc.Base64.parse(cipher).toString(CryptoJS.enc.Utf8)
  }
}

tool.aes = {
  encode(data, secretKey) {
    const result = CryptoJS.AES.encrypt(
      data,
      CryptoJS.enc.Utf8.parse(secretKey),
      {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
      }
    )
    return result.toString()
  },
  decode(cipher, secretKey) {
    const result = CryptoJS.AES.decrypt(
      cipher,
      CryptoJS.enc.Utf8.parse(secretKey),
      {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
      }
    )
    return CryptoJS.enc.Utf8.stringify(result)
  }
}

tool.capsule = (title, info, type = 'primary') => {
  console.log(
    `%c ${title} %c ${info} %c`,
    'background:#35495E; padding: 1px; border-radius: 3px 0 0 3px; color: #fff;',
    `background:${typeColor(
      type
    )}; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff;`,
    'background:transparent'
  )
}

tool.formatSize = (size) => {
  if (typeof size == 'undefined') {
    return '0'
  }
  let units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
  let index = 0
  for (let i = 0; size >= 1024 && i < 5; i++) {
    size /= 1024
    index = i
  }
  return Math.round(size, 2) + units[index]
}

// utils/export.js

/**
 * 通用文件下载函数（基于 Axios）
 * @param {string} url 下载接口地址
 * @param {object} params 查询参数（会拼接为 query string）
 * @param {string} token Bearer Token，用于认证
 */
tool.downloadFile=async(url, params = {},fileName='')=> {
  try {
    const token = tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)
    const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}${url}`, {
      params,
      headers: {
        Authorization: `Bearer ${token}`
      },
      timeout: 100000,
      responseType: 'blob'
    })
    let filename = `${fileName}.xlsx`
    const blob = new Blob([res.data])
    const blobUrl = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // 延迟释放 blob URL
    setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl)
    }, 1000)

    console.log(`[downloadFile] 成功下载：${filename}`)
  } catch (error) {
    console.error('[downloadFile] 下载失败：', error)
  }
}


/**
 * 对象转url参数
 * @param {*} data
 * @param {*} isPrefix
 */
tool.httpBuild = (data, isPrefix = false) => {
  let prefix = isPrefix ? '?' : ''
  let _result = []
  for (let key in data) {
    let value = data[key]
    // 去掉为空的参数
    if (['', undefined, null].includes(value)) {
      continue
    }
    if (value.constructor === Array) {
      value.forEach((_value) => {
        _result.push(
          encodeURIComponent(key) + '[]=' + encodeURIComponent(_value)
        )
      })
    } else {
      _result.push(encodeURIComponent(key) + '=' + encodeURIComponent(value))
    }
  }

  return _result.length ? prefix + _result.join('&') : ''
}

tool.getRequestParams = (url) => {
  const theRequest = new Object()
  if (url.indexOf('?') != -1) {
    const params = url.split('?')[1].split('&')
    for (let i = 0; i < params.length; i++) {
      const param = params[i].split('=')
      theRequest[param[0]] = decodeURIComponent(param[1])
    }
  }
  return theRequest
}

tool.attachUrl = (path) => {
  // 非完整url地址在此处理
  return path
}

tool.viewImage = (path) => {
  // 非完整url地址在此处理
  return path
}

tool.showFile = (path) => {
  // 非完整url地址在此处理
  return path
}

/**
 * 获取token
 */
tool.getToken = () => {
  return tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)
}
/**
 * 转Unix时间戳
 */

tool.toUnixTime = (date) => {
  return Math.floor(new Date(date).getTime() / 1000)
}

tool.arrSum = (arr) => {
  let sum = 0
  arr.map((item) => (sum += item))
  return sum
}

tool.getColor = (value, data, colors = []) => {
  if (!data) {
    return 'gray'
  }
  const index = data.findIndex((item) => item.value == value)
  let color = []
  if (colors && colors.length > 0) {
    color = colors
  } else {
    color = [
      'green',
      'red',
      'orange',
      'blue',
      'cyan',
      'purple',
      'pinkpurple',
      'gold',
      'lime',
      'arcoblue',
      'magenta'
    ]
  }
  return color[index] ?? 'transparent'
}

tool.getLabel = (value, data) => {
  if (!data) {
    return ''
  }
  const item = data.find((item) => item.value == value)
  return item?.label ?? ''
}
/**
 * 
 * @param {{}} data 數據源
 * @param {[]} addAllData 需要在頭部加全部的 key的數據集合
 * @returns 
 */
tool.transObj = (data, addAllData,addValue=-1) => {
  return Object.keys(data).reduce((acc, key) => {
    const value = data[key];

    if (Array.isArray(value)) {
      if (addAllData.includes(key)) {
          acc[key] = [{ value:addValue, title: "全部" }, ...value.map((item, index) => ({
            value: Number(index + 1),
            title: item
          }))];
        
      } else {
        acc[key] = value.map((item, index) => ({
          value: Number(index), 
          title: item
        }));
      }
    } else if (typeof value === 'object' && value !== null) {
      const objectArray = Object.keys(value).map(subKey => ({
        value: Number(subKey), // 将 key 转换为 Number
        title: value[subKey]
      }));
      if (addAllData.includes(key)) {
          acc[key] = [{ value:addValue, title: "全部" }, ...objectArray];  
      } else {
        acc[key] = objectArray;
      }
    } else {
      acc[key] = Number(value);
    }

    return acc;
  }, {})
};
tool.simpleTransformArray=(data)=>{
  return Object.entries(data).map(([key, value]) => ({
     value:!isNaN(key)?Number(key):key,
     title:value
 }));
 }
 tool.toArray_value=(arr) => {
  return arr.map((item, index) => ({
    value: Number(index)?Number(index):index,
    title: item
  }));
 };
tool.getClearImage = (url, width = 3000, height = 3000) => {
  if (url) {
    return url.replace(/width=\d+,height=\d+/, `width=${width},height=${height}`);
  }
  
}


/**
 *  png壓縮方法
 * @param {Array} arrayBuffer 像素數據
 * @param {Number} width 寬度
 * @param {Number} height 高度
 * @param {Number} rgbdeep 顏色深度
 * @param {Number} quality 壓縮等級 0~256 越高文件越小 质量越低
 */
tool.compressPNG = (arrayBuffer,width,height,rgbdeep,quality) => { 
  return   UPNG.encode([arrayBuffer], width, height, rgbdeep, quality); 
}

tool.uploadRequest = async (file) => {
const dataForm = new FormData()
dataForm.append('file', file)
try {
  const { data } = await commonApi.getUploadToken({})
  if (data) {
    const response = await axios.post(import.meta.env.VITE_APP_COMMON_FILE_URL, dataForm, { headers: { 'Content-Type': 'multipart/form-data', 'Authorization': 'Bearer ' + data }, timeout: 100000 })
    return response.data
  }
} catch {
  Message.error("獲取上傳授權失敗");
}

}
/**
*  富文本專圖片方法
* @param {Array} maxHeight 每張圖片高度, 默認1000px一張
* @param {String} field 數據源
*/
tool.htmlToMultiImage = async (maxHeight = 1000, field) => {
console.log('富文本數據源', field);
  const hiddenContainer = document.createElement('div');
hiddenContainer.style.position = 'absolute';
hiddenContainer.style.left = '-9999px';
hiddenContainer.style.top = '0';
hiddenContainer.style.width = '375px';
hiddenContainer.style.background = '#fff';
hiddenContainer.style.textAlign = 'justify';
hiddenContainer.style.paddingBottom = '5px';
hiddenContainer.innerHTML = field;
document.body.appendChild(hiddenContainer);

const urlImgs = [];
try {
  const fullCanvas = await html2canvas(hiddenContainer, {
    useCORS: true,
    scale: 1,
    backgroundColor: '#fff',
  });

  const totalWidth = fullCanvas.width;
  const totalHeight = fullCanvas.height;

  console.log(`整張圖片尺寸：${totalWidth} x ${totalHeight}px`);

  const ctx = fullCanvas.getContext('2d');
  const numChunks = Math.ceil(totalHeight / maxHeight);
  console.log('切片張數', numChunks);

  for (let i = 0; i < numChunks; i++) {
    const chunkCanvas = document.createElement('canvas');
    const chunkCtx = chunkCanvas.getContext('2d');
    let chunkHeight = Math.min(maxHeight, totalHeight - i * maxHeight);
    if (i === numChunks - 1) {
      chunkHeight += 20;
    }

    chunkCanvas.width = totalWidth;
    chunkCanvas.height = chunkHeight;
    const imageHeight = Math.min(maxHeight, totalHeight - i * maxHeight);
    const imageData = ctx.getImageData(0, i * maxHeight, totalWidth, imageHeight);
    chunkCtx.putImageData(imageData, 0, 0);
    if (i === numChunks - 1) {
      chunkCtx.fillStyle = '#ffffff';
      chunkCtx.fillRect(0, imageHeight, totalWidth, 50);
    }
    const imgData = chunkCtx.getImageData(0, 0, totalWidth, chunkHeight);
    const rgba = imgData.data.buffer;
    const compressed = UPNG.encode([rgba], totalWidth, chunkHeight, 0, 128);
    const blob = new Blob([compressed], { type: 'image/png' });

    const sizeKB = (blob.size / 1024).toFixed(2);
    console.log(`第 ${i + 1} 張：高度 ${chunkHeight}px，大小 ${sizeKB} KB`);

    const uploadUrl = await tool.uploadRequest(blob);
    if (uploadUrl) urlImgs.push(uploadUrl.data?.url);
  }

  return urlImgs;
} catch (err) {
  console.error('生成多圖錯誤:', err);
  Message.error('生成圖片失敗');
} finally {
  document.body.removeChild(hiddenContainer);
}
};





export default tool
