<script setup>
  //在Vue3 CompositionAPI中
  //1. 获取路由对象 router useRouter 
  // const router = useRouter()
  //2. 获取路由参数 route useRoute
  // const route = useRoute()
// import TestDemo from './components/testDemo.vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

</script>

<template>
  <div> 
    <!-- App.vue只需要留一个路由出口 router-view 即可-->
    <el-config-provider :locale="zhCn"> 
          <router-view> </router-view>

    </el-config-provider>

  </div>
    
</template>
<style scoped></style>
