import ContactItem from "./ContactItem";
import { useContext } from "react";
import { ContactsContext } from "../context/ContactsContext";

function ContactList({ contacts }) {
  const { handleDelete } = useContext(ContactsContext);

  return (
    <ul>
      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
          handleDelete={handleDelete}
        />
      ))}
    </ul>
  );
}

export default ContactList;