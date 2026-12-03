const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

morgan.token("body", (req) => {
  if (
    ["POST"].includes(req.method) &&
    req.body &&
    Object.keys(req.body).length
  ) {
    return JSON.stringify(req.body);
  }
  return "";
});

app.use(morgan(":method :url :status :response-time ms - :body"));

persons = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456",
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523",
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345",
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122",
  },
];

app.get("/api/persons", (request, response) => {
  response.json(persons);
});

app.get("/info", (request, response) => {
  const total = persons.length;
  const date = new Date();
  response.send(
    `<div><p>Phonebook has info for ${total} people</p><p>${date}</p></div>`,
  );
});

app.get("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  const person = persons.find((person) => person.id === id);
  if (person) response.json(person);
  else response.status(404).end();
});

app.post("/api/persons", (request, response) => {
  const person = request.body;
  if (person.name && person.number) {
    if (persons.find((person) => person.name === request.body.name)) {
      return response.json({ error: "name must be unique" });
    }
    persons = persons.concat({
      name: person.name,
      number: person.number,
      id: Math.floor(Math.random() * 100000000),
    });
    return response.status(201).end();
  } else {
    return response.json({ error: "content missing" });
  }
});

app.delete("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  const person = persons.find((person) => person.id === id);
  if (person) {
    persons = persons.filter((person) => person.id !== id);
    response.status(204).end();
  } else response.status(204).end();
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
