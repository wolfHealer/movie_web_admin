import { defineStore } from "pinia"
import { ref } from "vue"


// 数字计数器模块
export const useCounterStore = defineStore('big-counter', () => { 
    const counter = ref(100)
    const add = (n) => {
        counter.value+= n
    }
    
    return {
        counter,
        add
    }
})  