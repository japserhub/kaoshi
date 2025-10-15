define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/code_batch/index',
                    add_url: 'yexam/code_batch/add',
                    table: 'yexam_code_batch',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortOrder:'desc',
                search:false,
                commonSearch:false,
                columns: [
                    [
                        {field: 'id', title: __('Id'),operate:false},
                        {field: 'num', title: __('可开通时长'),operate:false,formatter:function (value, row, index) {
                                switch (row.type){
                                    case "day":
                                        var type_name = "天";
                                        break;
                                    case "month":
                                        var type_name = "月";
                                        break;
                                    case "year":
                                        var type_name = "年";
                                        break;
                                }
                                return value+type_name;
                            }},
                        {field: 'count', title: __('总数量'),operate:false},

                        {field: 'used_count', title: __('已使用数量'),operate:false},
                        {field: 'area', title: __('备注'),operate:false},
                        {field: 'status', sortable: true, title: __('状态'),formatter:function (value) {
                                if(value == 1){
                                    return "<span style='color:green'>正常</span>";
                                }else if (value == -1){
                                    return "<span style='color:red'>禁用</span>";
                                }
                            }, searchList: {1: __('发放中'), 2: __('已领完'), 0: __('停止发放')}},
                        {field: 'level', sortable: true, title: __('vip等级'),formatter:function (value) {
                                if(value == 1){
                                    return "<span style='color:green'>vip1</span>";
                                }else if (value == 2){
                                    return "<span style='color:red'>vip2</span>";
                                }else if (value == 3){
                                    return "<span style='color:red'>vip3</span>";
                                }else{
                                    return "<span style='color:green'>vip1</span>";
                                }
                            }, searchList: {1: __('vip1'), 2: __('vip2'), 3: __('vip3')}},
                        {field: 'createtime', title: __('添加时间'), operate:'RANGE', addclass:'datetimerange', formatter: Table.api.formatter.datetime},
                        {field: 'operate', title: __('Operate'), table: table,
                        buttons: [
                            {
                                name: 'detail',
                                title: __('查看激活码'),
                                text:'查看激活码',
                                classname: 'btn btn-xs btn-info btn-dialog',
                                extend:'data-area=\'["1000px","800px"]\'',
                                icon: 'fa fa-th-list ',
                                url: 'yexam/codes/index'
                            },
                            {
                                visible:function (row) {
                                    if(row['status'] == 1){
                                        return true;
                                    }else{
                                        return false;
                                    }
                                },
                                name: 'lock',
                                text: __('禁用'),
                                title: __('禁用'),
                                classname: 'btn btn-xs btn-danger btn-magic btn-ajax',
                                url: 'yexam/code_batch/lock',
                                confirm: '确认要禁用吗？',
                                success: function (data, ret) {
                                    table.bootstrapTable('refresh');
                                },
                                error: function (data, ret) {
                                    Layer.alert(ret.msg);
                                    return false;
                                }
                            },{
                                visible:function (row) {
                                    if(row['status'] == -1){
                                        return true;
                                    }else{
                                        return false;
                                    }
                                },
                                name: 'open',
                                text: __('开启'),
                                title: __('开启'),
                                classname: 'btn btn-xs btn-success btn-magic btn-ajax',
                                url: 'yexam/code_batch/open',
                                confirm: '确认要开启吗？',
                                success: function (data, ret) {
                                    table.bootstrapTable('refresh');
                                },
                                error: function (data, ret) {
                                    Layer.alert(ret.msg);
                                    return false;
                                }
                            },
                        ],
                        events: Table.api.events.operate, formatter: Table.api.formatter.operate}
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        add: function () {
            Controller.api.bindevent();
        },
        edit: function () {
            Controller.api.bindevent();
        },
        api: {
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});