<template>
    <button @click="OnClick">{{ "点击次数 : " + clicked_count }}</button>
</template>

<script> 
export default {
    data() {
        return {
            clicked_count: 0
        }
    },

    methods: {
        OnClick(event) {
            console.log(event)
            this.clicked_count++;
        }
    }
}
</script>