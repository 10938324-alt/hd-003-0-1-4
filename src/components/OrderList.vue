<template>
  <section class="panel">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">订单中心</p>
        <h2>服务订单</h2>
      </div>
      <span class="count-badge">{{ orders.length }} 条</span>
    </div>

    <div class="list">
      <article v-for="order in orders" :key="order.id" class="request-card">
        <div class="card-topline">
          <strong>{{ order.ownerName }} ↔ {{ order.sitterName }}</strong>
          <span :class="['status', statusClass(order.status)]">
            {{ order.status }}
          </span>
        </div>
        <p>{{ order.petType }} · {{ order.breed }} · {{ order.serviceTypes.join('、') }}</p>
        <dl class="meta-grid">
          <div>
            <dt>服务周期</dt>
            <dd>{{ order.schedule }}</dd>
          </div>
          <div>
            <dt>地点</dt>
            <dd>{{ order.area }} · {{ order.address }}</dd>
          </div>
          <div>
            <dt>主人</dt>
            <dd>{{ order.ownerName }} · {{ order.ownerContact }}</dd>
          </div>
          <div>
            <dt>搭子</dt>
            <dd>{{ order.sitterName }} · {{ order.sitterContact }}</dd>
          </div>
          <div>
            <dt>评价进度</dt>
            <dd>
              <span :class="{ 'status-done': order.ownerReviewed }">主人评价：{{ order.ownerReviewed ? '已提交' : '待提交' }}</span>
              <span class="review-gap">/</span>
              <span :class="{ 'status-done': order.sitterReviewed }">搭子反评：{{ order.sitterReviewed ? '已提交' : '待提交' }}</span>
            </dd>
          </div>
          <div>
            <dt>创建时间</dt>
            <dd>{{ order.createdAt }}</dd>
          </div>
        </dl>
        <div class="order-actions">
          <button
            v-if="order.status !== '已完成' && order.status !== '已取消'"
            class="ghost-button small-button"
            type="button"
            @click="cancelOrder(order.id)"
          >
            取消订单
          </button>
          <span v-if="order.status === '已取消'" class="muted-row">已取消订单的评价不计入好评率</span>
        </div>
      </article>
      <p v-if="!orders.length" class="muted-row">暂无订单，选定搭子后会自动生成服务订单。</p>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  orders: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['cancel']);

function statusClass(status) {
  if (status === '已完成') return 'status-done';
  if (status === '已取消') return '';
  if (status === '进行中') return 'status-done';
  return '';
}

function cancelOrder(orderId) {
  emit('cancel', orderId);
}
</script>

<style scoped>
.order-actions {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.review-gap {
  margin: 0 6px;
  color: #65756c;
}
</style>
