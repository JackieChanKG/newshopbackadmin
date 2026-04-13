import { defineStore } from 'pinia'
import loginApi from '@/api/login'
import systemApi from '@/api/system/system'
import tool from '@/utils/tool'
import router from '@/router'
import webRouter from '@/router/webRouter'
import { isUndefined } from 'lodash'
import { homePage } from '@/router/homePageRoutes'
import { useAppStore, useTagStore, useDictStore } from '@/store'
import { Message } from '@arco-design/web-vue'

const useUserStore = defineStore('user', {
  state: () => ({
    codes: undefined,//按钮权限
    roles: undefined,//角色权限
    routers: undefined,//所属路由
    user: undefined,//用户信息
    menus: undefined,
  }),

  getters: {
    getState() {
      return { ...this.$state }
    }
  },

  actions: {
    setToken(token) {
      tool.local.set(import.meta.env.VITE_APP_TOKEN_PREFIX, token)
    },

    getToken() {
      return tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)
    },

    clearToken() {
      tool.local.remove(import.meta.env.VITE_APP_TOKEN_PREFIX)
    },

    setInfo(data) {
      this.$patch(data)
    },

    resetUserInfo() {
      this.$reset()
    },

    setMenu(data) {
      const routers = flatAsyncRoutes(filterAsyncRouter(data))
      routers.map((item) => {
        if (isUndefined(item.meta.layout)) {
          router.addRoute('layout', item)
        } else {
          if (item.meta.layout) {
            router.addRoute('layout', item)
          } else {
            router.addRoute(item)
          }
        }
       
      })
    },
    addMetaToMenu(menuData) {
      return menuData.map(item => {
        item.children=item.son_menu
        item.name=item.route_name
        item.meta = {
          title: item.meta_title || '',
          type: item.meta_type || '',
          hidden: item.meta_hidden || null,
          layout:item.meta_layout  || null,
          hiddenBreadcrumb:item.meta_hiddenBreadcrumb  || null,
          icon: item.meta_icon || ''
        };
        Object.keys(item.meta).forEach(key => {
          if (item.meta[key] === 'true') {
            item.meta[key] = true;
          } else if (item.meta[key] === 'false') {
            item.meta[key] = false;
          }
        });
    
        // 如果有子菜单，递归遍历 son_menu
        if (item.children && item.children.length > 0) {
          item.children = this.addMetaToMenu(item.children);
        }
    
        return item;
      });
    },

    requestUserInfo() {
      return new Promise((resolve, reject) => {
        systemApi.getMenus().then(async (response) => {
          console.log('menu菜单',response);
          if (!response || !response.data) {
            this.clearToken()
            await router.push({ name: 'login' })
            reject(false)
          } else {
          const updatedMenuData = this.addMetaToMenu(response.data.menu);
            let define_data={
              codes: ["*"],
              roles: ["superAdmin"],
              routers:updatedMenuData,
              user:response.data.admin
            }
            this.setInfo(define_data)
            homePage.children = webRouter[0].children
            this.setMenu(this.routers)
            this.routers = removeButtonMenu(this.routers)
            this.routers.unshift(homePage)
            await this.setApp()
            resolve(define_data)
        
            // this.setInfo(data)
            // homePage.children = webRouter[0].children
            // this.setMenu(this.routers)
            // this.routers = removeButtonMenu(this.routers)
            // this.routers.unshift(homePage)
            // resolve(data)
          }
        })
      })
    },

   async login(form) {
     return loginApi.login(form).then(async (r) => {
        console.log('++++++',r);
           localStorage.setItem('logined','first')
          if (r.code === 200) {         
            // const logined =localStorage.getItem('logined')
            // if(r.data.ck==null && logined=='first'){ //新瀏覽器第一次打開获取不到cookie
            //   const {data} =await loginApi.login(form)
            //   if(data.ck){
            //     this.setToken(data.ck)
            //     localStorage.removeItem('logined')
            //     return data
            //   }
            // }else if(r.data.ck==null && logined!='first'){
            //   return false
            // }else if(r.data.ck){
            //   this.setToken(r.data.ck)
            //   return r
            // }
            if (r.data.token) {
              this.setToken(r.data.token)
              return r
            } else { 
              Message.error('获取Token失败,请稍后再试')
            }
          } else {
            return false
          }
        })
        .catch((e) => {
          console.error(e)
          return false
        })
    },

    async logout() {
      await loginApi.logout()
      const tagStore = useTagStore()
      tool.local.remove('tags')
      tagStore.clearTags()
      this.clearToken()
      this.resetUserInfo()
    },

    async setApp() {
      const appStore = useAppStore()
      const setting =
        typeof this.user.backend_setting === 'string'
          ? JSON.parse(this.user.backend_setting)
          : this.user.backend_setting
      appStore.toggleMode(setting?.mode ?? appStore.mode)
      appStore.toggleMenu(setting?.menuCollapse ?? appStore.menuCollapse)
      appStore.toggleTag(setting?.tag ?? appStore.tag)
      appStore.toggleRound(setting?.round ?? appStore.round)
      appStore.changeMenuWidth(setting?.menuWidth ?? appStore.menuWidth)
      appStore.changeLayout(setting?.layout ?? appStore.layout)
      appStore.useSkin(setting?.skin ?? appStore.skin)
      appStore.changeColor(setting?.color ?? appStore.color)
      const data={
        target:{
          value:this.user.name
        }
      }
      appStore.changeWaterContent(data)
    }
  }
})

//路由扁平化
const flatAsyncRoutes = (routes, breadcrumb = []) => {
  let res = []
  routes.forEach((route) => {
    const tmp = { ...route }
    if (tmp.children) {
      let childrenBreadcrumb = [...breadcrumb]
      childrenBreadcrumb.push(route)
      let tmpRoute = { ...route }
      tmpRoute.meta.breadcrumb = childrenBreadcrumb
      delete tmpRoute.children
      res.push(tmpRoute)
      let childrenRoutes = flatAsyncRoutes(tmp.children, childrenBreadcrumb)
      childrenRoutes.map((item) => {
        res.push(item)
      })
    } else {
      let tmpBreadcrumb = [...breadcrumb]
      tmpBreadcrumb.push(tmp)
      tmp.meta.breadcrumb = tmpBreadcrumb
      res.push(tmp)
    }
  })
  return res
}

const views = import.meta.glob('../../views/**/**.vue')
const empty = import.meta.glob('../../layout/empty.vue')

// 菜单转换路由
const filterAsyncRouter = (routerMap) => {
  const accessedRouters = []
  routerMap.forEach((item) => {
    if (item.meta.type !== 'B') {
      if (item.meta.type === 'I') {
        item.meta.url = item.path
        item.path = `/maIframe/${item.name}`
      }

      const route = {
        path: item.path,
        name: item.name,
        hidden: item.hidden === 1,
        meta: item.meta,
        children: item.children ? filterAsyncRouter(item.children) : null,
        component: views[`../../views/${item.component}.vue`]
      }
      accessedRouters.push(route)
    }
  })
  return accessedRouters
}

// 去除按钮菜单
const removeButtonMenu = (routers) => {
  let handlerAfterRouters = []
  routers.forEach((item) => {
    if (item.meta.type !== 'B' && !item.meta.hidden) {
      let route = item
      if (item.children && item.children.length > 0) {
        route.children = removeButtonMenu(item.children)
      }
      handlerAfterRouters.push(route)
    }
  })
  return handlerAfterRouters
}
export default useUserStore
