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
        <h2>{{ props.product ? 'Editar Producto' : 'Agregar Producto' }}</h2>
        <form @submit.prevent="handleSubmit">
            <div>
                <label for="name">Nombre:</label>
                <input id="name" v-model="name" required />
            </div>
            <div>
                <label for="description">Descripción:</label>
                <textarea id="description" v-model="description" required></textarea>
            </div>
            <div>
                <label for="price">Precio:</label>
                <input id="price" type="number" v-model.number="price" required />
            </div>
            <button type="submit">{{ props.product ? 'Actualizar' : 'Agregar' }}</button>
            <button type="button" @click="$emit('cancel')">Cancelar</button>
        </form>
    </div>
</template>


