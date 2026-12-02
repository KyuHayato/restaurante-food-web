<template>
    <div>
        <button>{{ name }}</button>
    </div>
</template>
<script>
export default {
    name: 'ButtonVue',
    props: {
        ['nameButton']: String
    },
    data() {
        return {
            name: this.nameButton
        }
    }
}
</script>
<style scoped>
button {
    background-color: #4CAF50;
    border: none;
    border-radius: 25px;
    color: white;
    padding: 15px 32px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 16px;
    margin: 4px 2px;
    cursor: pointer;
}

button:hover {
    transform: scale(1.05);
    background-color: #76d079;
}
</style>>
