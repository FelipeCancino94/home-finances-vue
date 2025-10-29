<template>
  <q-page class="row items-center justify-evenly">
    <example-component
      title="Example component"
      active
      :todos="todos"
      :meta="meta"
    ></example-component>
    <div class="q-pa-md">
      <q-card style="max-width: 300px">
        <q-item>
          <q-item-section avatar>
            <q-skeleton type="QAvatar" />
          </q-item-section>

          <q-item-section>
            <q-item-label>
              <q-skeleton type="text" />
            </q-item-label>
            <q-item-label caption>
              <q-skeleton type="text" />
            </q-item-label>
          </q-item-section>
        </q-item>

        <q-skeleton height="200px" square />

        <q-card-actions align="right" class="q-gutter-md">
          <q-skeleton type="QBtn" />
          <q-skeleton type="QBtn" />
        </q-card-actions>
      </q-card>
    </div>
    <div>
      <ul>
        <li v-for="saving in savings" :key="saving.id">{{ saving.date }}</li>
      </ul>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Todo, Meta, Savings } from 'components/models';
import ExampleComponent from 'components/ExampleComponent.vue';
/* TEST USE SUPABASE */
import { supabase } from '../utils/supabase'
/* END TEST USE SUPABASE */

const todos = ref<Todo[]>([
  {
    id: 1,
    content: 'ct1',
  },
  {
    id: 2,
    content: 'ct2',
  },
  {
    id: 3,
    content: 'ct3',
  },
  {
    id: 4,
    content: 'ct4',
  },
  {
    id: 5,
    content: 'ct5',
  },
]);

const meta = ref<Meta>({
  totalCount: 1200,
});

/* TEST USE SUPABASE */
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
/* END TEST USE SUPABASE */
</script>
