export default {
    /**
	 * 正常 - 禁用 枚举
	 * @enums
	 */
    STATE:[
        {title:'禁用',value:0},
        {title:'正常',value:1},  
    ],
    /**
	 * 性别 枚举
	 * @enums
	 */
    SEX_TYPE:[
        {title:'女',value:0},
        {title:'男',value:1},
        {title:'未知',value:2},  
    ],
    /**
	 * 是否 枚举
	 * @enums
	 */
    IS:[
        {title:'否',value:0},
        {title:'是',value:1},  
    ],
     /**
	 * 地区 枚举
	 * @enums
	 */
    DELIVEY_TYPE:[
        {title:'全部',value:0},
        {title:'台湾',value:1},
        {title:'国际',value:2},  
    ],
     /**
	 * 短信验证方式 枚举
	 * @enums
	 */
    SMS_VALIDATE:[
        {title:'turnstile',value:1},
        {title:'aliCaptcha',value:2},
    ],
    /**
	 * 黑名单状态枚举
	 * @enums
	 */
    BLACK_STATE:[
        {title:'通行',value:0},
        {title:'禁用中',value:1},
    ],
    /**
	 * 地区枚举
	 * @enums
	 */
    AREA_TYPE:[
        {title:'全部',value:99},
        {title:'台湾版',value:0},
        {title:'国际版',value:1},  
    ],
    /**
	 * 账号注销审核枚举
	 * @enums
	 */
    SIGNOUT_TYPE:[
        {title:'待审核',value:0},
        {title:'通过审核',value:1},
        {title:'不通过审核',value:2},  
    ],
    /**
    * 会员列表特殊查询
    * @enums
    */
   SPECIAL_TYPE:[
       {title:'特殊查询',value:0},
       {title:'下单未安置',value:1},
       {title:'下单未审核',value:2},
       {title:'身份证字号超过3个',value:3},    
   ],
    /**
    * 会员列表领导人
    * @enums
    */
    LEADER_TYPE:[
        {title:'领导人',value:0},
        {title:'赵董',value:1304},
        {title:'吴董',value:1032},  
    ],
    /**
    * 会员列表二代健保税
    * @enums
    */
    TAX_ER_BAO:[
        {title:'不扣',value:0},
        {title:'要扣',value:1},  
    ],
     /**
    * 显示
    * @enums
    */
     SHOW_TYPE:[
        {title:'不显示',value:0},
        {title:'显示',value:1},  
    ],
     /**
    * 是否可下单购买
    * @enums
    */
     IS_BUY_TYPE:[
        {title:'禁止购买',value:0},
        {title:'正常购买',value:1},  
    ],
     /**
    * 是否可以
    * @enums
    */
     IS_CAN:[
        {title:'不可以',value:0},
        {title:'可以',value:1},  
    ],
     /**
    * 支付方式
    * @enums
    */
     PAY_WAY:[
        {title:'U豆',value:'usdt'},
        {title:'购物金',value:'points'},  
        {title:'W金',value:'usdt2'},
        {title:'W分',value:'points2'},
        {title:'礼品卡',value:'gift_card'},   
    ],
}
