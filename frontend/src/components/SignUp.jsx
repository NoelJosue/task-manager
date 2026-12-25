import './Form.css';

function SignUp() {
    return (
        <div className="form">
            <h1>Sign Up</h1>
            <div className="input-box">
                <label for="username">Username</label>
                <input type="text" name="username" id="username" />
            </div>
            <div className="input-box">
                <label for="name">Name</label>
                <input type="text" name="name" id="name" />
            </div>
            <div className="input-box">
                <label for="surname">Surname</label>
                <input type="text" name="surname" id="surname" />
            </div>
            <div className="input-box">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" />
            </div>
            <button type='submit'>Submit</button>
        </div>
    );
}

export default SignUp;
