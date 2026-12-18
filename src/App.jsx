import { useState, useContext } from "react";
import { ContactsContext } from "./context/ContactsContext";
import "./App.css";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import Filter from "./components/Filter";

function App() {
  const { contacts } = useContext(ContactsContext);

  // const [name, setName] = useState("");

  // const [number, setNumber] = useState("");

  const [filter, setFilter] = useState("");

  // const handleNameChange = (event) => {
  //   setName(event.target.value);
  // };

  // const handleSubmit = (name, number) => {
  //   const existingContact = contacts.find(
  //     (contact) => contact.name.toLowerCase() === name.toLowerCase(),
  //   );

  // const handleNumberChange = (event) => {
  //   setNumber(event.target.value);
  // };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <h1>Phonebook</h1>

      <ContactForm />

      <Filter filter={filter} handleFilterChange={handleFilterChange} />

      <ContactList contacts={filteredContacts} />
    </>
  );
}

export default App;