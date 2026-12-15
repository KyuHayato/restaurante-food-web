<template>
    <div>
      <div>
        <h1> Nome passado: {{ nome }}</h1>
        <h3> Numero passado: {{ numero }} </h3>
      </div>  
    </div>
</template>
<script>
export default {
    name: 'NewComponent',
    props: {
        propNome: String,
        propNumero: {type: Number, default: 0}
    },
    data(){
        return {
            nome: this.propNome,
            numero: this.propNumero
        }
    }
}
</script>
