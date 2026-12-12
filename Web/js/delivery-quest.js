export const OrderState = Object.freeze({
  QUEUE: 'queue',
  PICKING_UP: 'picking_up',
  DELIVERY: 'delivery',
  DELIVERED: 'delivered'
});

export class DeliveryQuest {
  active = null;

  constructor(stores, customers) {
    this.stores = stores;
    this.customers = customers;
    this.reset();
  }

  reset() {
    this.active = null;
    this.orders = this.stores.flatMap(store =>
      this.customers.map(customer => ({ store, customer, state: OrderState.QUEUE }))
    );
  }

  get destination() {
    if (!this.active) return null;
    return this.active.state === OrderState.PICKING_UP ? this.active.store : this.active.customer;
  }

  accept(order) {
    const index = this.orders.indexOf(order);
    if (this.active || index < 0 || order.state !== OrderState.QUEUE) return false;
    order.state = OrderState.PICKING_UP;
    this.active = order;
    this.orders.splice(index, 1);
    return true;
  }

  actionNear(position) {
    const target = this.destination;
    if (!target || Math.hypot(position.x - target.x, position.z - target.z) > 5.5) return '';
    return this.active.state === OrderState.PICKING_UP ? 'Pick up order' : 'Drop off order';
  }

  interact(position) {
    if (!this.actionNear(position)) return null;
    const order = this.active;
    if (order.state === OrderState.PICKING_UP) {
      order.state = OrderState.DELIVERY;
    } else {
      order.state = OrderState.DELIVERED;
      this.active = null;
    }
    return order.state;
  }
}
