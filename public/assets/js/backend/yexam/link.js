define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        choose: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/link/choose' + location.search,
                    table: 'sel_goods',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'id',
                fixedColumns: true,
                fixedRightNumber: 1,
                pageSize:10,
                maintainSelected:false,
                search:false,
                clickToSelect: true, //是否启用点击选中
                dblClickToEdit: false, //是否启用双击编辑
                singleSelect: true, //是否启用单选
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id')},
                        {field: 'link_title', title: __('链接名称'), operate: 'LIKE'},
                        {field: 'link_url', title: __('链接地址'),operate:false,align:'left'},
                    ]
                ]
            });

            $(".nav-tabs a").click(function(){

                if($(this).data('type') == 1){
                    table.bootstrapTable('destroy')
                    table.bootstrapTable({
                        url: $.fn.bootstrapTable.defaults.extend.index_url,
                        pk: 'id',
                        sortName: 'id',
                        fixedColumns: true,

                        fixedRightNumber: 1,
                        pageSize:5,
                        maintainSelected:false,
                        search:false,
                        clickToSelect: true, //是否启用点击选中
                        dblClickToEdit: false, //是否启用双击编辑
                        singleSelect: true, //是否启用单选
                        columns: [
                            [
                                {checkbox: true},
                                {field: 'id', title: __('Id'), sortable: true},
                                {field: 'link_title', title: __('链接名称'), operate: 'LIKE'},
                                {field: 'link_url', title: __('链接地址'),operate:false},
                            ]
                        ]
                    });
                }
                    // else if($(this).data('type') == 2){
                //     table.bootstrapTable('destroy')
                //     table.bootstrapTable({
                //         url: 'yexam/page/select',
                //         pk: 'id',
                //         sortName: 'id',
                //         fixedColumns: true,
                //
                //         fixedRightNumber: 1,
                //         pageSize:5,
                //         maintainSelected:false,
                //         search:false,
                //         clickToSelect: true, //是否启用点击选中
                //         dblClickToEdit: false, //是否启用双击编辑
                //         singleSelect: true, //是否启用单选
                //         columns: [
                //             [
                //                 {checkbox: true},
                //                 {field: 'id', title: __('Id'), sortable: true},
                //                 {field: 'link_title', title: __('页面名称'), operate: 'LIKE'},
                //                 {field: 'link_url', title: __('链接地址'),operate:false},
                //             ]
                //         ]
                //     });
                // }else if($(this).data('type') == 3){
                //     table.bootstrapTable('destroy')
                //     table.bootstrapTable({
                //         url: 'yexam/link/store',
                //         pk: 'id',
                //         sortName: 'id',
                //         fixedColumns: true,
                //
                //         fixedRightNumber: 1,
                //         pageSize:5,
                //         maintainSelected:false,
                //         search:false,
                //         clickToSelect: true, //是否启用点击选中
                //         dblClickToEdit: false, //是否启用双击编辑
                //         singleSelect: true, //是否启用单选
                //         columns: [
                //             [
                //                 {checkbox: true},
                //                 {field: 'id', title: __('Id'), sortable: true},
                //                 {field: 'link_title', title: __('商户名称'), operate: 'LIKE'},
                //                 {field: 'link_url', title: __('链接地址'),operate:false},
                //             ]
                //         ]
                //     });
                // }else if($(this).data('type') == 4){
                //     table.bootstrapTable('destroy')
                //     table.bootstrapTable({
                //         url: 'yexam/link/goods',
                //         pk: 'id',
                //         sortName: 'id',
                //         fixedColumns: true,
                //         fixedRightNumber: 1,
                //         pageSize:5,
                //         maintainSelected:false,
                //         search:false,
                //         clickToSelect: true, //是否启用点击选中
                //         dblClickToEdit: false, //是否启用双击编辑
                //         singleSelect: true, //是否启用单选
                //         columns: [
                //             [
                //                 {checkbox: true},
                //                 {field: 'id', title: __('Id'), sortable: true},
                //                 {field: 'link_title', title: __('商品名称'), operate: 'LIKE'},
                //                 {field: 'link_url', title: __('链接地址'),operate:false},
                //             ]
                //         ]
                //     });
                // }else if($(this).data('type') == 5){
                //     table.bootstrapTable('destroy')
                //     table.bootstrapTable({
                //         url: "yexam/link/category",
                //         escape: false,
                //         pk: 'id',
                //         sortName: 'id',
                //         fixedColumns: true,
                //         fixedRightNumber: 1,
                //         pageSize:5,
                //         maintainSelected:false,
                //         search:false,
                //         clickToSelect: true, //是否启用点击选中
                //         dblClickToEdit: false, //是否启用双击编辑
                //         singleSelect: true, //是否启用单选
                //         columns: [
                //             [
                //                 {checkbox: true},
                //                 {field: 'id', title: __('Id')},
                //                 {field: 'link_title', title: __('分类名称'),align: 'left'},
                //                 {field: 'createtime', title: __('添加时间'), operate:'RANGE', addclass:'datetimerange', formatter: Table.api.formatter.datetime}
                //             ]
                //         ]
                //     });
                // }
            })


            // 为表格绑定事件
            Table.api.bindevent(table);
            $(".btn-callback").click(function(){
                Fast.api.close(Table.api.selecteddata(table));
            })

            $(".btn-embossed").click(function () {
                Fast.api.close();
            })
        },
        api: {
            formatter:{

            },
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});
