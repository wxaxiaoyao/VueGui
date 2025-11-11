<template>
    <text :style="style">{{ text }}</text>
</template>


<script> 
export default {
    data() {
        return {
            text: 'hello world 111',
            style: {
                fontSize: 20
            }
        }
    },
    mounted() {
        setTimeout(() => {
            this.text = 'hello world 222';
            this.style = {
                fontSize: 30
            }
        }, 2000);
        console.log('mounted');
    }
}
</script>