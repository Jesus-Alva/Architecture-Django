<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Product } from '@/types/product';
import { getProducts, deleteProduct } from '@/api/products';

const products = ref<Product[]>([]);
const loading = ref(false);

async function load(){
    loading.value = true;
    products.value = await getProducts();
    loading.value = false;
}

async function handleDelete(id: number){
    await deleteProduct(id);
    await load();
}

defineExpose({ load });

onMounted(load);
</script>

<template>
    <div class="w-full border border-gray-300 p-5 rounded-lg shadow-xs">
        <h2 class="w-full text-xl font-semibold border-b border-gray-200">Lista de Productos</h2>
        <p v-if="loading">Cargando...</p>
        <ul v-else 
            class="w-full flex flex-wrap">
            <li v-for="p in products" 
                :key="p.id" 
                class="w-full flex justify-between my-2">
                <strong>{{p.name}}</strong>${{p.price}}
                <button 
                    @click="handleDelete(p.id)"
                    class="border border-red-200 rounded-lg py-1 px-2 shadow shadow-red-100 bg-red-100 text-red-950 hover:bg-red-500 hover:text-red-100 hover:scale-105 active:bg-red-100 active:scale-100 active:text-red-950 transform duration-300">
                    Eliminar
                </button>
                <button 
                    @click="$emit('edit', p)"
                    class="border border-orange-200 rounded-lg py-1 px-2 shadoe shadow-orange-100 bg-orange-100 text-orange-950 hover:bg-orange-500 hover:text-orange-100 hover:scale-105 active:bg-orange-100 active:scale-100 active:text-orange-950 transform duration-300">
                    Editar
                </button>
            </li>
        </ul>
    </div>
</template>