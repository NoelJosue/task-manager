import './Form.css';

function SignIn() {
    return (
        <div className="form">
            <h1>Sign In</h1>
            <div className="input-box">
                <label for="username">Username</label>
                <input type="text" name="username" id="username" />
            </div>
            <div className="input-box">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" />
            </div>
            <button type='submit'>Submit</button>
        </div>
    );
}

export default SignIn;
