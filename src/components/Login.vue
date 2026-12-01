<script setup>
import { ref } from 'vue';
import { axiosInstance } from '../axios';

// Hapa nakuonesha sample ya backend request

const data = ref({
    email: '',
    password: '',
})

async function login(data) {
    try {
        const response = await axiosInstance.post('/login')
        console.log(response);
        // Angalia hii response unapata kutoka backend
        // Most of the time inakuwa response.data.data.something

        localStorage.setItem('authToken', `response.data.data.token weka according to your response`)

        //redirect to dashboard
    } catch (error) {
        console.log(error);

    }
}
</script>
<template>
    <nav>
        <h1>App name</h1>
        <div class="menus">
            <RouterLink to="/">Home</RouterLink>
            <RouterLink to="/login">Login</RouterLink>
            <RouterLink to="/register">Register</RouterLink>
        </div>
    </nav>
    <main>
        <div class="container">
            <h1>Login form</h1>
            <p>Enter email address and password to login</p>
            <form @submit.prevent="login">
                <div class="field">
                    <label for="">Email address</label>
                    <input type="email" v-model="data.email">
                </div>
                <div class="field">
                    <label for="">Password</label>
                    <input type="password" v-model="data.password">
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    </main>
</template>