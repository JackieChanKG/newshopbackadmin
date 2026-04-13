import { request } from '@/utils/request.js'
export default {
  /**
   * 轮播图列表
   * @returns
   */
  swiperList(params) {
    return request({
      url: '/web/admin/position/list',
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 创建
   * @returns
   */
  addSwiper(params) {
    return request({
      url: '/web/admin/position/create',
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 创建参数
   * @returns
   */
  addSwiperParams(params) {
    return request({
      url: '/web/admin/position/create',
      method: 'get',
    })
  },
  /**
   * 轮播图列表 更新
   * @returns
   */
  updateSwiper(params) {
    return request({
      url: '/web/admin/position/update',
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 刪除
   * @returns
   */
  delSwiper(params) {
    return request({
      url: '/web/admin/position/delete',
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 廣告位內容
   * @returns
   */
  swiperContent(id,params) {
    return request({
      url: `/web/admin/advertise/list/id/`+id,
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 廣告位內容上下架
   * @returns
   */
  changeState(params) {
    return request({
      url: '/web/admin/advertise/state',
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 廣告位內容添加参数
   * @returns
   */
  addContentParams(id) {
    return request({
      url: `/web/admin/advertise/create/id/${id}`,
      method: 'get',
    })
  },
  /**
   * 轮播图列表 廣告位內容添加
   * @returns
   */
  addContent(params) {
    return request({
      url: `/web/admin/advertise/create`,
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 廣告位內容刪除
   * @returns
   */
  delContent(params) {
    return request({
      url: `/web/admin/advertise/delete`,
      method: 'post',
      data:params
    })
  },
  /**
   * 轮播图列表 廣告位內容刪除
   * @returns
   */
  updateContent(params) {
    return request({
      url: `/web/admin/advertise/update`,
      method: 'post',
      data:params
    })
  },
  
  
  
}