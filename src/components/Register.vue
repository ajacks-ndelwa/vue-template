<script setup>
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
            <h1>Register form</h1>
            <p>Fill the form below to crate a new user account</p>
            <form action="">
                <div class="field">
                    <label for="">Full name</label>
                    <input type="text" name="" id="">
                </div>
                 <div class="field">
                    <label for="">Email address</label>
                    <input type="email" name="" id="">
                </div>
                 <div class="field">
                    <label for="">Email address</label>
                    <input type="email" name="" id="">
                </div>
                 <div class="field">
                    <label for="">Password</label>
                    <input type="password" name="" id="">
                </div>
                <div class="field">
                    <label for="">Password Confirmation</label>
                    <input type="password_confirmation" name="" id="">
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    </main>
</template>