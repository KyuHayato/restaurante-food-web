<template>
    <div class="container mt-4">
        <HeaderMain />
        <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
                <h5 class="mb-0">Cadastro de Turma e Tecnologias</h5>
            </div>
<HeaderMain />
            <div class="card-body">
                <form @submit.prevent="enviarFormulario">
 
                    <!-- 1. Text & Textarea -->
                    <div class="mb-3">
                        <label for="titulo" class="form-label fw-bold">Título (Text):</label>
                        <input type="text" id="titulo" class="form-control" v-model="titulo"
                            placeholder="Ex: Projeto Integrador" />
                    </div>

                    <div class="mb-3">
                        <label for="descricao" class="form-label fw-bold">Descrição (Textarea):</label>
                        <textarea id="descricao" class="form-control" rows="2" v-model="descricao"></textarea>
                    </div>

                    <!-- 2. Select automatizado com v-for -->
                    <div class="mb-3">
                        <label for="curso" class="form-label fw-bold">Curso (Select):</label>
                        <select id="curso" class="form-select" v-model="curso">
                            <option disabled value="">Selecione um curso...</option>
                            <option v-for="item in cursos" :key="item.id" :value="item.label">
                                {{ item.nome }}
                            </option>
                        </select>
                    </div>

                    <!-- 3. Radio Buttons automatizados com v-for -->
                    <div class="mb-3">
                        <label class="form-label fw-bold d-block">Turno (Radio Buttons):</label>

                        <div class="form-check form-check-inline" v-for="item in turnos" :key="item">
                            <input class="form-check-input" type="radio" :id="'turno-' + item" :value="item"
                                v-model="turno" />
                            <label class="form-check-label" :for="'turno-' + item">{{ item }}</label>
                        </div>
                    </div>

                    <!-- 4. Checkboxes automatizados com v-for -->
                    <div class="mb-4">
                        <label class="form-label fw-bold d-block">Tecnologias (Checkboxes):</label>

                        <div class="form-check form-check-inline" v-for="tech in opcoesTecnologias" :key="tech">
                            <input class="form-check-input" type="checkbox" :id="'tech-' + tech" :value="tech"
                                v-model="tecnologias" />
                            <label class="form-check-label" v-bind:for="'tech-' + tech">{{ tech }}</label>
                        </div>
                    </div>

                    <button type="submit" class="btn btn-success">Salvar Dados</button>
                </form>
            </div>
        </div>

        <!-- Painel de visualização em tempo real -->
        <div class="alert alert-secondary mt-4">
            <h6 class="fw-bold">Estado Reativo Atual (<code>data</code>):</h6>
            <pre class="mb-0">{{ { titulo, descricao, curso, turno, tecnologias } }}</pre>
        </div>
    </div>
    <div v-if="mostrar">
        Elemento invisivel
    </div>
    <button @click="mostrar = !mostrar">Mostrar elemento</button>
</template>

<script>
import HeaderMain from './Header/HeaderMain.vue';
export default {
    name: 'FormularioInputs',
    components: { HeaderMain },
    data() {
        return {
            mostrar: false,
            titulo: '',
            descricao: 'String normal',

            // Listas de opções (arrays estáticos para o v-for)
            cursos: [
                { id: 1, nome: 'Desenvolvimento de Sistemas', label: 'DS' },
                { id: 2, nome: 'Redes de Computadores', label: 'Redes' },
                { id: 3, nome: 'Jogos Digitais', label: 'Jogos Digitais' }
            ],
            turnos: ['Manhã', 'Tarde', 'Noite'],
            opcoesTecnologias: ['Vue', 'Node', 'JS', 'Python'],

            // Variáveis que guardam as escolhas do usuário (v-model)
            curso: '', // Inicia já selecionado ou '' para o placeholder
            turno: '',
            tecnologias: ['Vue', 'JS']
        };
    },
    mounted() {
        console.log("Montando")
    },
    beforeMount() {
        console.log("Antes de montar")
    },
    beforeCreate() {
        console.log("antes de criar")
    },
    created() {
        console.log("Criando")
    },
    beforeUpdate() {
        console.log("Antes de atualizar")
    },
    updated() {
        console.log("Atualizando")
    },
    unmounted() {
        alert("Desmontando")
    },
    beforeUnmount() {
        alert("Antes de desmontar")
    },
    methods: {
        enviarFormulario() {
            const payload = {
                titulo: this.titulo,
                descricao: this.descricao,
                curso: this.curso,
                turno: this.turno,
                tecnologias: this.tecnologias
            };

            console.log('Dados capturados:', payload);
            alert(`Curso: ${this.curso} | Turno: ${this.turno} | Techs: ${this.tecnologias.join(', ')}`);
        },
        mostrarAlerta() {
            console.log("mounted")
        }
    }
};
</script>