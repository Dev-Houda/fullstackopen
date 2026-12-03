import { useEffect, useState } from "react";
import Filter from "./components/Filter";
import PersonForm from "./components/PersonForm";
import Persons from "./components/Persons";
import personService from "./services/persons";
import Notification from "./components/Notification";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [filter, setFilter] = useState("");
  const [message, setMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    personService.getAll().then((allData) => setPersons(allData));
  }, []);

  const addPerson = (event) => {
    event.preventDefault();
    const personObj = {
      name: newName,
      number: newNumber,
    };

    const found = persons.find((person) => person.name === personObj.name);

    if (found) {
      const [thePerson] = persons.filter(
        (person) => person.name === personObj.name,
      );
      if (
        confirm(
          `${newName} is already added to phonebook, replace the old number with a nex one?`,
        )
      ) {
        personService
          .updateNumber(thePerson.id, personObj)
          .then((updatedPerson) => {
            console.log(updatedPerson);
            setPersons(
              persons
                .filter((person) => person.id !== thePerson.id)
                .concat(updatedPerson),
            );
            setMessage(`Updated ${thePerson.name}`);
            setInterval(() => {
              setMessage(null);
            }, 5000);
          })
          .catch((error) => {
            console.log(error);
            setErrorMessage(
              `Information of ${thePerson.name} has already been removed from server`,
            );
            setInterval(() => {
              setErrorMessage(null);
            }, 5000);
          });
      }
    } else {
      personService
        .addPerson(personObj)
        .then((personData) => setPersons(persons.concat(personData)));
      setMessage(`Added ${personObj.name}`);
      setInterval(() => {
        setMessage(null);
      }, 5000);
    }
    setNewName("");
    setNewNumber("");
  };

  const handleDelete = (personId) => {
    console.log(`${personId} is to be deleted`);
    const found = persons.find((person) => person.id === personId);
    const [thePerson] = persons.filter((person) => person.id === personId);
    if (found) {
      if (confirm(`Delete ${thePerson.name} ?`)) {
        console.log("delete confirmed");
        personService.deletePerson(personId).then((deletedPerson) => {
          console.log(`${deletedPerson.name} was deleted.`);
          setPersons(persons.filter((person) => person.id !== personId));
        });
      }
    } else {
      console.log(`Person with id:${personId} is not found!`);
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} errorMessage={errorMessage} />
      <Filter filter={filter} setFilter={setFilter} />
      <h2>add a new</h2>
      <PersonForm
        addPerson={addPerson}
        newName={newName}
        setNewName={setNewName}
        newNumber={newNumber}
        setNewNumber={setNewNumber}
      />
      <h2>Numbers</h2>
      <Persons filter={filter} persons={persons} handleDelete={handleDelete} />
    </div>
  );
};

export default App;
