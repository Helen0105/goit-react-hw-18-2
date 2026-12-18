import { createContext, useState, useEffect } from "react";
import {nanoid} from 'nanoid'
export const ContactsContext = createContext();

export const ContactsProvider = ({ children }) => {

  const [filter, setFilter] = useState("");

const [contacts, setContacts] = useState( () => {
    const savedContacts = localStorage.getItem('contacts')

if (savedContacts){
    return JSON.parse(savedContacts)
}

})

useEffect
(() => {
    localStorage.setItem('conatcts', JSON.stringify(contacts))
}), [contacts]

const addContact = (name, number) => {
  const existingContact = contacts.find(
    (contact) => contact.name.toLowerCase() === name.toLowerCase(),
  );

  if (existingContact) {
    alert(`${name} is already in contacts.`);
    return;
  }

  const newContact = {
    id: nanoid(),
    name: name,
    number: number,
  };

  setContacts([...contacts, newContact]);
};

const handleDelete = (contactId) => {
  setContacts(contacts.filter((contact) => contact.id !== contactId));
};

  return (
    <ContactsContext.Provider value={{contacts, addContact, handleDelete, filter, setFilter}}>
      {children}
    </ContactsContext.Provider>
  );
};