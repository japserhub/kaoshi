define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/tag/index' + location.search,

                    del_url: 'yexam/tag/del',
                    multi_url: 'yexam/tag/multi',
                    import_url: 'yexam/tag/import',
                    table: 'yexam_tag',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'id',
                escape:false,
                search:false,
                columns: [
                    [
                        {checkbox: true},
                        {field: '', title: __('序号'), formatter: function (value, row, index) {
                                var options = table.bootstrapTable('getOptions');
                                var pageNumber = options.pageNumber;
                                var pageSize = options.pageSize;

                                return (pageNumber - 1) * pageSize + 1 + index;
                            }, operate: false},
                        {field: 'question_id', title: __('题目ID')},
                        {field: 'question_name', title: __('题目名称'), operate: 'LIKE',formatter: Controller.api.formatter.sub_content},
                        {field: 'type', title: __('纠错原因'), operate: 'LIKE'},
                        {field: 'user_id', title: __('用户ID')},
                        {field: 'nickname', title: __('用户昵称')},
                        {field: 'createtime', title: __('提交时间'), operate:'RANGE', addclass:'datetimerange', autocomplete:false, formatter: Table.api.formatter.datetime},
                        {field: 'operate',
                            buttons: [
                                {
                                    name: 'question',
                                    title: __('编辑题目'),
                                    text: __('编辑题目'),
                                    classname: 'btn btn-xs btn-success btn-dialog',
                                    icon: 'fa fa-pencil',
                                    extend:'data-area=\'["90%","90%"]\'',
                                    url:function(row, column){
                                        return 'yexam/question/edit?ids='+row.question_id;
                                    }
                                    //url: 'yexam/question/edit?ids={question_id}'
                                }],
                            title: __('Operate'), table: table, events: Table.api.events.operate, formatter: Table.api.formatter.operate}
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
        edit_question: function () {
            Controller.api.bindevent();
        },
        api: {
            formatter:{
                sub_content: function (value,row,index) {
                    var regex = /(<([^>]+)>)/ig;
                    if(value.replace(regex, "").length>30){
                        dot = "...";
                    }else{
                        dot = "";
                    }
                    return value.replace(regex, "").substring(0,30)+dot;
                },
            },
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});