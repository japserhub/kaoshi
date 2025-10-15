define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/question/index?unit_id='+$("#table").attr('data-id'),
                    add_url: 'yexam/question/add?unit_id='+$("#table").attr('data-id'),
                    edit_url: 'yexam/question/edit',
                    del_url: 'yexam/question/del',
                    multi_url: 'yexam/question/multi',
                    table: 'question',
                }
            });


            var table = $("#table");
            $(".btn-add").data("area", ["90%", "90%"]);
            table.on('post-body.bs.table', function (e, settings, json, xhr) {
                $(".btn-editone").data("area", ["90%", "90%"]);
            });

            require(['upload'], function(Upload){

                Upload.api.plupload($(".btn-import_excel"), function(data, ret){
                    Layer.msg('导入中', {
                        icon: 16
                        ,shade: 0.1,
                        time:100000
                    });
                    $.ajax({
                        type:'POST',
                        url:'yexam/question/import',
                        data:{file:data.url,unit_id:$(".btn-import_excel").attr('data-id')},
                        success:function (response) {
                            if(response.code){
                                Toastr.success("导入成功");
                                table.bootstrapTable('refresh');
                            }else{
                                Toastr.error(response.msg);
                                table.bootstrapTable('refresh');
                            }
                            Layer.closeAll()
                        }
                    })
                }, function(data, ret){

                });
            });


            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                escape:false,
                sortName: 'id',
                search:false,
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id')},
                        {field: 'type', title: __('题目类型'), searchList: {"5":__('简答题'),"4":__('填空题'),"3":__('判断题'),"2":__('多选题'),"1":__('单选题')}, formatter: Table.api.formatter.normal},
                        {field: 'question_name', title: __('题目名称'),align:'left',formatter: Controller.api.formatter.sub_content},
                        {field: 'right_answer', title: __('正确答案'),align:'left',formatter: Controller.api.formatter.right_answer},
                        {field: 'area', title: __('解析'),align:'left',formatter: Controller.api.formatter.sub_content},
                        {field: 'note_num', title: __('笔记数量'),operate:false},
                        {field: 'operate', title: __('Operate'),
                            buttons: [
                                {
                                    name: 'note',
                                    title: __('笔记列表'),
                                    text: __('笔记列表'),
                                    classname: 'btn btn-xs btn-warning btn-dialog',
                                    icon: 'fa fa-list',
                                    extend:'data-area=\'["90%","90%"]\'',
                                    url: 'yexam/note/index'
                                }],
                            table: table, events: Table.api.events.operate, formatter: Table.api.formatter.operate}
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        add: function () {
            $("#c-type").change(function(){
                switch ($(this).val()) {
                    case "1":
                        $(".danxuan,.xuanze").show();
                        $(".panduan,.duoxuan,.jianda,.tiankong").hide();
                        break;
                    case "2":
                        $(".duoxuan,.xuanze").show();
                        $(".danxuan,.panduan,.jianda,.tiankong").hide();
                        break;
                    case "3":
                        $(".panduan").show();
                        $(".danxuan,.duoxuan,.xuanze,.jianda,.tiankong").hide();
                        break;
                    case "4":
                        $(".tiankong").show();
                        $(".danxuan,.duoxuan,.xuanze,.jianda,.panduan").hide();
                        break;
                    case "5":
                        $(".jianda").show();
                        $(".danxuan,.duoxuan,.xuanze,.tiankong,.panduan").hide();
                        break;
                }

            })
            Form.api.bindevent($("form[role=form]"), function(data, ret){
                //这里是表单提交处理成功后的回调函数，接收来自php的返回数据
                Fast.api.close(data);//这里是重点
                Toastr.success("成功");//这个可有可无
            }, function(data, ret){
                Toastr.success("失败");
            });
        },
        edit: function () {
            $("#c-type").change(function(){
                switch ($(this).val()) {
                    case "1":
                        $(".danxuan,.xuanze").show();
                        $(".panduan,.duoxuan,.jianda,.tiankong").hide();
                        break;
                    case "2":
                        $(".duoxuan,.xuanze").show();
                        $(".danxuan,.panduan,.jianda,.tiankong").hide();
                        break;
                    case "3":
                        $(".panduan").show();
                        $(".danxuan,.duoxuan,.xuanze,.jianda,.tiankong").hide();
                        break;
                    case "4":
                        $(".tiankong").show();
                        $(".danxuan,.duoxuan,.xuanze,.jianda,.panduan").hide();
                        break;
                    case "5":
                        $(".jianda").show();
                        $(".danxuan,.duoxuan,.xuanze,.tiankong,.panduan").hide();
                        break;
                    case "6":
                        $(".jianda").show();
                        $(".danxuan,.duoxuan,.xuanze,.tiankong,.panduan").hide();
                        break;
                    case "7":
                        $(".jianda").show();
                        $(".danxuan,.duoxuan,.xuanze,.tiankong,.panduan").hide();
                        break;
                }
            })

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
                right_answer: function (value, row, index) {
                    var regex = /(<([^>]+)>)/ig;
                    if(value.replace(regex, "").length>30){
                        dot = "...";
                    }else{
                        dot = "";
                    }
                    return row.type == 3?(value==1?'对':'错'):value.replace(regex, "").substring(0,30)+dot;
                },
            },
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});