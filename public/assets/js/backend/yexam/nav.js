define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/nav/index' + location.search,
                    add_url: 'yexam/nav/add',
                    edit_url: 'yexam/nav/edit',
                    del_url: 'yexam/nav/del',
                    multi_url: 'yexam/nav/multi',
                    import_url: 'yexam/nav/import',
                    table: 'yexam_nav',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'weigh',
                sortOrder: 'asc',
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id')},
                        {field: 'title', title: __('导航标题'), operate: 'LIKE'},
                        {field: 'image', title: __('图标'),operate:false, events: Table.api.events.image,formatter: Table.api.formatter.image},
                        {field: 'url', title: __('链接地址'), operate: false,align:'left',formatter:Controller.api.formatter.limit},
                        {field: 'weigh', title: __('排序'), operate: false},
                        {field: 'createtime', title: __('添加时间'), operate:'RANGE', addclass:'datetimerange', autocomplete:false, formatter: Table.api.formatter.datetime},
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
                limit: function (value) {
                    return value.substring(0,40);
                }
            },
            bindevent: function () {
                $(document).on('click', ".btn-search-url", function () {
                    var that = this
                    parent.Fast.api.open("yexam/link/choose", __('选择链接'), {
                        area: ['80%', '80%'],
                        callback: function (data) {
                            if(data){
                                $("#"+$(that).data('id')).val(data[0]['link_url']).trigger("change");
                            }
                        }
                    });
                });
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});