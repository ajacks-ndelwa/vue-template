<script setup>
</script>
<template>
    <nav>
        <h1>App name</h1>
        <div class="menus">
            <RouterLink to="/dashboard">Dashboard</RouterLink>
            <button class="logout">Logout</button>
        </div>
    </nav>
    <main>
        <table>
            <thead>
                <tr>
                    <th>Company</th>
                    <th>Contact</th>
                    <th>Country</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Alfreds Futterkiste</td>
                    <td>Maria Anders</td>
                    <td>Germany</td>
                </tr>
                <tr>
                    <td>Centro comercial Moctezuma</td>
                    <td>Francisco Chang</td>
                    <td>Mexico</td>
                </tr>
            </tbody>
        </table>
    </main>
</template>