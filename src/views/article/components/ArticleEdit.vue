<script setup>
import { ref } from 'vue'
import ChannelSelect from './ChannelSelect.vue'
import { Plus } from '@element-plus/icons-vue'

import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import { artPublishService,artGetDetailService,artEditService } from '@/api/article.js';
import { ElMessage } from 'element-plus';
import 'element-plus/dist/index.css' // 核心：导入 Element Plus 样式，ElMessage 才能显示
import {baseURL} from '@/utils/request.js'
import axios from 'axios'
//控制显示隐藏
const visibleDrawer = ref(false)
const editorRef = ref()


//组件对外暴露一个方法open,基于open传来的参数，区分添加还是编辑
//open({})=>表单无需渲染，说明是添加
//open({id,...})=>表单需要渲染，说明是编辑

const open=async(row)=>{
visibleDrawer.value = true //显示抽屉
if(row.id){
    //编辑,需要基于row.id发送请求，获取编辑对应的数据详情，进行回显
    console.log("编辑回显")
    const res = await artGetDetailService(row.id)
    formModel.value = res.data.data
    //图片需要单独处理回显
    //将图片地址=>完整的地址=>赋值给imgUrl.value
    imgUrl.value=baseURL+formModel.value.cover_img
    //需要将网络图片地址=》转换成file对象，存储起来，将来便于提交
    const file = await imageUrlToFile(
      imgUrl.value,
      formModel.value.cover_img
    )
    formModel.value.cover_img=file

}
else{
 //添加，基于默认的数据，重置form数据
 formModel.value={
    ...defaultForm
}
//这里重置了表单的数据，但是图片上传img地址，富文本编辑器内容=》需要手动重置
imgUrl.value=''
editorRef.value.setHTML('')
}
}

async function imageUrlToFile(url, fileName) {
  try {
    // 第一步：使用axios获取网络图片数据
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const imageData = response.data;

    // 第二步：将图片数据转换为Blob对象
    const blob = new Blob([imageData], { type: response.headers['content-type'] });

    // 第三步：创建一个新的File对象
    const file = new File([blob], fileName, { type: blob.type });

    return file;
  } catch (error) {
    console.error('将图片转换为File对象时发生错误:', error);
    throw error;
  }
}

defineExpose({open})
//默认数据
const defaultForm={
    title:'', //标题
    cate_id:'', //分类id
    cover_img:'', //封面图片 file对象
    content:'',  //string 内容
    state:'' //状态
}

//准备数据
const formModel =ref({
    ...defaultForm
})
 
//图片上传相关
const imgUrl=ref('')
const onSelectFile=(uploadfile)=>{
    console.log(uploadfile)
    imgUrl.value=URL.createObjectURL(uploadfile.raw)//预览图片
    //立刻将图片对象，存入formModel.value.cover_img中 将来用于
    formModel.value.cover_img=uploadfile.raw
}
//提交
const emit = defineEmits(['success'])
const onPublish= async(state)=>{ 
  //将已发布还草稿状态都存入formModel中
  formModel.value.state=state

  //注意当前接口需要的是formData对象
  //将对象=>转换成=>formData对象
  const fd = new FormData()

  //将formModel中的数据，遍历到formData中
  for(let key in formModel.value){
    fd.append(key,formModel.value[key])
  }
   //发请求
  if (formModel.value.id){
    //编辑操作
    console.log('编辑操作')
    await artEditService(fd)
    ElMessage.success('编辑成功')
    visibleDrawer.value = false
    //通知到父组件，编辑成功
    emit('success','edit')
  }
  else{
    //添加操作
    console.log('添加操作')
    await artPublishService(fd)
    ElMessage.success('添加成功')
    visibleDrawer.value = false
    //通知到父组件，添加成功
    emit('success','add')
  }
}

</script>
<template>
  <el-drawer
    v-model="visibleDrawer"
    :title="formModel.id ? '编辑文章' : '添加文章'"
    direction="rtl"
    size="50%"
  >
    <!-- 发表文章表单 -->
    <el-form :model="formModel" ref="formRef" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <channel-select
          v-model="formModel.cate_id"
          width="100%"
        ></channel-select>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img"> 
        <!--此处需要关闭element-plus的自动上传，不需要配置action等参数
          只需要做前端的本地预览图片即可，无需在提交前上传图标
          语法:URL.createObjectURL(...)创建本地预览的地址，来预览
         -->
        <el-upload
    class="avatar-uploader"
    action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
    :show-file-list="false"
    :auto-upload="false"
    :on-change="onSelectFile"

  >
    <img v-if="imgUrl" :src="imgUrl" class="avatar" />
    <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
    </el-upload>
    </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
            <quill-editor 
            v-model:content="formModel.content"
            content-type="html"
            theme="snow">
        </quill-editor>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onPublish('已发布')">发布</el-button>
        <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}
.editor{
    width: 100%;
    :deep(.ql-editor){
        min-height: 200px;
    }
}
</style>