<template>
    <div class="home">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card">
                    <div class="card-header">
                        <h2>Welcome to Laravel + Vue 3 with Vite</h2>
                    </div>

                    <div class="card-body">
                        <p class="lead">This is your home component working with Vite!</p>

                        <div class="mt-4">
                            <h3>Sample Data</h3>
                            <ul class="list-group">
                                <li class="list-group-item" v-for="item in sampleData" :key="item.id">
                                    {{ item.name }} - {{ item.description }}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Home',
    data() {
        return {
            sampleData: [
                { id: 1, name: 'Item 1', description: 'First sample item' },
                { id: 2, name: 'Item 2', description: 'Second sample item' },
                { id: 3, name: 'Item 3', description: 'Third sample item' },
                { id: 3, name: 'Item 4', description: 'Forth sample item' }
            ]
        }
    }
}
</script>
