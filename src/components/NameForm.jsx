import { useState } from "react";

function NameForm() {

const [name, setName] = useState('');

const handleSubmit = (event) => {

event.preventDefault(); // prevents page from reloading

alert(`A name was submitted: ${name}`);
// here you would typically send the data to a server

};

const handleChange = (event) => {

    setName(event.target.value);
};

return (

<form onSubmit = {handleSubmit}>
    <input type="text" value={name} onChange={handleChange} />
    <button type="submit">Submit</button>
</form>

);

}