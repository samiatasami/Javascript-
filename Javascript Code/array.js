function findUSer(userName){
 const found = users.find(user => user.name === userName);
 if(!found){
  return `user ${userName} not found`;
}
const status =found.active? "Active":"Inactive";
return `${found.name} is currently ${status}`;
 }


const users=[
  { id: 1, name: "Sami", active: false },
  { id: 2, name: "Alex", active: false },
  { id: 3, name: "Taylor", active: true }
];

console.log(findUSer("Sami"));
console.log(findUSer("Taylor"));