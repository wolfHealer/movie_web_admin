<script setup>
import { ref } from 'vue'
import { artGetChannelService }  from '@/api/article.js'


const channelList = ref([])
const getChannelList = async ()=>{
  const res = await artGetChannelService()
  channelList.value = res.data.data
  console.log(res.data.data)
}

getChannelList()

const emit = defineEmits(['update:modelValue'])
defineProps({
  modelValue:{
    type:[Number,String],
  }
})

</script>
<template>
    <el-select 
    :modelValue="modelValue"
    @update:modelValue="emit('update:modelValue',$event)"
    > 
        <!-- 选项 label展示给用户看的，value提交给后端 -->
          <el-option
          v-for="channel in channelList"
          :key="channel.id"
          :label="channel.cate_name"
          :value="channel.id"
          ></el-option>
    </el-select>
</template>
<style scoped> 
 </style>