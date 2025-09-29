import { useState } from 'react';
import SearchBox from './components/SearchBox/SearchBox';
import ContactList from './components/ContactList/ContactList';
import ContactForm from './components/ContactForm/ContactForm';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Deniz Solak', number: '123456789' },
    { id: 2, name: 'Ayşe Yılmaz', number: '987654321' },
  ]);

  const [filteredName, setFilteredName] = useState('');

  const addContact = ({ name, number }) => {
    const newContact = {
      id: Date.now(),
      name,
      number,
    };
    setContacts([...contacts, newContact]);
  };

  const handleDeleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  return (
    <div className="appContainer">
      <h1 className="title">📒 Telefon Rehberi</h1>
      <ContactForm addContact={addContact} contacts={contacts} />
      <SearchBox filteredName={filteredName} setFilteredName={setFilteredName} />
      <ContactList
        contacts={contacts}
        filteredName={filteredName}
        onDelete={handleDeleteContact}
      />
    </div>
  );
}

export default App;