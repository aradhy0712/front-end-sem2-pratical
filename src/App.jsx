import React, { useState, useEffect } from "react";

function App() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => {
                setUsers(data);
            });

    }, []);

    return (
        <div>
            <h2>User Details</h2>

            {
                users.map((user) => (
                    <div key={user.id}>
                        <h3>{user.name}</h3>
                        <p>Website: {user.website}</p>
                        <hr />
                    </div>
                ))
            }
        </div>
    );
}

export default App;