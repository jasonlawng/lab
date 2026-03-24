import { useState } from "react";

export const RegistrationForm = () => {

    const [studentName, setStudentName] = useState('');
    const [email, setEmail] = useState('');
    
    
    const handleSubmit = (e) => {

        e.preventDefault();
        console.log(email);
        console.log(studentName);


    }

    const handleEmailChange = (event) => {

        setEmail(event.target.value);
    };
    
    const handleStudentNameChange = (event) => {

        setStudentName(event.target.value);
    };


    return (
    
        <form onSubmit = {handleSubmit}>
            <input type="text" value={email} onChange={handleEmailChange} />
            <input type="text" value={studentName} onChange={handleStudentNameChange} />
            <button type="submit">Submit</button>
        </form>

        );

    

}