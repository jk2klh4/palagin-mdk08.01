import { createStore } from 'vuex'

const store = {
    state: {
            goods: [
            {
                id: 1,
                name: 'Велосипед ВМ-20t',
                description: 'Горный велосипед',
                img: '/img/bm20t.jpg',
                price: 21000,
                promo: ''
                
            },
            {
                id: 2,
                name: 'Самокат А120',
                description: 'Городской самокат',
                img: '/img/a120.jpg',
                price: 15000,
                promo: ''

            },
            {
                id: 3,
                name: 'Велосипед G400-b',
                description: 'Универсальный велосипед',
                img: '/img/g400b.jpg',
                price: 25000,
                promo: ''
            },
            {
                id: 4,
                name: 'Гироскутер Z500',
                description: 'Гироскутер для взрослых',
                img: '/img/z500.jpg',
                price: 12000,
                promo: 'Скидка 15%'
            },
            {
                id: 5,
                name: 'Электросамокат L5',
                description: 'Удобный электросамокат',
                img: '/img/l5.jpg',
                price: 17500,
                promo: ''
            },
            {
                id: 6,
                name: 'Электровелосипед Q111',
                description: 'Комфортный электровелосипед',
                img: '/img/q111.jpg',
                price: 30000,
                promo: ''
            }
        ],
    cart: {
        items: [],
        totalCount: 0,
        totalPrice: 0
    },
    },
    getters: {
        cartCount: (state) => state.cart.totalCount,
        cartTotal: (state) => state.cart.totalPrice,
        isInCart: (state) => (id) =>
            state.cart.items.some((i) => i.id === id)
    },
    mutations: {
    addToCart(state, id) {
        const good = state.goods.find((g) => g.id === id)
        const item = state.cart.items.find((i) => i.id === id)

        item ? item.cnt++ : state.cart.items.push({ id, cnt: 1 })

        state.cart.totalCount++
        state.cart.totalPrice += good.price
    },
    removeFromCart(state, id) {
    const good = state.goods.find((g) => g.id === id)
    const item = state.cart.items.find((i) => i.id === id)

    state.cart.totalCount -= item.cnt
    state.cart.totalPrice -= good.price * item.cnt
    state.cart.items = state.cart.items.filter((i) => i.id !== id)
    },  
    increase(state){
        state.cnt++;
    },
    decrease(state){
        if(state.cnt > 1)
        state.cnt--;
    }

    },
    actions: {
    addToCart({ commit }, id) {
        commit('addToCart', id)
    },

    removeFromCart({ commit }, id) {
        commit('removeFromCart', id)
    },
    increase(store){
        store.commit('increase');
    },
    decrease(store){
        if(state.cnt > 1)
        store.commit('decrease');
        },
    }
}

export default createStore(store);