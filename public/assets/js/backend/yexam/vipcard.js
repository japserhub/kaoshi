define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/vipcard/index',
                    add_url: 'yexam/vipcard/add',
                    edit_url: 'yexam/vipcard/edit',
                    del_url: 'yexam/vipcard/del',
                    multi_url: 'yexam/vipcard/multi',
                    table: 'yexam_ads',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'weigh',
                sortOrder:'asc',
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id'),operate:false},
                        {field: 'name', title: __('名称'),operate:'like'},
                        {field: 'type', title: __('类型'),operate:false, formatter: Controller.api.formatter.type},
                        {field: 'price', title: __('价格'),operate:false,},
                        {field: 'status', title: __('是否显示'),searchList:{1:__('是'),0:__('否')}, formatter: Table.api.formatter.toggle},
                        {field: 'weigh', title: __('排序'),operate:false},
                        {field: 'operate', title: __('Operate'), table: table, events: Table.api.events.operate, formatter: Table.api.formatter.operate}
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
            formatter:{
                type: function (value, row, index) {
                    switch (value) {
                        case 1:
                            return "日卡会员";
                        case 2:
                            return "月卡会员";
                        case 3:
                            return "季卡会员";
                        case 4:
                            return "年卡会员";
                        case 5:
                            return "永久会员";
                    }
                }
            },
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});