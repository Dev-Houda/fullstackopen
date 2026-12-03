import axios from "axios";
const baseUrl = "http://localhost:3001/api/persons";

const addPerson = (personObj) => {
  return axios.post(baseUrl, personObj).then((response) => response.data);
};

const getAll = () => {
  return axios.get(baseUrl).then((response) => response.data);
};

const updateNumber = (personId, personObj) => {
  return axios
    .put(`${baseUrl}/${personId}`, personObj)
    .then((response) => response.data);
};

const deletePerson = (personId) => {
  return axios
    .delete(`${baseUrl}/${personId}`)
    .then((response) => response.data);
};

export default { addPerson, getAll, updateNumber, deletePerson };
