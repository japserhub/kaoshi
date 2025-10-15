define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/codes/index?ids='+$("#table").attr('data-id'),
                    multi_url: 'yexam/codes/multi',
                    table: 'yexam_codes',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortOrder:'asc',
                search:false,
                columns: [
                    [
                        {field: 'id', title: __('Id'),operate:false},
                        {field: 'code', title: __('激活码'),operate:'like'},
                        {field: 'status', title: __('状态'),operate:false,formatter:Controller.api.formatter.type},
                        {field: 'usetime', title: __('激活时间'), operate:'RANGE', addclass:'datetimerange', formatter: Table.api.formatter.datetime},
                        {field: 'operate', title: __('Operate'), table: table, events: Table.api.events.operate,
                            buttons: [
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
                                    url: 'yexam/codes/lock',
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
                                    url: 'yexam/codes/open',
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
                            formatter: Table.api.formatter.operate}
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
                type: function (value) {
                    switch (value){
                        case 1:
                            return "<span style='color:green'>待使用</span>";
                        case 2:
                            return "<span style='color:orange'>已使用</span>";
                        case -1:
                            return "<span style='color:red'>已禁用</span>";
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