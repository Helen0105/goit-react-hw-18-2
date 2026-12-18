import { useState, useContext, useRef, useEffect } from "react";
import { ContactsContext } from "../context/ContactsContext";

function ContactForm() {
  const { addContact } = useContext(ContactsContext);

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const nameInput = useRef(null);
  useEffect(() => {
    nameInput.current.focus()
  }, [])
  const handleNameChange = (event) => {
    setName(event.target.value);
  }

  const handleNumberChange = (event) => {
    setNumber(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    addContact(name, number);

    setName("");
    setNumber("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input
          ref={nameInput}
          type="text"
          name="name"
          required
          value={name}
          onChange={handleNameChange}
        />
      </label>

      <label>
        Number
        <input
          type="tel"
          name="number"
          required
          value={number}
          onChange={handleNumberChange}
        />
      </label>

      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;