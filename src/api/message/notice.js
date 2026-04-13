import { request } from '@/utils/request.js'
export default {
  /**
   * 公告協定
   * @returns
   */
  noticeList(params) {
    return request({
      url: '/web/admin/notice/list',
      method: 'post',
      data:params
    })
  },
   /**
   * 公告協定参数
   * @returns
   */
   noticeListParams(params) {
    return request({
      url: '/web/admin/notice/list',
      method: 'get',
    })
  },
  /**
   * 公告協定 新增
   * @returns
   */
  addNotice(params) {
    return request({
      url: '/web/admin/notice/create',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 新增参数
   * @returns
   */
  addNoticeParams() {
    return request({
      url: '/web/admin/notice/create',
      method: 'get',
    })
  },
  /**
   * 公告協定 编辑
   * @returns
   */
  updateNotice(params) {
    return request({
      url: '/web/admin/notice/update',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 刪除
   * @returns
   */
  delNotice(params) {
    return request({
      url: '/web/admin/notice/delete',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 多语言添加参数
   * @returns
   */
  addNoticeLangParams(id) {
    return request({
      url: '/web/admin/notice_list_lang/create?news_id='+id,
      method: 'get',
    })
  },
  /**
   * 公告協定 多语言添加
   * @returns
   */
  addNoticeLang(params) {
    return request({
      url: '/web/admin/notice_list_lang/create',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 多语言列表
   * @returns
   */
  noticeLangList(id,params) {
    return request({
      url: '/web/admin/notice_list_lang/list?news_id='+id,
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 多语言刪除
   * @returns
   */
  delNoticeLang(params) {
    return request({
      url: '/web/admin/notice_list_lang/delete',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定 多语言修改
   * @returns
   */
  updateNoticeLang(params) {
    return request({
      url: '/web/admin/notice_list_lang/update',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定分类 列表
   * @returns
   */
  NoticeCateList(params) {
    return request({
      url: '/web/admin/notice_cate/list',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定分类 新增
   * @returns
   */
  addNoticeCate(params) {
    return request({
      url: '/web/admin/notice_cate/update',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定分类多语言列表
   * @returns
   */
  cateLangList(id,params) {
    return request({
      url: '/web/admin/notice_cate_lang/list?cate_id='+id,
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定分类多语言列表 添加参数
   * @returns
   */
  addCateLangListParams(id) {
    return request({
      url: '/web/admin/notice_cate_lang/create?cate_id='+id,
      method: 'get',
    })
  },
  /**
   * 公告協定分类多语言列表 添加
   * @returns
   */
  addCateLangList(params) {
    return request({
      url: '/web/admin/notice_cate_lang/create',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定分类 编辑
   * @returns
   */
  updateCate(params) {
    return request({
      url: '/web/admin/notice_cate/update',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定分类多语言列表 编辑
   * @returns
   */
  updateCateLangList(params) {
    return request({
      url: '/web/admin/notice_cate_lang/update',
      method: 'post',
      data:params
    })
  },
  /**
   * 公告協定分类多语言列表 刪除
   * @returns
   */
  delCateLangList(params) {
    return request({
      url: '/web/admin/notice_cate_lang/delete',
      method: 'post',
      data:params
    })
  },

  
  

  
  
}