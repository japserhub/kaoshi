define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/codestype/index',
                    add_url: 'yexam/codestype/add',
                    edit_url: 'yexam/codestype/edit',
                    del_url: 'yexam/codestype/del',
                    multi_url: 'yexam/codestype/multi',
                    table: 'yexam_codestype',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortOrder:'asc',
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id'),operate:false},
                        {field: 'day', title: __('可激活VIP天数'),operate:'like'},
                        {field: 'content', title: __('备注'),operate:false},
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
                                url: 'yexam/codes/index?type_id={id}'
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