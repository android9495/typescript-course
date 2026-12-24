"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let arrayNumber = [50, 10, 20, 60, 88, 55, 14, 47];
let numStrBoolArray = ["nikoo", 32, true];
let nameAge = ["Johnny Silverhand", 50];
let namesAges = [
    ["Arthur Morgan", 37, ["read", "create", "delete", "edit"]],
    ["Ducth Van der lind", 55, ["read", "write"]],
    ["Hosea", 68, ["create", "delete", "edit"]]
];
const userInfo = {
    id: 10,
    name: 'Nikoo',
    lName: 'Aghdasi',
    age: 32,
    mobileNumber: 9120228260,
    address: {
        city: "Tehran",
        country: "Iran",
        zipCode: null,
    },
    isActive: true,
    number: 2122294062
};
let users = [];
let nextId = 1;
function createUser(input) {
    const newUser = {
        id: nextId++,
        createdAt: new Date(),
        ...input,
    };
    users.push(newUser);
    return newUser;
}
function getAllUsers() {
    return users;
}
function getUserById(id) {
    return users.find((u) => { u.id === id; });
}
function getUserByName(name) {
    const q = name.toLocaleLowerCase();
    return users.filter((u) => u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLocaleLowerCase().includes(q));
}
function updateUser(id, changes) {
    const user = getUserById(id);
    if (!user)
        return;
    Object.assign(user, changes);
    return user;
}
function deleteUser(id) {
    const index = users.findIndex(u => u.id === id);
    if (index === -1)
        return false;
    users.splice(index, 1);
    return true;
}
const nikoo = createUser({
    firstName: "nikoo",
    lastName: "Agdasi",
    isActive: true,
    number: 9120228260,
    address: {
        city: "tehran",
        country: "Iran",
        zipCode: 9885
    }
});
const ali = createUser({
    firstName: "Kamyar",
    lastName: "Ahmadi",
    isActive: false,
    number: 9121783139,
    address: {
        city: "Tabriz",
        country: "Iran",
        zipCode: 78552
    }
});
const arthur = createUser({
    firstName: "Arthur",
    lastName: "Morgan",
    isActive: true,
    age: 37,
    number: 1178586587,
    address: {
        city: "CA",
        country: "USA",
        zipCode: 445823
    }
});
const johnny = createUser({
    firstName: "Jonny",
    lastName: "Silverhand",
    isActive: false,
    age: 55,
    email: "johnnySFUCKArasaka@nc.com",
    number: 154789354,
    address: {
        city: "Night City",
        country: "USA",
        zipCode: 3654
    }
});
const dutch = createUser({
    firstName: "Dutch",
    lastName: "Van der lind",
    isActive: true,
    age: 65,
    number: 22547622875,
    address: {
        city: "CA",
        country: "USA",
        zipCode: 655585
    }
});
console.log(getAllUsers());
//# sourceMappingURL=index.js.map