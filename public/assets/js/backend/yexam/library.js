define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/library/index',
                    add_url: 'yexam/library/add',
                    edit_url: 'yexam/library/edit',
                    del_url: 'yexam/library/del',
                    multi_url: 'yexam/library/multi',
                    table: 'yexam_library',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'library.weigh',
                sortOrder:'asc',
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id'),operate: false},
                        {field: 'library_name', title: __('题库名称'),operate:'like'},
                        {field: 'subject.subject_name', title: __('科目名称'),operate: false},
                        {field: 'num', title: __('题目数量'),operate: false},
                        // {field: 'is_vip', title: "是否需要VIP",operate: false, formatter: Table.api.formatter.toggle},
                        {field: 'is_vip', title: __('vip等级'),formatter:function (value) {
                                if(value == 0){
                                    return "<span style='color:green'>普通用户</span>";
                                }else if (value == 1){
                                    return "<span style='color:red'>vip1</span>";
                                }else if (value == 2){
                                    return "<span style='color:red'>vip2</span>";
                                }else if (value == 3){
                                    return "<span style='color:red'>vip3</span>";
                                }else{
                                    return "<span style='color:green'>普通用户</span>";
                                }
                            }, searchList: {0: __('普通用户'),1: __('vip1'), 2: __('vip2'), 3: __('vip3')}},
                        {field: 'status', title: "是否显示",operate: false, formatter: Table.api.formatter.toggle},
                        {field: 'weigh', title: __('排序'),operate: false},
                        {field: 'createtime', title: __('添加时间'), operate:'RANGE', addclass:'datetimerange', formatter: Table.api.formatter.datetime},
                        {
                            field: 'operate', title: __('Operate'), table: table, events: Table.api.events.operate,
                            buttons: [
                                {
                                    name: 'detail',
                                    title: __('题目管理'),
                                    text:'题目管理',
                                    classname: 'btn btn-xs btn-primary btn-dialog',
                                    icon: 'fa fa-list',
                                    extend:'data-area=\'["90%","90%"]\'',
                                    url: 'yexam/library/question?library_id={id}'
                                }],
                            formatter: Table.api.formatter.operate
                        }
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        add: function () {
            $("#c-type").change(function(){
                if($(this).val() == 2){
                    $(".year").show();
                }else{
                    $(".year").hide();
                }
            })
            Controller.api.bindevent();
        },
        edit: function () {
            $("#c-type").change(function(){
                if($(this).val() == 2){
                    $(".year").show();
                }else{
                    $(".year").hide();
                }
            })
            Controller.api.bindevent();
        },
        question: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: "yexam/library/question?library_id="+$("#table").attr('data-id'),
                    del_url: "yexam/library/delquestion?library_id="+$("#table").attr('data-id'),
                    table: 'exam',
                }
            });

            var table = $("#table");

            $(document).on('click', '.btn-question-add', function () {
                var url = "yexam/library/addquestion?library_id="+$(this).attr('data-id');
                Fast.api.open(url, __('Add'), {
                    area:["90%", "90%"],
                    callback:function () {
                        table.bootstrapTable('refresh');
                    }
                });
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
                        url:'yexam/library/import',
                        data:{file:data.url,library_id:$(".btn-import_excel").attr('data-id')},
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
                sortName: 'id',
                search:false,
                escape:false,
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('题目ID'),operate:false},
                        {field: 'type', title: __('题目类型'), searchList: {"5":__('简答题'),"4":__('填空题'),"3":__('判断题'),"2":__('多选题'),"1":__('单选题')}, formatter: Table.api.formatter.normal},
                        {field: 'question_name', title: __('题目名称'),align:'left',formatter: Controller.api.formatter.sub_content},
                        {field: 'right_answer', title: __('正确答案'),align:'left',formatter: Controller.api.formatter.right_answer},
                        {field: 'operate', title: __('Operate'), table: table, events: Table.api.events.operate,
                            buttons: [
                                {
                                    hidden:function(row){return row.unit_id == 0?false:true},
                                    name: 'detail',
                                    title: __('编辑'),
                                    text:'编辑',
                                    extend: 'data-area=\'["90%", "90%"]\'',
                                    classname: 'btn btn-xs btn-success btn-dialog',
                                    icon: 'fa fa-pencil ',
                                    url: 'yexam/library/editquestion',
                                }],

                            formatter: Table.api.formatter.operate}
                    ]
                ]
            });
            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        addquestion:function(){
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
        editquestion: function () {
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