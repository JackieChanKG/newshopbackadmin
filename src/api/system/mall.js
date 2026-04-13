import { request } from "@/utils/request.js";

export default {
  /**
   *盤點统计-商城管理 -sku
   * @returns
   */
  skuList(data) {
    return request({
      url: "/shop/admin/sku/list",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -sku参数
   * @returns
   */
  addSkuParams(data) {
    return request({
      url: "/shop/admin/sku/create",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -添加sku
   * @returns
   */
  addSku(data) {
    return request({
      url: "/shop/admin/sku/create",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -编辑sku
   * @returns
   */
  updateSku(data) {
    return request({
      url: "/shop/admin/sku/update",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -公关品出货记录参数
   * @returns
   */
  outputRecordParams(data) {
    return request({
      url: "/shop/admin/chuhuo/list",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -公关品出货记录
   * @returns
   */
  outputRecord(data) {
    return request({
      url: "/shop/admin/chuhuo/list",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -公关品出货记录添加参数
   * @returns
   */
  addOutputParams(data) {
    return request({
      url: "/shop/admin/chuhuo/create",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -公关品出货记录添加
   * @returns
   */
  addOutput(data) {
    return request({
      url: "/shop/admin/chuhuo/create",
      method: "post",
      data: data,
    });
  },

  /**
   *盤點统计-商城管理 -進货记录
   * @returns
   */
  inputRecord(data) {
    return request({
      url: "/shop/admin/jinhuo/list",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -進货记录
   * @returns
   */
  inputRecordParams(data) {
    return request({
      url: "/shop/admin/jinhuo/list",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -進货记录添加参数
   * @returns
   */
  addInputParams(data) {
    return request({
      url: "/shop/admin/jinhuo/create",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -進货记录添加
   * @returns
   */
  addInput(data) {
    return request({
      url: "/shop/admin/jinhuo/create",
      method: "post",
      data: data,
    });
  },

  /**
   *盤點统计-商城管理 -瑕疵品记录
   * @returns
   */
  badRecord(data) {
    return request({
      url: "/shop/admin/xiaci/list",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -瑕疵品记录参数
   * @returns
   */
  badRecordParams(data) {
    return request({
      url: "/shop/admin/xiaci/list",
      method: "get",
    });
  },
  /**瑕疵品记录 - 瑕疵品记录添加参数
   * @returns
   */
  addBadParams(data) {
    return request({
      url: "/shop/admin/xiaci/create",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -瑕疵品记录添加
   * @returns
   */
  addBad(data) {
    return request({
      url: "/shop/admin/xiaci/create",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -瑕疵品编辑
   * @returns
   */
  updateBad(data) {
    return request({
      url: "/shop/admin/xiaci/update",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -分类列表
   * @returns
   */
  cateList(data) {
    return request({
      url: "/shop/admin/cate/list",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -分类列表添加
   * @returns
   */
  addCate(data) {
    return request({
      url: "/shop/admin/cate/create",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -分类列表添加参数
   * @returns
   */
  addCateParams(data) {
    return request({
      url: "/shop/admin/cate/create",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -分类列表编辑
   * @returns
   */
  updateCate(data) {
    return request({
      url: "/shop/admin/cate/update",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -分类列表刪除
   * @returns
   */
  delCate(data) {
    return request({
      url: "/shop/admin/cate/delete",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -分类列表多语言
   * @returns
   */
  language_cate(id, data) {
    return request({
      url: `/shop/admin/cate_lang/list?cate_id=` + id,
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -分类列表多语言添加
   * @returns
   */
  add_cate_language(data) {
    return request({
      url: `/shop/admin/cate_lang/create`,
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -分类列表多语言添加参数
   * @returns
   */
  add_cate_languageParams() {
    return request({
      url: `/shop/admin/cate_lang/create`,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -分类列表多语言编辑
   * @returns
   */
  update_cate_language(data) {
    return request({
      url: `/shop/admin/cate_lang/update`,
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -分类列表多语言刪除
   * @returns
   */
  del_cate_language(data) {
    return request({
      url: `/shop/admin/cate_lang/delete`,
      method: "post",
      data: data,
    });
  },

  /**
   *盤點统计-商城管理 -产品清单
   * @returns
   */
  goodsList(data) {
    return request({
      url: `/shop/admin/goods/list`,
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -产品清单参数
   * @returns
   */
  goodsListParams(data) {
    return request({
      url: `/shop/admin/goods/list`,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -产品清单添加参数
   * @returns
   */
  addGoodsParams(data) {
    return request({
      url: "/shop/admin/goods/create",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -产品清单添加
   * @returns
   */
  addGoods(data) {
    return request({
      url: "/shop/admin/goods/create",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -产品清单参数编辑
   * @returns
   */
  updateGoods(data) {
    return request({
      url: "/shop/admin/goods/update",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -产品清单多语言
   * @returns
   */
  goods_language(id, data) {
    return request({
      url: "/shop/admin/goods_lang/list?goods_id=" + id,
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -产品清单多语言添加参数
   * @returns
   */
  add_goods_language_params(id) {
    return request({
      url: "/shop/admin/goods_lang/create?goods_id=" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -产品清单多语言
   * @returns
   */
  add_goods_language(data) {
    return request({
      url: "/shop/admin/goods_lang/create",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -产品清单多语言编辑
   * @returns
   */
  update_goods_language(data) {
    return request({
      url: "/shop/admin/goods_lang/update",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -产品清单多语言刪除
   * @returns
   */
  del_goods_language(data) {
    return request({
      url: "/shop/admin/goods_lang/delete",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  orderListParams(data) {
    return request({
      url: "/shop/admin/order/list",
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  orderList(data) {
    return request({
      url: "/shop/admin/order/list",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表导出
   * @returns
   */
  exportExcel(type, data) {
    return request({
      url: "/p5wznrna/excel_export/task?type=" + type,
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表导出進度
   * @returns
   */
  exportExcelProgress(data) {
    return request({
      url: "/p5wznrna/excel_export/progress",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  orderDetail(id) {
    return request({
      url: "/shop/admin/order/info/id/" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  exchangeGoods(id) {
    return request({
      url: "/shop/admin/order/changeGoodsAll?order_id=" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  exchange_all(data) {
    return request({
      url: "/shop/admin/order/changeGoodsAll",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  exchange_single(id) {
    return request({
      url: "/shop/admin/order/changeGoods?id=" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  exchange_single_submit(data) {
    return request({
      url: "/shop/admin/order/changeGoods",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  sendParams(id) {
    return request({
      url: "/shop/admin/order/shipping/id/" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  send(data) {
    return request({
      url: "/shop/admin/order/shipping",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  refund(data) {
    return request({
      url: "/shop/admin/order/orderRefund",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  orderDelete(data) {
    return request({
      url: "/shop/admin/order/orderDelete",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  addressParams(id) {
    return request({
      url: "/shop/admin/order/editAddress/id/" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  addressParams_gj(id) {
    return request({
      url: "/shop/admin/order/editAddressGuoji/id/" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  editAddress(data) {
    return request({
      url: "/shop/admin/order/editAddress",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  editAddress_gj(data) {
    return request({
      url: "/shop/admin/order/editAddressGuoji",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  editInfo(data) {
    return request({
      url: "/shop/admin/order/editInfo",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  invoice(data) {
    return request({
      url: "/shop/admin/order/invoice",
      method: "post",
      data: data,
    });
  },
  /**
   *盤點统计-商城管理 -订单列表
   * @returns
   */
  pay_record(id) {
    return request({
      url: "/shop/admin/order/payLog/id/" + id,
      method: "get",
    });
  },
  /**
   *盤點统计-商城管理 -辅消品统计
   * @returns
   */
  fuxiao_list(data) {
    return request({
      url: "/shop/admin/fuxiao/list",
      method: "post",
      data,
    });
  },
  /**
   *盤點统计-商城管理 -辅消品统计详情
   * @returns
   */
  fuxiao_list_detail(data) {
    return request({
      url: "/shop/admin/fuxiao/total",
      method: "post",
      data,
    });
  },
  mall_refund_info(id) {
    return request({
      url: `/shop/admin/order/orderRefund/id/${id}`,
      method: "get",
    });
  },
  mall_refundlog_info(id) {
    return request({
      url: `/shop/admin/order/orderRefundLog/id/${id}`,
      method: "get",
    });
  },
  mall_express_info(id) {
    return request({
      url: `/shop/admin/order/tracking/order_id/${id}`,
      method: "post",
    });
  },
  mall_order_cancel(data) {
    return request({
      url: `/shop/admin/order/orderPayingCancel`,
      method: "post",
      data
    });
  },
  mall_orderTotal_cancel(data) {
    return request({
      url: `/shop/admin/total/list`,
      method: "post",
      data
    });
  },
  mall_orderTotal_cancel_config() {
    return request({
      url: `/shop/admin/total/list`,
      method: "get",
    });
  },
  mall_order_detail(data) {
    return request({
      url: `/shop/admin/order_preview/list`,
      method: "post",
      data
    });
  },
  mall_order_detail_config() {
    return request({
      url: `/shop/admin/order_preview/list`,
      method: "get",
    });
  },
  mall_order_reward_total(data) {

    return request({
      url: `/shop/admin/order_reward/total`,
      method: "post",
      data
    });
  },
  
  
};
