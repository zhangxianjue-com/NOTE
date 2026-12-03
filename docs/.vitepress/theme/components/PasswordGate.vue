<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  password: { type: String, required: true },
  storageKey: { type: String, default: "shushu-auth" },
});

const unlocked = ref(false);
const input = ref("");
const error = ref(false);

onMounted(() => {
  unlocked.value = localStorage.getItem(props.storageKey) === "1";
});

function unlock() {
  if (input.value === props.password) {
    unlocked.value = true;
    error.value = false;
    localStorage.setItem(props.storageKey, "1");
  } else {
    error.value = true;
  }
}
</script>

<template>
  <slot v-if="unlocked" />
  <div v-else class="password-gate">
    <p class="gate-title">🔒 需要密码</p>
    <p class="gate-hint">该模块内容受密码保护，请输入访问密码：</p>
    <div class="gate-row">
      <input
        v-model="input"
        type="password"
        class="gate-input"
        placeholder="输入密码"
        @keyup.enter="unlock"
      />
      <button class="gate-btn" @click="unlock">进入</button>
    </div>
    <p v-if="error" class="gate-error">密码错误，请重试</p>
  </div>
</template>

<style scoped>
.password-gate {
  max-width: 420px;
  margin: 48px auto;
  padding: 28px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  text-align: center;
}
.gate-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px;
}
.gate-hint {
  font-size: 14px;
  color: var(--vp-c-text-2);
  margin: 0 0 20px;
}
.gate-row {
  display: flex;
  gap: 10px;
  justify-content: center;
}
.gate-input {
  flex: 1;
  max-width: 220px;
  padding: 9px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  outline: none;
}
.gate-input:focus {
  border-color: var(--vp-c-brand-1);
}
.gate-btn {
  padding: 9px 20px;
  border-radius: 8px;
  border: none;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}
.gate-btn:hover {
  background: var(--vp-c-brand-2);
}
.gate-error {
  margin: 14px 0 0;
  font-size: 13px;
  color: var(--vp-c-danger-1);
}
</style>
