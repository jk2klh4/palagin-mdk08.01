<template>
    <button class="btn btn-primary" @click="onClick">{{ title }}</button>
</template>
<script>
    export default{
        props:{
            title: {type: String, required: true}
        },
        methods: {
            onClick(){
                this.$emit('clicked');
            }
        }
    }
</script>