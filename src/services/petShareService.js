const today = () => new Date().toISOString().slice(0, 10);

const createId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function createRequest(payload) {
  return {
    id: createId('request'),
    ownerName: payload.ownerName.trim(),
    contact: payload.contact.trim(),
    petType: payload.petType,
    breed: payload.breed.trim(),
    age: payload.age.trim(),
    gender: payload.gender,
    personality: payload.personality.trim(),
    schedule: payload.schedule.trim(),
    area: payload.area,
    address: payload.address.trim(),
    services: [...payload.services],
    status: '待匹配',
    selectedSitterId: '',
    createdAt: today(),
  };
}

export function createSitter(payload) {
  return {
    id: createId('sitter'),
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    services: [...payload.services],
    areas: [...payload.areas],
    price: payload.price.trim(),
    free: Boolean(payload.free),
    bio: payload.bio.trim(),
    photo: payload.photo,
    orderCount: 0,
    ownerReviews: [],
    ownerCounterReviews: [],
  };
}

export function selectSitterForRequest(requests, requestId, sitterId) {
  return requests.map((request) =>
    request.id === requestId
      ? {
          ...request,
          selectedSitterId: sitterId,
          status: '已选定',
        }
      : request,
  );
}

export function rankSitters(sitters) {
  return [...sitters].sort((left, right) => sitterRankScore(right) - sitterRankScore(left));
}

export function filterSitters(sitters, filters) {
  return sitters.filter((sitter) => {
    const matchesPet = !filters.petType || sitter.services.some((service) => serviceMatchesPet(service, filters.petType));
    const matchesArea = !filters.area || sitter.areas.includes(filters.area);
    const matchesService = !filters.service || sitter.services.includes(filters.service);

    return matchesPet && matchesArea && matchesService;
  });
}

function serviceMatchesPet(service, petType) {
  if (petType === '狗') {
    return true;
  }

  if (petType === '猫') {
    return service !== '只遛狗';
  }

  return service !== '只遛狗';
}

export const ORDER_STATUS = {
  PENDING: '待开始',
  IN_PROGRESS: '进行中',
  COMPLETED: '已完成',
  CANCELLED: '已取消',
};

export function createOrder(request, sitter) {
  return {
    id: createId('order'),
    requestId: request.id,
    sitterId: sitter.id,
    ownerName: request.ownerName,
    ownerContact: request.contact,
    sitterName: sitter.name,
    sitterContact: sitter.phone,
    petType: request.petType,
    breed: request.breed,
    schedule: request.schedule,
    area: request.area,
    address: request.address,
    serviceTypes: [...request.services],
    status: ORDER_STATUS.PENDING,
    ownerReviewed: false,
    sitterReviewed: false,
    createdAt: today(),
  };
}

export function addOwnerReview(sitters, sitterId, review) {
  return sitters.map((sitter) =>
    sitter.id === sitterId
      ? {
          ...sitter,
          orderCount: review.cancelled ? sitter.orderCount : sitter.orderCount + 1,
          ownerReviews: [
            ...sitter.ownerReviews,
            {
              id: createId('review'),
              from: review.from.trim(),
              score: Number(review.score),
              text: review.text.trim(),
              date: today(),
              orderId: review.orderId || '',
              cancelled: Boolean(review.cancelled),
            },
          ],
        }
      : sitter,
  );
}

export function addOwnerCounterReview(sitters, sitterId, review) {
  return sitters.map((sitter) =>
    sitter.id === sitterId
      ? {
          ...sitter,
          ownerCounterReviews: [
            ...sitter.ownerCounterReviews,
            {
              id: createId('counter'),
              owner: review.owner.trim(),
              score: Number(review.score),
              text: review.text.trim(),
              date: today(),
              orderId: review.orderId || '',
              cancelled: Boolean(review.cancelled),
            },
          ],
        }
      : sitter,
  );
}

export function markOrderOwnerReviewed(orders, orderId) {
  return orders.map((order) => {
    if (order.id !== orderId) {
      return order;
    }
    if (order.status === ORDER_STATUS.CANCELLED) {
      return order;
    }
    const updated = { ...order, ownerReviewed: true };
    if (updated.ownerReviewed && updated.sitterReviewed) {
      updated.status = ORDER_STATUS.COMPLETED;
    } else if (updated.status === ORDER_STATUS.PENDING) {
      updated.status = ORDER_STATUS.IN_PROGRESS;
    }
    return updated;
  });
}

export function markOrderSitterReviewed(orders, orderId) {
  return orders.map((order) => {
    if (order.id !== orderId) {
      return order;
    }
    if (order.status === ORDER_STATUS.CANCELLED) {
      return order;
    }
    const updated = { ...order, sitterReviewed: true };
    if (updated.ownerReviewed && updated.sitterReviewed) {
      updated.status = ORDER_STATUS.COMPLETED;
    } else if (updated.status === ORDER_STATUS.PENDING) {
      updated.status = ORDER_STATUS.IN_PROGRESS;
    }
    return updated;
  });
}

export function cancelOrder(orders, orderId) {
  return orders.map((order) =>
    order.id === orderId
      ? {
          ...order,
          status: ORDER_STATUS.CANCELLED,
        }
      : order,
  );
}

export function averageRating(reviews) {
  const validReviews = reviews.filter((review) => !review.cancelled);
  if (!validReviews.length) {
    return 0;
  }

  const total = validReviews.reduce((sum, review) => sum + Number(review.score), 0);
  return Number((total / validReviews.length).toFixed(1));
}

export function positiveRate(reviews) {
  const validReviews = reviews.filter((review) => !review.cancelled);
  if (!validReviews.length) {
    return 0;
  }

  const positiveCount = validReviews.filter((review) => Number(review.score) >= 4).length;
  return Number(((positiveCount / validReviews.length) * 100).toFixed(0));
}

export function sitterRankScore(sitter) {
  const rate = positiveRate(sitter.ownerReviews);
  return sitter.orderCount * 0.6 + rate * 0.4;
}

export function getOrdersBySitterId(orders, sitterId) {
  return orders.filter((order) => order.sitterId === sitterId);
}

export function getOrdersByRequestId(orders, requestId) {
  return orders.filter((order) => order.requestId === requestId);
}
