import { ref } from 'vue'

export const products = ref([
    {
        id: 1,
        name: "MacBook",
        price: 1500,
        stock: 5
    },
    {

        id: 2,
        name: "iPhone",
        price: 1000,
        stock: 10
    },
    {

        id: 3,
        name: "AirPods",
        price: 250,
        stock: 15
    }
])