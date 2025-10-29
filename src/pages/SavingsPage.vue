<template>
  <q-page class="row items-center justify-evenly">
    <h1>Page Savings !</h1>
    <div>
      <TableMovements :rows="savings" />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { supabase } from '../utils/supabase';
import type { Savings } from 'src/components/models';
import TableMovements from 'src/components/TableMovements.vue';


const savings = ref(<Savings[]>([]))

async function getSavings() {
  const { data, error } = await supabase.from('Savings movements').select()
  if (error) {
    console.error('Error al obtener savings: ', error);
    return;
  }

  savings.value = data ?? [];

  console.log('Datos cargados correctamente: ', savings.value);
}

onMounted(async () => {
   await getSavings()
})
</script>