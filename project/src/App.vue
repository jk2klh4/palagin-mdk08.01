<template>
    <h1>Привет из Vue</h1>
    <app-alert :title="alertTitle">
        <h2>{{ message }}</h2>
        <ul>
            <li>1</li>
            <li>2</li>
            <li>3</li>
        </ul>
    </app-alert>
    <app-button title="OK" @clicked="console.log('click')"></app-button>
</template>

<script>
import AppButton from './components/Button.vue';
import AppAlert from './components/Alert.vue';

export default{
    components: {
        AppButton, AppAlert
    },
    data: function(){
        return {
            alertTitle: 'Сообщение',
            message: 'Vue работает!'
        }
    }
}
</script>