import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css";
import {
  create,
  NConfigProvider,
  NButton,
  NCard,
  NForm,
  NFormItem,
  NInput,
  NSelect,
  NModal,
  NMessageProvider,
} from "naive-ui";

const naive = create({
  components: [
    NConfigProvider,
    NButton,
    NCard,
    NForm,
    NFormItem,
    NInput,
    NSelect,
    NModal,
    NMessageProvider,
  ],
});

createApp(App).use(naive).mount("#app");
