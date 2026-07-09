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
    <div>
        <h2>Lista de Productos</h2>
        <p v-if="loading">Cargando...</p>
        <ul v-else>
            <li v-for="p in products" :key="p.id">
                <strong>{{p.name}}</strong> - ${{p.price}}
                <button @click="handleDelete(p.id)">Eliminar</button>
                <button @click="$emit('edit', p)">Editar</button>
            </li>
        </ul>
    </div>
</template>