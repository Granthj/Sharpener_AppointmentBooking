window.addEventListener('DOMContentLoaded', () => {
    getUserData();
});
let editUserId;
async function handleSubmit(e) {
    e.preventDefault();

    const username = e.target.username.value;
    const email = e.target.email.value;
    const phone = e.target.phonenumber.value;


    try {
        if(editUserId){
            await axios.put(`http://localhost:3000/users/${editUserId}`, {
                username,
                email,
                phone
            });
            const ul = document.querySelector('ul');
            ul.innerHTML = '';
            getUserData();
        }
        else{

            const response = await axios.post('http://localhost:3000/users', {
                username,
                email,
                phone
            });
    
            display(response.data)
        }
    }
    catch (err) {
        console.error("Error:", err.response?.data || err.message);
    }
}
async function getUserData() {
    try {

        const response = await axios.get('http://localhost:3000/users');

        const userDetails = response.data;
        userDetails.forEach(data => {
            display(data);
        });


    }
    catch (err) {
        console.error("GET Error:", err.response?.data || err.message);
    }
}
async function display(data) {
    const ul = document.querySelector('ul');
    // ul.innerHTML = '';


    const li = document.createElement('li');

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';

    const text = document.createTextNode(
        `${data.userName},  ${data.email},  ${data.phoneNumber}`
    )
    deleteButton.addEventListener('click', async () => {
        deleteUser(data.id, li);
    })
    editButton.addEventListener('click', async () => {
        editUser(data);
    });
    li.appendChild(text);
    li.appendChild(deleteButton);
    li.appendChild(editButton);

    ul.appendChild(li);

}
async function deleteUser(id, li) {
    await axios.delete(`http://localhost:3000/users/${id}`);
    li.remove();
}
async function editUser(data) {
    console.log('im in edit')
    document.querySelector('[name="username"]').value = data.userName;
    document.querySelector('[name="email"]').value = data.email;
    document.querySelector('[name="phonenumber"]').value = data.phoneNumber;

    editUserId = data.id;
}