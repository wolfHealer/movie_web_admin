<script setup>
import { ref } from 'vue'
import { artGetChannelService,artDelChannelService } from '@/api/article.js'
import { Delete,Edit } from '@element-plus/icons-vue'
import ChannelEdit from './components/ChannelEdit.vue' 
import { ElMessage, ElMessageBox } from 'element-plus'

const channelList = ref([])
const loading = ref(false)
const dialog = ref()
const getChannelList = async ()=>{
  loading.value = true
  const res = await artGetChannelService()
  channelList.value = res.data.data
  loading.value = false
}
getChannelList()
 
const onDelChannel = async (row)=>{
  await ElMessageBox.confirm('确认删除该分类吗？', '温馨提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  await artDelChannelService(row.id)
  ElMessage.success('删除成功')
  //重新渲染列表
  getChannelList() 
}
const onEditChannel = (row)=>{
  dialog.value.open(row)
}
const onAddChannel = ()=>{
  dialog.value.open()
}

const onSuccess = ()=>{
  getChannelList()
}

</script>
<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button @click="onAddChannel">添加分类</el-button>
    </template>
    <el-table  v-loading="loading" :data="channelList"  style="width: 100%">
      <el-table-column type="index" label="序号"></el-table-column>
      <el-table-column prop = "cate_name"  label="分类名称"></el-table-column>
      <el-table-column prop = "cate_alias" label="分类别名"></el-table-column>
      <el-table-column  label="操作" width="150">
        <!--row就是channelList的一项，$index 下标-->
        <template #default="{row,$index}">
          <el-button 
          :icon="Edit"
          circle
          type="primary"
          plain 
          @click="onEditChannel(row,$index)"></el-button>
          <el-button 
          :icon="Delete" 
          circle 
          plain
          type="danger"
          @click="onDelChannel(row,$index)"
          ></el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="暂无数据"></el-empty>
      </template>
    </el-table>
   <channel-edit ref="dialog" @success="onSuccess"></channel-edit>
  </page-container>
</template>
<style scoped>
</style>

