<script setup lang="ts">
import { ref } from "vue";
import { useForm, useField } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { userSchema, type UserForm } from "../schemas/user.schemas";
import { useMessage } from "naive-ui";

const showModal = ref(false);
const message = useMessage();

const { handleSubmit, errors } = useForm<UserForm>({
  validationSchema: toTypedSchema(userSchema),
  initialValues: {
    name: "",
    email: "",
    role: undefined as unknown as UserForm["role"],
  },
});

const { value: name } = useField<string>("name");
const { value: email } = useField<string>("email");
const { value: role } = useField<"admin" | "user">("role");

const onSubmit = handleSubmit((values) => {
  console.log("Form enviado:", values);
  message.success("Form válido!");
  showModal.value = true;
});
</script>

<template>
  <div class="form-lab-wrapper">
    <n-card title="NaiveLab – Teste de Formulário">
      <n-form>
        <n-form-item
          label="Nome"
          :feedback="errors.name"
          :validation-status="errors.name ? 'error' : undefined"
        >
          <n-input v-model:value="name" placeholder="Seu nome" />
        </n-form-item>

        <n-form-item
          label="E-mail"
          :feedback="errors.email"
          :validation-status="errors.email ? 'error' : undefined"
        >
          <n-input v-model:value="email" placeholder="seu@email.com" />
        </n-form-item>

        <n-form-item
          label="Cargo"
          :feedback="errors.role"
          :validation-status="errors.role ? 'error' : undefined"
        >
          <n-select
            v-model:value="role"
            :options="[
              { label: 'Admin', value: 'admin' },
              { label: 'User', value: 'user' },
            ]"
            placeholder="Selecione"
          />
        </n-form-item>

        <n-button type="primary" @click="onSubmit"> Enviar </n-button>
      </n-form>
    </n-card>

    <n-modal v-model:show="showModal" preset="dialog" title="Sucesso">
      Formulário validado com sucesso 🚀
    </n-modal>
  </div>
</template>
