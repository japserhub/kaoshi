define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/vip/index' + location.search,
                    add_url: 'yexam/vip/add',
                    edit_url: '',
                    del_url: 'yexam/vip/del',
                    multi_url: 'yexam/vip/multi',
                    import_url: 'yexam/vip/import',
                    table: 'yexam_vip',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'id',
                search:false,
                pageSize:10,
                searchFormVisible: true,
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id'), operate:false},
                        {field: 'user_id', title: __('User_id'), operate:false},
                        {field: 'nickname', title: __('昵称'),operate:'LIKE'},
                        {field: 'avatar', title: __('头像'), events: Table.api.events.image, formatter: Table.api.formatter.image, operate: false},
                        {field: 'code', title: __('使用激活码'),operate:'='},
                        {field: 'subject_id', title: __('Subject_id'), operate:false},
                        {field: 'subject_name', title: __('科目名称'), operate:false},
                        {field: 'open_time', title: __('激活时间'), operate:false, addclass:'datetimerange', autocomplete:false, formatter: Table.api.formatter.datetime},
                        {field: 'end_time', title: __('到期时间'), operate:false, addclass:'datetimerange', autocomplete:false, formatter: Table.api.formatter.datetime},
                        {field: 'operate', title: __('Operate'), table: table,
                        // buttons: [{
                        //             visible: function (row) {
                        //                 return row.status == 2;
                        //             },
                        //             name: 'detail',
                        //             text: __('审核通过'),
                        //             icon: 'fa fa-check-square',
                        //             classname: 'btn btn-danger btn-xs btn-detail btn-ajax',
                        //             url: 'yexam/vip/succ',
                        //             confirm: '确认审核通过吗，不可撤销？',
                        //             success: function (data, ret) {
                        //                 if(ret.code){
                        //                     table.bootstrapTable('refresh');
                        //                 }
                        //             }
                        //         }], 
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