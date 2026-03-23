<script setup >
import  { FormSubmitEvent } from '@nuxt/ui'
import { taskSchema, TaskInput } from '~/shared/schemas/task'

const props = withDefaults(defineProps<{
  initialData?: Partial<TaskInput> | null
  submitLabel?: string
  loading?: boolean
  showCancel?: boolean
}>(), {
  initialData: null,
  submitLabel: 'Guardar',
  loading: false,
  showCancel: false
})

const emit = defineEmits<{
  submit: [TaskInput]
  cancel: []
}>()

const state = reactive<TaskInput>({
  title: '',
  description: '',
  completed: false
})

function syncState() {
  state.title = props.initialData?.title ?? ''
  state.description = props.initialData?.description ?? ''
  state.completed = props.initialData?.completed ?? false
}

watch(() => props.initialData, syncState, { immediate: true, deep: true })

async function onSubmit(event: FormSubmitEvent<TaskInput>) {
  emit('submit', event.data)
}
</script>

<template>
  <UForm :schema="taskSchema" :state="state" class="space-y-4" @submit="onSubmit">
    <UFormField label="Título" name="title">
      <UInput v-model="state.title" placeholder="Ej: Preparar entrega de Nuxt" class="w-full" />
    </UFormField>

    <UFormField label="Descripción" name="description">
      <UTextarea
        v-model="state.description"
        placeholder="Añade una descripción breve"
        :rows="4"
        class="w-full"
      />
    </UFormField>

    <UCheckbox
      v-model="state.completed"
      label="Marcar como completada"
      description="Puedes cambiar este estado también al editar."
    />

    <div class="flex flex-wrap gap-3 pt-2">
      <UButton type="submit" :loading="loading">
        {{ submitLabel }}
      </UButton>

      <UButton
        v-if="showCancel"
        type="button"
        color="neutral"
        variant="outline"
        @click="emit('cancel')"
      >
        Cancelar
      </UButton>
    </div>
  </UForm>
</template>
