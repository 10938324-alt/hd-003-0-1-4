<template>
  <form class="review-form" @submit.prevent="submitReview">
    <div class="review-form-title">
      <h3>{{ title }}</h3>
      <span v-if="orderCancelled" class="cancelled-badge">关联订单已取消，评价不计入好评率</span>
    </div>
    <div class="review-row">
      <input v-model="form.from" required :placeholder="nameLabel" />
      <select v-model="form.score">
        <option v-for="score in ratingScores" :key="score" :value="score">{{ score }} 星</option>
      </select>
    </div>
    <textarea v-model="form.text" required rows="3" placeholder="写下本次服务体验" />
    <button class="ghost-button" type="submit">提交评价</button>
  </form>
</template>

<script setup>
import { reactive } from 'vue';
import { ratingScores } from '../domain/options';

defineProps({
  title: {
    type: String,
    required: true,
  },
  nameLabel: {
    type: String,
    required: true,
  },
  orderCancelled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['submit']);

const initialForm = () => ({
  from: '',
  score: 5,
  text: '',
});

const form = reactive(initialForm());

function submitReview() {
  emit('submit', {
    from: form.from,
    owner: form.from,
    score: form.score,
    text: form.text,
  });
  Object.assign(form, initialForm());
}
</script>

<style scoped>
.review-form-title {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.review-form-title h3 {
  margin: 0;
  font-size: 16px;
}

.cancelled-badge {
  border-radius: 999px;
  background: #fef2e6;
  color: #8a4a00;
  font-size: 12px;
  font-weight: 800;
  padding: 4px 9px;
}
</style>
