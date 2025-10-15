define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'yexam/exam/index',
                    add_url: 'yexam/exam/add',
                    edit_url: 'yexam/exam/edit',
                    del_url: 'yexam/exam/del',
                    multi_url: 'yexam/exam/multi',
                    table: 'exam',
                }
            });

            var table = $("#table");
            $(".btn-add").data("area", ["90%", "90%"]);
            table.on('post-body.bs.table', function (e, settings, json, xhr) {
                $(".btn-editone").data("area", ["90%", "90%"]);
            });

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url+"?type=2",
                pk: 'id',
                sortName: 'sort',
                sortOrder: 'asc',
                search:false,
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id'),operate:false},
                        {field: 'subject_name', title: __('科目名称'), operate:false},
                        {field: 'exam_name', title: __('考试名称')},
                        {field: 'num', title: __('题目数量')},
                        {field: 'score', title: __('考试总分')},
                        {field: 'givetime', title: __('考试时长（分钟）')},
                        {field: 'start_date', title: __('开始时间')},
                        {field: 'end_date', title: __('结束时间')},
                        {field: 'status', title: "是否显示",operate: false, formatter: Table.api.formatter.toggle},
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
                        {field: 'sort', title: __('排序'),operate:false},
                        {field: 'createtime', title: __('创建时间'), operate:'RANGE', addclass:'datetimerange', formatter: Table.api.formatter.datetime},
                        {
                            field: 'operate', align:'center', title: __('Operate'), table: table, events: Table.api.events.operate,
                            buttons: [

                                {
                                    name: 'sel_question',
                                    title: __('抽题组卷'),
                                    text:'抽题组卷',
                                    classname: 'btn btn-xs btn-warning btn-dialog',
                                    icon: 'fa fa-microchip',
                                    extend:'data-area=\'["90%","90%"]\'',
                                    url: 'yexam/exam/sel_question?exam_id={id}'
                                },
                                {
                                    name: 'detail',
                                    title: __('学员考试记录'),
                                    text:'学员考试记录',
                                    classname: 'btn btn-xs btn-default btn-dialog',
                                    extend:'data-area=\'["90%","90%"]\'',
                                    icon: 'fa fa-file-text-o',
                                    url: 'yexam/exam/user_log?exam_id={id}'
                                },
                                {
                                    name: 'detail',
                                    title: __('考题管理'),
                                    text:'考题管理',
                                    classname: 'btn btn-xs btn-primary btn-dialog',
                                    extend:'data-area=\'["90%","90%"]\'',
                                    icon: 'fa fa-th-list ',
                                    url: 'yexam/exam/question?exam_id={id}'
                                }],
                            formatter: Table.api.formatter.operate
                        }
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);

            $(".nav-tabs a").click(function(){

                table.bootstrapTable('refresh', {url:'yexam/exam/index?type='+$(this).attr('data-id')});
            })

        },
        user_log: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: "yexam/exam/user_log?exam_id="+$("#table").attr('data-id'),
                    table: 'user_log',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'id',
                commonSearch:false,
                search:false,
                columns: [
                    [
                        {field: 'pm', title: __('排名')},
                        {field: 'user_id', title: __('用户ID')},
                        {field: 'username', title: __('用户名')},
                        {field: 'nickname', title: __('昵称')},
                        {field: 'score', title: __('分数')},
                        {field: 'answer_num', title: __('答题数')},
                        {field: 'right_num', title: __('正确数')},
                        {field: 'error_num', title: __('错题数')}, {
                        field: 'operate', align:'center', title: __('Operate'), table: table, events: Table.api.events.operate,
                        buttons: [
                            {

                                name: 'send',
                                title: __('错题记录'),
                                text: '错题记录',
                                classname: 'btn btn-xs btn-warning btn-dialog',
                                icon: 'fa fa-file-text-o',
                                extend:'data-area=\'["90%","90%"]\'',
                                url: 'yexam/exam/error_user_log?id={id}'
                            },
                            {

                                name: 'detail',
                                title: __('下载考卷'),
                                text: '下载考卷',
                                classname: 'btn btn-xs btn-primary',
                                icon: 'fa fa-download',
                                url: 'yexam/exam/pdf?id={id}',
                                success: function (data, ret) {
                                    Layer.alert(ret.msg + ",返回数据：" + JSON.stringify(data));
                                },
                            }],
                        formatter: Table.api.formatter.operate
                    }
                    ]
                ]
            });

            var page = 1;
            var limit = 5;
            var loading;

            function  create_pdf(url,data){
                $.ajax({
                    type:'POST',
                    url:url,
                    data:data,
                    dataType:'json',
                    success:function (res) {
                        if(res.code == 0){
                            if(res.data.length > 0){
                                data.page++;
                                create_pdf(url,data);
                            }else{

                                top.location.href=res.url
                                layer.close(loading);
                            }
                        }else{
                            if(res.error){
                                layer.msg("暂无记录")
                            }
                            layer.close(loading);

                        }
                    }
                })
            }

            $(document).on('click','.btn-pdf',function(){

                loading = layer.msg('生成中...', {
                    icon: 16
                    ,shade: 0.01
                    ,time:0
                });

                var url = 'yexam/exam/pdf_all';
                create_pdf(Fast.api.fixurl(url),{exam_id:$("#table").attr('data-id'),page:page,limit:limit});

            })
            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        error_user_log: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: "yexam/exam/error_user_log?id="+$("#table").attr('data-id'),
                    table: 'user_log',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'id',
                escape:false,
                commonSearch:false,
                search:false,
                columns: [
                    [
                        {field: 'id', title: __('题目ID'),operate:false},
                        {field: 'type', title: __('题目类型'), searchList: {"5":__('简答题'),"4":__('填空题'),"3":__('判断题'),"2":__('多选题'),"1":__('单选题')}, formatter: Table.api.formatter.normal},
                        {field: 'question_name', title: __('题目名称'),align:'left',formatter: Controller.api.formatter.sub_content},
                        {field: 'right_answer', title: __('正确答案'),align:'left',formatter: Controller.api.formatter.right_answer},
                        {field: 'user_answer', title: '学员答案'},
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        question: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: "yexam/exam/question?exam_id="+$("#table").attr('data-id'),
                    del_url: "yexam/exam/delquestion?exam_id="+$("#table").attr('data-id'),
                    table: 'exam',
                }
            });

            var table = $("#table");

            $(document).on('click', '.btn-question-add', function () {
                var url = "yexam/exam/addquestion?exam_id="+$(this).attr('data-id');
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
                        url:'yexam/exam/import',
                        data:{file:data.url,exam_id:$(".btn-import_excel").attr('data-id')},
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
                escape:false,
                search:false,
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('题目ID'),operate:false},
                        {field: 'unit_id', title: __('题目来源'),operate:false,formatter: Controller.api.formatter.unit_id},
                        {field: 'type', title: __('题目类型'), searchList: {"5":__('简答题'),"4":__('填空题'),"3":__('判断题'),"2":__('多选题'),"1":__('单选题')}, formatter: Table.api.formatter.normal},
                        {field: 'question_name', title: __('题目名称'),align:'left',formatter: Controller.api.formatter.sub_content},
                        {field: 'is_vip', title: "是否需要VIP",operate: false, formatter: Table.api.formatter.toggle},
                        {field: 'right_answer', title: __('正确答案'),align:'left',formatter: Controller.api.formatter.right_answer},
                        {field: 'operate', title: __('Operate'), table: table, events: Table.api.events.operate,
                            buttons: [
                                {
                                    hidden:function(row){return row.unit_id == 0?false:true},
                                    name: 'editquestion',
                                    title: __('编辑'),
                                    text:'编辑',
                                    extend: 'data-area=\'["90%", "90%"]\'',
                                    classname: 'btn btn-xs btn-success btn-dialog',
                                    icon: 'fa fa-pencil ',
                                    url: 'yexam/exam/editquestion',
                                },
                                {
                                    hidden:function(row){return row.unit_id == 0?false:true},
                                    name: 'del',
                                    title: __('删除'),
                                    text:'删除',
                                    classname: 'btn btn-xs btn-danger btn-ajax',
                                    confirm: '确认删除吗？',
                                    icon: 'fa fa-trash-o',
                                    url: "yexam/exam/delquestion?exam_id="+$("#table").attr('data-id'),
                                    success: function (data, ret) {
                                        table.bootstrapTable('refresh');
                                    },
                                },
                                {
                                    hidden:function(row){return row.unit_id == 1?false:true},
                                    name: 'del',
                                    title: __('移除'),
                                    text:'移除',
                                    classname: 'btn btn-xs btn-warning btn-ajax',
                                    confirm: '确认移除吗？',
                                    icon: 'fa fa-trash-o',
                                    url: "yexam/exam/delquestion?exam_id="+$("#table").attr('data-id'),
                                    success: function (data, ret) {
                                        table.bootstrapTable('refresh');
                                    },
                                }
                            ],
                            align:'left',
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
        add: function () {
            Controller.api.bindevent();
        },
        sel_question:function(){
            require(['jstree'], function () {
            var type = 1;
            var tid = "";
            Table.api.init({
                extend: {
                    has_url: "yexam/exam/has_ques?exam_id="+$("#table").attr('data-id'),
                }
            });

            $(document).on('click', '.btn-ques-add', function () {
                var ids = Table.api.selectedids(table);

                var exam_id = $(this).attr('data-id');

                $.ajax({
                    type:'POST',
                    url:'yexam/exam/add_exam_ques',
                    data:{exam_id:exam_id,ids:ids},
                    success:function (response) {
                        if(response.code){
                            Toastr.success("添加成功");
                            $.ajax({
                                type:'POST',
                                url:'yexam/exam/refresh_tree',
                                data:{exam_id:exam_id},
                                dataType:'json',
                                success:function (response) {
                                    if(response.code){
                                        $('#channeltree').jstree(true).settings.core.data=response.chanelList;
                                        $('#channeltree').jstree(true).refresh();
                                    }else{
                                        Toastr.error(response.msg);
                                    }
                                }
                            })

                        }else{
                            Toastr.error(response.msg);
                        }
                        table.bootstrapTable('refresh');
                    }
                })
            });

            $(document).on('click', '.btn-ques-del', function () {
                var ids = Table.api.selectedids(table);

                var exam_id = $(this).attr('data-id');
                $.ajax({
                    type:'POST',
                    url:'yexam/exam/del_exam_ques',
                    data:{exam_id:exam_id,ids:ids},
                    success:function (response) {
                        if(response.code){
                            Toastr.success("移除成功");
                            $.ajax({
                                type:'POST',
                                url:'yexam/exam/refresh_tree',
                                data:{exam_id:exam_id,ids:ids},
                                dataType:'json',
                                success:function (response) {
                                    if(response.code){

                                        $('#channeltree').jstree(true).settings.core.data=response.chanelList;
                                        $('#channeltree').jstree(true).refresh();
                                    }else{
                                        Toastr.error(response.msg);
                                    }
                                }
                            })
                        }else{
                            Toastr.error(response.msg);
                        }
                        table.bootstrapTable('refresh');
                    }
                })
            });

            var table = $("#table");
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.has_url+"&type="+type,
                pk: 'id',
                sortName: 'id',
                search:false,
                escape:false,
                showToggle: false,
                showColumns: false,
                showExport: false,
                columns: [
                    [
                        {checkbox: true,formatter: function (value,row) {
                                if(row.checked){
                                    return{checked:true}
                                }else{
                                    return{checked:false}
                                }

                            }},
                        {field: 'id', title: __('ID')},
                        {field: 'type', title: __('题目类型'), searchList: {"5":__('简答题'),"4":__('填空题'),"3":__('判断题'),"2":__('多选题'),"1":__('单选题')}, formatter: Table.api.formatter.normal},
                        {field: 'question_name', align:'left', title: __('题目名称'),formatter: Controller.api.formatter.sub_content},
                        {field: 'right_answer', title: __('正确答案'),align:'left',operate:false,formatter: Controller.api.formatter.right_answer},
                        {field: 'area', title: __('解析'),align:'left',operate:false,formatter: Controller.api.formatter.sub_content},
                    ]
                ]
            });
            $(function(){
                $(".tab_btn").click(function(){
                    type = $(this).attr('data-value');
                    $(this).parent().siblings().removeClass('active');
                    $(this).parent().addClass('active');

                    if(type == 3){
                        $(".btn-unit-add,.btn-type-add,.btn-ques-add").hide();
                        $(".btn-ques-del").show();
                    }else if(type == 2){
                        $(".btn-unit-add,.btn-type-add,.btn-ques-add").show();

                        $(".btn-ques-del").hide();
                    }else if(type == 1){
                        $(".btn-unit-add,.btn-type-add,.btn-ques-add").hide();
                        $(".btn-ques-del").show();
                    }
                    table.bootstrapTable('refresh', {url: $.fn.bootstrapTable.defaults.extend.has_url+"&type="+type+"&tid="+tid,pageNumber:1});
                })
            })

            Table.api.bindevent(table);

                $(document).on("click", "#expandall", function () {
                    $("#channeltree").jstree($(this).prop("checked") ? "open_all" : "close_all");
                });
                $('#channeltree').on("changed.jstree", function (e, data) {
                    if(data.node){
                        tid = data.node.id;
                        table.bootstrapTable('refresh', {url: $.fn.bootstrapTable.defaults.extend.has_url+"&type="+type+"&tid="+tid,});
                    }
                    return false;
                });
                $('#channeltree').jstree({
                    "themes": {
                        "stripes": true
                    },
                    "checkbox": {
                        "keep_selected_style": false,
                    },
                    "types": {
                        "channel": {
                            "icon": "fa fa-th",
                        },
                        "list": {
                            "icon": "fa fa-list",
                        },
                        "link": {
                            "icon": "fa fa-link",
                        },
                        "disabled": {
                            "check_node": false,
                            "uncheck_node": false
                        }
                    },
                    'plugins': ["types"],
                    "core": {
                        "multiple": true,
                        'check_callback': true,
                        "data": Config.channelList
                    }
                });




            });
        },
        edit: function () {

            $(document).on('change', '#c-type', function () {
                if($(this).val() == 5){
                    $(".form-time").show();
                    $(".form-time input").attr('data-rule','required');

                }else{
                    $(".form-time").hide();
                    $(".form-time input").val('');
                    $(".form-time input").attr('data-rule','*');
                    $(".form-time input").attr('aria-invalid','');

                }
            });

            Controller.api.bindevent();
        },
        api: {
            formatter:{
                unit_id: function (value, row, index) {
                    return value == 0?'本场专属':'章节抽取';
                },
                sub_content: function (value,row,index) {
                    if(value){
                        var regex = /(<([^>]+)>)/ig;
                        if(value.replace(regex, "").length>30){
                            dot = "...";
                        }else{
                            dot = "";
                        }
                        return value.replace(regex, "").substring(0,30)+dot;
                    }
                },
                right_answer: function (value, row, index) {
                    if(value){
                        var regex = /(<([^>]+)>)/ig;
                        if(value.replace(regex, "").length>30){
                            dot = "...";
                        }else{
                            dot = "";
                        }
                        return row.type == 3?(value==1?'对':'错'):value.replace(regex, "").substring(0,30)+dot;
                    }
                },
            },
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});