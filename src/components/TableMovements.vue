<template>
  <div class="q-pa-md">
    <q-table
      title="Saving Movements"
      :rows="processedRows"
      :columns="columns"
      row-key="name"
    />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { computed } from 'vue';
import type { Savings } from 'src/components/models';

const props = defineProps({
  rows: {
    type: Array as PropType<Savings[]>,
    required: true
  }
})

function getAmountValue(category: string, amount: number, type: 'contribution' | 'gain'): string {
  return category === type ? amount.toFixed(2) : '0.00';
}

const processedRows = computed(() => {
  let runningTotal = 0;
  return props.rows.map(row => {
    runningTotal += row.amount;
    return {
      ...row,
      total: runningTotal.toFixed(2)
    };
  });
});

const columns = [
  {
    name: 'name',
    required: true,
    label: 'Account Name',
    field: (row: Savings) => row.account,
    sortable: true
  },
  {
    name: 'contribution',
    label: 'Contribution',
    field: (row: Savings) => getAmountValue(row.category, row.amount, 'contribution'),
    sortable: true
  },
  {
    name: 'gain',
    label: 'Gains',
    field: (row: Savings) => getAmountValue(row.category, row.amount, 'gain'),
    sortable: true
  },
  { name: 'percentage',
    label: 'Percentage of gains',
    field: 'percentage',
    sortable: true
  },
  { name: 'total',
    label: 'Total investment',
    field: 'total',
    sortable: true
  },
  {
    name: 'date',
    label: 'Date',
    field: 'date',
    sortable: true
  }
]
</script>