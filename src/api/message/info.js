import { request } from '@/utils/request.js'
export default {
  /**
   * 信息列表
   * @returns
   */
  infoList(params) {
    return request({
      url: '/web/admin/article/list',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 添加
   * @returns
   */
  addInfo(params) {
    return request({
      url: '/web/admin/article/create',
      method: 'post',
      data:params
    })
  },
   /**
   * 公告協定 添加参数
   * @returns
   */
   addInfoParasm(params) {
    return request({
      url: '/web/admin/article/create',
      method: 'get',
    })
  },
  /**
   * 公告協定 编辑参数
   * @returns
   */
  updateInfo(params) {
    return request({
      url: '/web/admin/article/update',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 刪除参数
   * @returns
   */
  delInfo(params) {
    return request({
      url: '/web/admin/article/delete',
      method: 'post',
      data:params
    })
  },
  /**
   * 申请表格 表格列表
   * @returns
   */
  tableList(params) {
    return request({
      url: '/web/admin/annex/list',
      method: 'post',
      data:params
    })
  },
   /**
   * 申请表格 表格列表 新增
   * @returns
   */
   addTable(params) {
    return request({
      url: '/web/admin/annex/create',
      method: 'post',
      data:params
    })
  },
    /**
   * 申请表格 表格列表 编辑
   * @returns
   */
    updateTable(params) {
        return request({
          url: '/web/admin/annex/update',
          method: 'post',
          data:params
        })
      },
        /**
   * 申请表格 表格列表 刪除
   * @returns
   */
    delTable(params) {
    return request({
      url: '/web/admin/annex/delete',
      method: 'post',
      data:params
    })
  },


  

}