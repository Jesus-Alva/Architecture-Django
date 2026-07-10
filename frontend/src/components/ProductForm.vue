<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Product } from '@/types/product';

const props = defineProps<{
    product?: Product | null;
}>();

const emit = defineEmits<{
    (e: 'save', data: Omit<Product, 'id' | 'created_at'>):void;
    (e: 'cancel'): void;
}>();

const name = ref('');
const description = ref('');
const price = ref(0);

watch(
    () => props.product,
    (val) => {
        if (val) {
            name.value = val.name;
            description.value = val.description;
            price.value = val.price;
        } else {
            name.value = '';
            description.value = '';
            price.value = 0;
        }
    },
    { immediate: true }
);

function handleSubmit() {
    emit('save', {
        name: name.value,
        description: description.value,
        price: price.value,
    });
}
</script>

<template>
    <div>
        <h2 class="text-center text-lg my-5">{{ props.product ? 'Editar Producto' : 'Registro de nuevo producto' }}</h2>
        <form @submit.prevent="handleSubmit">
            <div class="relative z-0 w-full mb-5 group">
                <label for="name" 
                    class="block mb-1 text-sm font-medium text-heading">
                    Nombre:
                </label>
                <input 
                    id="name" 
                    name="floating.name" 
                    v-model="name" 
                    required 
                    class="border border-gray-200 rounded-lg text-sm block w-full px-3 py-2.5 shadow-xs"/>
            </div>
            <div class="relative z-0 w-full mb-5 group">
                <label for="description" 
                    class="block mb-1 text-sm font-medium text-heading">
                    Descripción:
                </label>
                <textarea 
                    id="description" 
                    v-model="description" 
                    required 
                    class="border border-gray-200 rounded-lg text-sm block w-full px-3 py-2.5 shadow-xs"></textarea>
            </div>
            <div class="relative z-0 w-full mb-5 group">
                <label for="price" 
                    class="block mb-1 text-sm font-medium text-heading">
                    Precio:
                </label>
                <input 
                    id="price" 
                    type="number" 
                    v-model.number="price" 
                    required 
                    class="border border-gray-200 rounded-lg text-sm block px-3 py-2.5 shadow-xs"/>
            </div>
            <button type="submit" 
                class="border border-blue-200 rounded-lg py-1 px-2 shadow shadow-blue-100 bg-blue-100 text-blue-950 hover:bg-blue-500 hover:text-red-100 hover:scale-105 active:bg-red-100 active:scale-100 active:text-blue-950 transform duration-300">
                {{ props.product ? 'Actualizar' : 'Agregar' }}
            </button>
            <button type="button" 
                @click="$emit('cancel')" 
                class="border border-red-200 rounded-lg py-1 px-2 shadow shadow-red-100 bg-red-100 text-red-950 hover:bg-red-500 hover:text-red-100 hover:scale-105 active:bg-red-100 active:scale-100 active:text-red-950 transform duration-300">
                Cancelar
            </button>
        </form>
    </div>
</template>


