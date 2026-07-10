<script setup lang="ts">
import { ref } from 'vue';
import ProductList from './components/ProductList.vue';
import ProductForm from './components/ProductForm.vue';
import { createProduct, updateProduct } from '@/api/products';
import type { Product } from './types/product';

const listRef = ref<InstanceType<typeof ProductList> | null>(null);
const editingProduct = ref<Product | null>(null);
const showForm = ref(false);

function handleEdit(product: Product){
  editingProduct. value = {...product};
  showForm.value = true;
}

async function handleSave(data: Omit<Product, 'id' | 'created_at'>){
  if(editingProduct.value?.id){
    await updateProduct(editingProduct.value.id, data);
  } else {
    await createProduct(data);
  }
  showForm.value = false;
  editingProduct.value = null;
  listRef.value?.load();
}

function handleCancel() {
  showForm.value = false;
  editingProduct.value = null;
}

</script>

<template>
  <div class="container mx-auto p-4 space-y-3">
    <h1 class="text-2xl text-center font-bold font-mono text-gray-800">
      CRUD de Productos
    </h1>
    <button 
      v-if="!showForm" 
      @click="showForm = true" 
      class="bg-green-100 border border-green-200 rounded-lg p-1 px-3 shadow shadow-gray-300 hover:scale-105 hover:bg-green-200 transform duration-300 active:scale-100 active:bg-green-100 ">
      Nuevo Producto
    </button>
    <ProductForm
      v-if="showForm"
      :product="editingProduct"
      @save="handleSave"
      @cancel="handleCancel"
    />
    <ProductList ref="listRef" @edit="handleEdit"/>
  </div>
</template>
