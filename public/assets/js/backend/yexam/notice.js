define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/notice/index' + location.search,
                    add_url: 'yexam/notice/add',
                    edit_url: 'yexam/notice/edit',
                    del_url: 'yexam/notice/del',
                    multi_url: 'yexam/notice/multi',
                    import_url: 'yexam/notice/import',
                    table: 'yexam_notice',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'id',
                search:false,
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id')},
                        {field: 'title', title: __('Title'), operate: 'LIKE'},
                        {field: 'cate_id', title: __('文章类型'), searchList: {"1":__('公告'),"2":__('资讯')}, formatter: Table.api.formatter.normal},
                        {field: 'image', title: __('图片'),operate:false, formatter: Table.api.formatter.image},
                        {field: 'url', title: __('链接地址'), operate: false,formatter:Controller.api.formatter.limit},
                        {field: 'type', title: __('通知科目'), operate: false,formatter: function (value,row){
                                if(value == 1){
                                    return "全部科目";
                                }else{
                                    return row.subject_name;
                                }
                            }},
                        {field: 'noticetime', title: __('通知时间'), operate: 'LIKE'},
                        {field: 'createtime', title: __('Createtime'), operate:'RANGE', addclass:'datetimerange', autocomplete:false, formatter: Table.api.formatter.datetime},
                        {field: 'operate', title: __('Operate'), table: table, events: Table.api.events.operate, formatter: Table.api.formatter.operate}
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        add: function () {
            $("input[name='row[type]']").click(function(){
                if($(this).val() == 1){
                    $(".subject_are").hide();
                }else{
                    $(".subject_are").show()
                }
            })
            Controller.api.bindevent();
        },
        edit: function () {
            $("input[name='row[type]']").click(function(){
                if($(this).val() == 1){
                    $(".subject_are").hide();
                }else{
                    $(".subject_are").show()
                }
            })
            Controller.api.bindevent();
        },
        api: {
            formatter:{
                limit: function (value) {
                    return value.substring(0,40);
                }
            },
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});