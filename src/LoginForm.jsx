function LoginForm({
                       username,
                       setUsername,
                       password,
                       setPassword,
                       login,
                       handleLoginError,
                       clearLoginError
}) {
    return (
        <form onSubmit={async (event) => {
            event.preventDefault();
            clearLoginError();

            try {
                await login(username, password);
            } catch (error) {
                handleLoginError(error);
            }
        }}>
            <h2>Login</h2>

            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />

            <button type="submit">Login</button>
        </form>
    )
}

export default LoginForm;